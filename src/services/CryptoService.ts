// Cryptographic Service
// Handles encryption, hashing, and digital signatures

export class CryptoService {
    // AES-256 Encryption (simulated)
    encrypt(data: string, key: string): string {
        // In production: use crypto-js or native crypto
        // For now, simple XOR cipher for demonstration
        let encrypted = '';
        for (let i = 0; i < data.length; i++) {
            const charCode = data.charCodeAt(i) ^ key.charCodeAt(i % key.length);
            encrypted += String.fromCharCode(charCode);
        }
        // Base64 encode
        return btoa(encrypted);
    }

    // AES-256 Decryption (simulated)
    decrypt(encryptedData: string, key: string): string {
        // Base64 decode
        const encrypted = atob(encryptedData);
        let decrypted = '';
        for (let i = 0; i < encrypted.length; i++) {
            const charCode = encrypted.charCodeAt(i) ^ key.charCodeAt(i % key.length);
            decrypted += String.fromCharCode(charCode);
        }
        return decrypted;
    }

    // SHA-256 Hash (simulated)
    hash(data: string): string {
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            const char = data.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32-bit integer
        }
        // Convert to hex and pad to 64 characters (SHA-256 length)
        return Math.abs(hash).toString(16).padStart(64, '0');
    }

    // HMAC-SHA256 (for key derivation)
    hmac(message: string, key: string): string {
        // Simplified HMAC
        const combined = key + message;
        return this.hash(combined);
    }

    // Generate digital signature (simulated)
    sign(message: string, privateKey: string): string {
        // In production: use ECDSA or RSA
        const hash = this.hash(message);
        const signature = this.encrypt(hash, privateKey);
        return signature;
    }

    // Verify digital signature (simulated)
    verify(message: string, signature: string, publicKey: string): boolean {
        try {
            const hash = this.hash(message);
            const decrypted = this.decrypt(signature, publicKey);
            return hash === decrypted;
        } catch {
            return false;
        }
    }

    // Derive session key from master key
    deriveSessionKey(masterKey: string, date: string, salt: string): string {
        const combined = `${masterKey}${date}${salt}`;
        return this.hash(combined);
    }

    // Generate random salt
    generateSalt(length: number = 16): string {
        let salt = '';
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < length; i++) {
            salt += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return salt;
    }

    // Zero-knowledge proof simulation (prove age > 18 without revealing exact age)
    generateAgeProof(birthDate: Date, threshold: number = 18): {
        proof: string;
        isValid: boolean;
    } {
        const age = this.calculateAge(birthDate);
        const isValid = age >= threshold;

        // Generate proof without revealing exact age
        const proof = this.hash(`${birthDate.toISOString()}${threshold}${isValid}`);

        return { proof, isValid };
    }

    // Verify age proof
    verifyAgeProof(birthDate: Date, threshold: number, proof: string): boolean {
        const expectedProof = this.hash(`${birthDate.toISOString()}${threshold}${this.calculateAge(birthDate) >= threshold}`);
        return proof === expectedProof;
    }

    // Calculate age from birth date
    private calculateAge(birthDate: Date): number {
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }

    // Merkle tree root calculation (for document integrity)
    calculateMerkleRoot(hashes: string[]): string {
        if (hashes.length === 0) return '';
        if (hashes.length === 1) return hashes[0];

        const newLevel: string[] = [];
        for (let i = 0; i < hashes.length; i += 2) {
            if (i + 1 < hashes.length) {
                newLevel.push(this.hash(hashes[i] + hashes[i + 1]));
            } else {
                newLevel.push(hashes[i]);
            }
        }

        return this.calculateMerkleRoot(newLevel);
    }
}

export const cryptoService = new CryptoService();
