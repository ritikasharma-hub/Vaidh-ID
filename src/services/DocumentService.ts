// Document Service
// Handles document management, verification, and selective disclosure

import { blockchainSimulator, Document } from './BlockchainSimulator';
import { cryptoService } from './CryptoService';

export interface SelectiveDisclosure {
    field: 'age' | 'name' | 'address' | 'documentNumber' | 'full';
    value?: any;
    proof?: string;
}

export interface VCard {
    id: string;
    userId: string;
    blockId: string;
    documentId: string;
    disclosures: SelectiveDisclosure[];
    signature: string;
    expiresAt: Date;
    createdAt: Date;
}

class DocumentService {
    private activeVCards: Map<string, VCard> = new Map();

    // Generate V-Card with selective disclosure
    generateVCard(
        userId: string,
        documentId: string,
        disclosureFields: SelectiveDisclosure['field'][]
    ): VCard {
        const userBlock = blockchainSimulator.getUserBlock(userId);
        if (!userBlock) {
            throw new Error('User not found');
        }

        const document = userBlock.documents.find(d => d.id === documentId);
        if (!document) {
            throw new Error('Document not found');
        }

        // Auto-rotate Block ID if needed
        blockchainSimulator.autoRotateIfNeeded(userId);

        // Create selective disclosures
        const disclosures: SelectiveDisclosure[] = disclosureFields.map(field => {
            return this.createDisclosure(document, field);
        });

        // Generate V-Card
        const vCardId = `VCARD-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        const now = new Date();
        const expiresAt = new Date(now.getTime() + 25 * 1000); // 25 seconds

        const vCard: VCard = {
            id: vCardId,
            userId,
            blockId: userBlock.blockId,
            documentId,
            disclosures,
            signature: '', // Will be set below
            expiresAt,
            createdAt: now,
        };

        // Sign V-Card
        const vCardData = JSON.stringify({
            id: vCardId,
            blockId: userBlock.blockId,
            documentId,
            disclosures,
            expiresAt: expiresAt.toISOString(),
        });
        vCard.signature = cryptoService.sign(vCardData, userBlock.sessionKey);

        // Store active V-Card
        this.activeVCards.set(vCardId, vCard);

        // Auto-expire after 25 seconds
        setTimeout(() => {
            this.activeVCards.delete(vCardId);
        }, 25000);

        return vCard;
    }

    // Create selective disclosure for a specific field
    private createDisclosure(document: Document, field: SelectiveDisclosure['field']): SelectiveDisclosure {
        switch (field) {
            case 'age':
                // Zero-knowledge proof: prove age > 18 without revealing exact age
                const birthDate = new Date(document.issueDate); // Simplified
                const ageProof = cryptoService.generateAgeProof(birthDate, 18);
                return {
                    field: 'age',
                    value: ageProof.isValid ? '18+' : 'Under 18',
                    proof: ageProof.proof,
                };

            case 'name':
                return {
                    field: 'name',
                    value: document.title, // In real app, extract from document data
                };

            case 'address':
                return {
                    field: 'address',
                    value: 'Redacted', // Only show if explicitly requested
                };

            case 'documentNumber':
                return {
                    field: 'documentNumber',
                    value: document.documentNumber,
                };

            case 'full':
                return {
                    field: 'full',
                    value: {
                        title: document.title,
                        issuer: document.issuer,
                        documentNumber: document.documentNumber,
                        issueDate: document.issueDate,
                        verified: document.verified,
                    },
                };

            default:
                return { field };
        }
    }

    // Verify V-Card
    verifyVCard(vCardId: string): {
        valid: boolean;
        expired: boolean;
        data?: VCard;
        message: string;
    } {
        const vCard = this.activeVCards.get(vCardId);

        if (!vCard) {
            return {
                valid: false,
                expired: true,
                message: 'V-Card not found or expired',
            };
        }

        const now = new Date();
        if (now > vCard.expiresAt) {
            this.activeVCards.delete(vCardId);
            return {
                valid: false,
                expired: true,
                message: 'V-Card has expired',
            };
        }

        // Verify signature
        const vCardData = JSON.stringify({
            id: vCard.id,
            blockId: vCard.blockId,
            documentId: vCard.documentId,
            disclosures: vCard.disclosures,
            expiresAt: vCard.expiresAt.toISOString(),
        });

        const userBlock = blockchainSimulator.getUserBlock(vCard.userId);
        if (!userBlock) {
            return {
                valid: false,
                expired: false,
                message: 'User not found',
            };
        }

        const signatureValid = cryptoService.verify(
            vCardData,
            vCard.signature,
            userBlock.sessionKey
        );

        if (!signatureValid) {
            return {
                valid: false,
                expired: false,
                message: 'Invalid signature',
            };
        }

        return {
            valid: true,
            expired: false,
            data: vCard,
            message: 'V-Card verified successfully',
        };
    }

    // Get all documents for a user
    getUserDocuments(userId: string): Document[] {
        return blockchainSimulator.getUserDocuments(userId);
    }

    // Verify document integrity
    verifyDocumentIntegrity(userId: string, documentId: string): boolean {
        return blockchainSimulator.verifyDocument(userId, documentId);
    }

    // Get document by ID
    getDocument(userId: string, documentId: string): Document | undefined {
        const documents = this.getUserDocuments(userId);
        return documents.find(d => d.id === documentId);
    }

    // Encode V-Card to QR-friendly string
    encodeVCardForQR(vCard: VCard): string {
        return JSON.stringify({
            id: vCard.id,
            blockId: vCard.blockId,
            disclosures: vCard.disclosures,
            signature: vCard.signature,
            expiresAt: vCard.expiresAt.toISOString(),
        });
    }

    // Decode V-Card from QR string
    decodeVCardFromQR(qrData: string): VCard | null {
        try {
            const data = JSON.parse(qrData);
            return {
                ...data,
                expiresAt: new Date(data.expiresAt),
                createdAt: new Date(),
            };
        } catch {
            return null;
        }
    }
}

export const documentService = new DocumentService();
