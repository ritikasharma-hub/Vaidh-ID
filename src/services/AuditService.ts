// Audit Service
// Tracks all access attempts and document verifications

export interface AuditLog {
    id: string;
    userId: string;
    action: 'VCARD_GENERATED' | 'VCARD_VERIFIED' | 'DOCUMENT_ADDED' | 'BLOCK_ROTATED' | 'IDENTITY_REVOKED';
    documentId?: string;
    verifierAddress?: string; // DID or wallet address of verifier
    timestamp: Date;
    blockId: string;
    metadata?: Record<string, any>;
}

class AuditService {
    private logs: Map<string, AuditLog[]> = new Map();

    // Log an action
    logAction(
        userId: string,
        action: AuditLog['action'],
        blockId: string,
        metadata?: {
            documentId?: string;
            verifierAddress?: string;
            [key: string]: any;
        }
    ): AuditLog {
        const log: AuditLog = {
            id: `LOG-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`,
            userId,
            action,
            documentId: metadata?.documentId,
            verifierAddress: metadata?.verifierAddress,
            timestamp: new Date(),
            blockId,
            metadata,
        };

        const userLogs = this.logs.get(userId) || [];
        userLogs.push(log);
        this.logs.set(userId, userLogs);

        console.log(`Audit log created: ${action} for user ${userId}`);

        return log;
    }

    // Get all logs for a user
    getUserLogs(userId: string): AuditLog[] {
        return this.logs.get(userId) || [];
    }

    // Get logs by action type
    getUserLogsByAction(userId: string, action: AuditLog['action']): AuditLog[] {
        const userLogs = this.getUserLogs(userId);
        return userLogs.filter(log => log.action === action);
    }

    // Get logs for a specific document
    getDocumentLogs(userId: string, documentId: string): AuditLog[] {
        const userLogs = this.getUserLogs(userId);
        return userLogs.filter(log => log.documentId === documentId);
    }

    // Get recent logs (last N)
    getRecentLogs(userId: string, count: number = 10): AuditLog[] {
        const userLogs = this.getUserLogs(userId);
        return userLogs.slice(-count).reverse();
    }

    // Get logs within a time range
    getLogsByTimeRange(userId: string, startDate: Date, endDate: Date): AuditLog[] {
        const userLogs = this.getUserLogs(userId);
        return userLogs.filter(log =>
            log.timestamp >= startDate && log.timestamp <= endDate
        );
    }

    // Get statistics
    getStats(userId: string): {
        totalActions: number;
        vCardsGenerated: number;
        vCardsVerified: number;
        documentsAdded: number;
        blockRotations: number;
    } {
        const userLogs = this.getUserLogs(userId);

        return {
            totalActions: userLogs.length,
            vCardsGenerated: userLogs.filter(l => l.action === 'VCARD_GENERATED').length,
            vCardsVerified: userLogs.filter(l => l.action === 'VCARD_VERIFIED').length,
            documentsAdded: userLogs.filter(l => l.action === 'DOCUMENT_ADDED').length,
            blockRotations: userLogs.filter(l => l.action === 'BLOCK_ROTATED').length,
        };
    }

    // Export logs as JSON
    exportLogs(userId: string): string {
        const userLogs = this.getUserLogs(userId);
        return JSON.stringify(userLogs, null, 2);
    }

    // Clear old logs (privacy feature - keep only last 90 days)
    clearOldLogs(userId: string, daysToKeep: number = 90): number {
        const userLogs = this.getUserLogs(userId);
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - daysToKeep);

        const filteredLogs = userLogs.filter(log => log.timestamp >= cutoffDate);
        const removedCount = userLogs.length - filteredLogs.length;

        this.logs.set(userId, filteredLogs);

        return removedCount;
    }
}

export const auditService = new AuditService();
