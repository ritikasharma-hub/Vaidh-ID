// IPFS Simulator
// Simulates IPFS (InterPlanetary File System) for decentralized storage

export interface IPFSFile {
    cid: string; // Content Identifier (IPFS hash)
    data: string; // Encrypted data
    size: number; // File size in bytes
    timestamp: string;
    pinned: boolean; // Whether file is pinned (persistent)
}

class IPFSSimulator {
    private storage: Map<string, IPFSFile> = new Map();

    // Add file to IPFS (simulated)
    async addFile(data: string, pin: boolean = true): Promise<string> {
        // Generate CID (Content Identifier) - IPFS hash
        const cid = this.generateCID(data);

        const file: IPFSFile = {
            cid,
            data,
            size: data.length,
            timestamp: new Date().toISOString(),
            pinned: pin,
        };

        this.storage.set(cid, file);

        // Simulate network delay
        await this.delay(100);

        return cid;
    }

    // Retrieve file from IPFS
    async getFile(cid: string): Promise<string | null> {
        // Simulate network delay
        await this.delay(50);

        const file = this.storage.get(cid);
        return file ? file.data : null;
    }

    // Pin file (make it persistent)
    async pinFile(cid: string): Promise<boolean> {
        const file = this.storage.get(cid);
        if (file) {
            file.pinned = true;
            return true;
        }
        return false;
    }

    // Unpin file (allow garbage collection)
    async unpinFile(cid: string): Promise<boolean> {
        const file = this.storage.get(cid);
        if (file) {
            file.pinned = false;
            return true;
        }
        return false;
    }

    // Get file metadata
    async getFileInfo(cid: string): Promise<IPFSFile | null> {
        return this.storage.get(cid) || null;
    }

    // Generate CID (IPFS-style hash)
    private generateCID(data: string): string {
        // Simulate IPFS CID (base58-encoded multihash)
        // Real IPFS uses: Qm + base58(sha256(data))
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            hash = ((hash << 5) - hash) + data.charCodeAt(i);
            hash = hash & hash;
        }

        // Generate base58-like string
        const hashStr = Math.abs(hash).toString(36).toUpperCase();
        return `Qm${hashStr}${this.randomString(32)}`;
    }

    // Generate random string
    private randomString(length: number): string {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    // Simulate network delay
    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Get storage stats
    getStats(): { totalFiles: number; totalSize: number; pinnedFiles: number } {
        let totalSize = 0;
        let pinnedFiles = 0;

        this.storage.forEach(file => {
            totalSize += file.size;
            if (file.pinned) pinnedFiles++;
        });

        return {
            totalFiles: this.storage.size,
            totalSize,
            pinnedFiles,
        };
    }

    // Clear unpinned files (garbage collection)
    garbageCollect(): number {
        let removed = 0;
        this.storage.forEach((file, cid) => {
            if (!file.pinned) {
                this.storage.delete(cid);
                removed++;
            }
        });
        return removed;
    }
}

export const ipfsSimulator = new IPFSSimulator();
