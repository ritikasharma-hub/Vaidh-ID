import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Platform, StatusBar as RNStatusBar } from 'react-native';
import { COLORS } from '../constants/theme';
import { blockchainSimulator, Document } from '../services/BlockchainSimulator';
import { CheckCircle, FileText } from 'lucide-react-native';

export default function IssuedScreen() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [userId, setUserId] = useState<string>('');

    useEffect(() => {
        // Get current user ID (in real app, get from auth context)
        const currentUserId = 'USER-9876543210'; // Mock user ID
        setUserId(currentUserId);

        // Load documents
        loadDocuments(currentUserId);
    }, []);

    const loadDocuments = (uid: string) => {
        const userDocs = blockchainSimulator.getUserDocuments(uid);
        setDocuments(userDocs);
    };

    const getDocumentIcon = (type: string) => {
        const icons: Record<string, { bg: string; text: string; emoji: string }> = {
            'AADHAAR': { bg: '#1E3A8A', text: 'आधार', emoji: '🆔' },
            'PAN': { bg: '#7C3AED', text: 'PAN', emoji: '💳' },
            'DRIVING_LICENSE': { bg: '#059669', text: 'DL', emoji: '🚗' },
            'VACCINATION': { bg: '#DC2626', text: 'VAC', emoji: '💉' },
            'DEGREE': { bg: '#EA580C', text: 'EDU', emoji: '🎓' },
        };
        return icons[type] || { bg: '#6B7280', text: 'DOC', emoji: '📄' };
    };

    const renderDocument = ({ item }: { item: Document }) => {
        const iconData = getDocumentIcon(item.type);

        return (
            <TouchableOpacity style={styles.documentCard}>
                <View style={styles.cardHeader}>
                    <View style={[styles.iconContainer, { backgroundColor: iconData.bg }]}>
                        <Text style={styles.iconText}>{iconData.text}</Text>
                    </View>
                    <View style={styles.documentInfo}>
                        <View style={styles.titleRow}>
                            <Text style={styles.documentTitle}>{item.title}</Text>
                            {item.verified && (
                                <CheckCircle color="#10B981" size={18} />
                            )}
                        </View>
                        <Text style={styles.documentNumber}>{item.documentNumber}</Text>
                        <Text style={styles.issuerText}>{item.issuer}</Text>
                    </View>
                </View>

                <View style={styles.cardFooter}>
                    <View style={styles.metaRow}>
                        <Text style={styles.metaLabel}>Issue Date:</Text>
                        <Text style={styles.metaValue}>{new Date(item.issueDate).toLocaleDateString()}</Text>
                    </View>
                    {item.expiryDate && (
                        <View style={styles.metaRow}>
                            <Text style={styles.metaLabel}>Expiry:</Text>
                            <Text style={styles.metaValue}>{new Date(item.expiryDate).toLocaleDateString()}</Text>
                        </View>
                    )}
                    <View style={styles.metaRow}>
                        <Text style={styles.metaLabel}>Hash:</Text>
                        <Text style={styles.hashValue}>{item.hash.substring(0, 16)}...</Text>
                    </View>
                    {item.ipfsCID && (
                        <View style={styles.metaRow}>
                            <Text style={styles.metaLabel}>IPFS:</Text>
                            <Text style={styles.hashValue}>{item.ipfsCID.substring(0, 16)}...</Text>
                        </View>
                    )}
                </View>
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Issued Documents</Text>
                <Text style={styles.headerSubtitle}>
                    {documents.length} document{documents.length !== 1 ? 's' : ''} on blockchain
                </Text>
            </View>

            {documents.length === 0 ? (
                <View style={styles.emptyState}>
                    <FileText color="#9CA3AF" size={64} />
                    <Text style={styles.emptyText}>No documents yet</Text>
                    <Text style={styles.emptySubtext}>Add documents to get started</Text>
                </View>
            ) : (
                <FlatList
                    data={documents}
                    renderItem={renderDocument}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
    },
    header: {
        padding: 20,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.textLight,
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    documentCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    iconContainer: {
        width: 56,
        height: 56,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    iconText: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: 'bold',
    },
    documentInfo: {
        flex: 1,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    documentTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    documentNumber: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: 4,
    },
    issuerText: {
        fontSize: 11,
        color: COLORS.textLight,
    },
    cardFooter: {
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
        gap: 6,
    },
    metaRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    metaLabel: {
        fontSize: 12,
        color: COLORS.textLight,
        fontWeight: '500',
    },
    metaValue: {
        fontSize: 12,
        color: COLORS.text,
    },
    hashValue: {
        fontSize: 11,
        color: COLORS.primary,
        fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.text,
        marginTop: 16,
    },
    emptySubtext: {
        fontSize: 14,
        color: COLORS.textLight,
        marginTop: 8,
    },
});
