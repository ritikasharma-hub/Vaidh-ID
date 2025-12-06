// Enhanced Blockchain Simulator for VaidhID
// Integrates DID, IPFS, and Cryptographic services

import { didManager } from './DIDManager';
import { ipfsSimulator } from './IPFSSimulator';
import { cryptoService } from './CryptoService';

export interface Document {
    id: string;
    type: string;
    title: string;
    issuer: string;
    issueDate: string;
    expiryDate?: string;
    documentNumber: string;
    verified: boolean;
    hash: string; // SHA-256 hash
    ipfsCID?: string; // IPFS Content Identifier
    encryptedData?: string; // Encrypted document data
}

export interface UserBlock {
    blockId: string; // Rotating Block ID
    did: string; // Decentralized Identifier
    userId: string;
    userName: string;
    phoneNumber: string;
    createdAt: string;
    lastRotated: string; // Block ID rotates every 24 hours
    documents: Document[];
    previousBlockHash: string;
    currentBlockHash: string;
    masterKey: string; // Encrypted master key
    sessionKey: string; // Current session key (rotates with Block ID)
}

class BlockchainSimulator {
    private userBlocks: Map<string, UserBlock> = new Map();

    // Generate a unique Block ID (rotates every 24 hours)
    generateBlockId(): string {
        const timestamp = Date.now();
        const random = Math.random().toString(36).substring(2, 10).toUpperCase();
        return `BLK-${timestamp}-${random}`;
    }

    // Create a new user block with DID
    async createUserBlock(userId: string, userName: string, phoneNumber: string): Promise<UserBlock> {
        // Generate DID
        const did = didManager.generateDID(userId);

        // Generate Block ID
        const blockId = this.generateBlockId();
        const timestamp = new Date().toISOString();

        // Generate master key and session key
        const masterKey = cryptoService.generateSalt(32);
        const sessionKey = cryptoService.deriveSessionKey(
            masterKey,
            new Date().toDateString(),
            cryptoService.generateSalt()
        );

        const userBlock: UserBlock = {
            blockId,
            did: did.id,
            userId,
            userName,
            phoneNumber,
            createdAt: timestamp,
            lastRotated: timestamp,
            documents: [],
            previousBlockHash: '0000000000000000', // Genesis block
            currentBlockHash: '',
            masterKey: cryptoService.encrypt(masterKey, did.privateKey), // Encrypt master key
            sessionKey,
        };

        // Calculate current block hash
        const blockData = JSON.stringify({
            blockId,
            did: did.id,
            userId,
            userName,
            phoneNumber,
            timestamp,
        });
        userBlock.currentBlockHash = cryptoService.hash(blockData);

        this.userBlocks.set(userId, userBlock);
        return userBlock;
    }

    // Add a document to user's block with encryption and IPFS storage
    async addDocument(userId: string, document: Omit<Document, 'id' | 'hash' | 'ipfsCID' | 'encryptedData'>): Promise<Document> {
        const userBlock = this.userBlocks.get(userId);
        if (!userBlock) {
            throw new Error('User block not found');
        }

        // Generate document ID
        const docId = `DOC-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;

        // Serialize document data
        const documentData = JSON.stringify(document);

        // Encrypt document data
        const encryptedData = cryptoService.encrypt(documentData, userBlock.sessionKey);

        // Upload to IPFS
        const ipfsCID = await ipfsSimulator.addFile(encryptedData, true);

        // Generate document hash
        const docHash = cryptoService.hash(documentData);

        const newDocument: Document = {
            ...document,
            id: docId,
            hash: docHash,
            ipfsCID,
            encryptedData,
        };

        userBlock.documents.push(newDocument);

        // Update block hash
        const blockData = JSON.stringify(userBlock);
        userBlock.currentBlockHash = cryptoService.hash(blockData);

        console.log(`Document added: ${docId}`);
        console.log(`IPFS CID: ${ipfsCID}`);
        console.log(`Hash: ${docHash}`);

        return newDocument;
    }

    // Get user block
    getUserBlock(userId: string): UserBlock | undefined {
        return this.userBlocks.get(userId);
    }

    // Rotate Block ID (should be called every 24 hours)
    rotateBlockId(userId: string): string {
        const userBlock = this.userBlocks.get(userId);
        if (!userBlock) {
            throw new Error('User block not found');
        }

        const oldBlockHash = userBlock.currentBlockHash;
        const newBlockId = this.generateBlockId();

        // Derive new session key
        const newSessionKey = cryptoService.deriveSessionKey(
            userBlock.masterKey,
            new Date().toDateString(),
            cryptoService.generateSalt()
        );

        userBlock.previousBlockHash = oldBlockHash;
        userBlock.blockId = newBlockId;
        userBlock.sessionKey = newSessionKey;
        userBlock.lastRotated = new Date().toISOString();

        // Recalculate hash
        const blockData = JSON.stringify(userBlock);
        userBlock.currentBlockHash = cryptoService.hash(blockData);

        console.log(`Block ID rotated: ${newBlockId}`);
        console.log(`New session key generated`);

        return newBlockId;
    }

    // Check if Block ID needs rotation (24 hours)
    needsRotation(userId: string): boolean {
        const userBlock = this.userBlocks.get(userId);
        if (!userBlock) return false;

        const lastRotated = new Date(userBlock.lastRotated);
        const now = new Date();
        const hoursSinceRotation = (now.getTime() - lastRotated.getTime()) / (1000 * 60 * 60);

        return hoursSinceRotation >= 24;
    }

    // Auto-rotate if needed
    autoRotateIfNeeded(userId: string): boolean {
        if (this.needsRotation(userId)) {
            this.rotateBlockId(userId);
            return true;
        }
        return false;
    }

    // Export user block as JSON
    exportUserBlockJSON(userId: string): string {
        const userBlock = this.userBlocks.get(userId);
        if (!userBlock) {
            throw new Error('User block not found');
        }

        return JSON.stringify(userBlock, null, 2);
    }

    // Get all documents for a user
    getUserDocuments(userId: string): Document[] {
        const userBlock = this.userBlocks.get(userId);
        return userBlock?.documents || [];
    }

    // Revoke user identity (kill switch)
    revokeIdentity(userId: string): boolean {
        const userBlock = this.userBlocks.get(userId);
        if (!userBlock) return false;

        // Mark as revoked in the block
        userBlock.currentBlockHash = 'REVOKED';

        // Unpin all IPFS files (make them garbage-collectable)
        userBlock.documents.forEach(async (doc) => {
            if (doc.ipfsCID) {
                await ipfsSimulator.unpinFile(doc.ipfsCID);
            }
        });

        console.log(`Identity revoked for user: ${userId}`);
        return true;
    }

    // Verify document integrity
    verifyDocument(userId: string, documentId: string): boolean {
        const userBlock = this.userBlocks.get(userId);
        if (!userBlock) return false;

        const document = userBlock.documents.find(d => d.id === documentId);
        if (!document) return false;

        // Recalculate hash and compare
        const documentData = JSON.stringify({
            type: document.type,
            title: document.title,
            issuer: document.issuer,
            issueDate: document.issueDate,
            documentNumber: document.documentNumber,
            verified: document.verified,
        });

        const calculatedHash = cryptoService.hash(documentData);
        return calculatedHash === document.hash;
    }

    // Get blockchain statistics
    getStats(): {
        totalUsers: number;
        totalDocuments: number;
        totalIPFSStorage: number;
        activeBlockIDs: number;
    } {
        let totalDocuments = 0;
        let activeBlockIDs = 0;

        this.userBlocks.forEach(block => {
            totalDocuments += block.documents.length;
            if (block.currentBlockHash !== 'REVOKED') {
                activeBlockIDs++;
            }
        });

        const ipfsStats = ipfsSimulator.getStats();

        return {
            totalUsers: this.userBlocks.size,
            totalDocuments,
            totalIPFSStorage: ipfsStats.totalSize,
            activeBlockIDs,
        };
    }
}

// Singleton instance
export const blockchainSimulator = new BlockchainSimulator();

// Mock data initialization
export const initializeMockData = async (userId: string, userName: string, phoneNumber: string) => {
    // Create user block
    const userBlock = await blockchainSimulator.createUserBlock(userId, userName, phoneNumber);

    // Add mock documents for Aditya Dave
    const mockDocuments = [
        {
            type: 'AADHAAR',
            title: 'Aadhaar Card',
            issuer: 'Unique Identification Authority of India',
            issueDate: '2015-03-20',
            documentNumber: '1234 5678 9012',
            verified: true,
        },
        {
            type: 'PAN',
            title: 'PAN Card',
            issuer: 'Income Tax Department',
            issueDate: '2018-06-15',
            documentNumber: 'ABCDE1234F',
            verified: true,
        },
        {
            type: 'DRIVING_LICENSE',
            title: 'Driving License',
            issuer: 'Ministry of Road Transport and Highways',
            issueDate: '2020-03-10',
            expiryDate: '2040-03-10',
            documentNumber: 'MH-1420110012345',
            verified: true,
        },
        {
            type: 'VACCINATION',
            title: 'COVID-19 Vaccination Certificate',
            issuer: 'Ministry of Health & Family Welfare',
            issueDate: '2021-08-15',
            documentNumber: 'VAC-2021-123456',
            verified: true,
        },
        {
            type: 'DEGREE',
            title: 'Bachelor of Technology',
            issuer: 'Mumbai University',
            issueDate: '2023-06-15',
            documentNumber: 'MU-2023-CS-4567',
            verified: true,
        },
    ];

    for (const doc of mockDocuments) {
        await blockchainSimulator.addDocument(userId, doc);
    }

    console.log('Mock data initialized for user:', userId);
    console.log('DID:', userBlock.did);
    console.log('Block ID:', userBlock.blockId);

    return userBlock;
};
