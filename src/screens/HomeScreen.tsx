import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Image, Platform, StatusBar as RNStatusBar } from 'react-native';
import { COLORS } from '../constants/theme';
import { Search, Mic, ChevronRight } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
    const navigation = useNavigation();

    const documents = [
        {
            id: '1',
            title: 'Aadhaar Card',
            number: 'XXXX-XXXX-XXXX',
            issuer: 'Unique Identification Authority of India (UIDAI)',
            type: 'aadhaar'
        },
        {
            id: '2',
            title: 'Driving License',
            number: 'DL-XXXXXXXXXX',
            issuer: 'Ministry of Road Transport and Highways',
            type: 'dl'
        },
    ];

    const utilityFeatures = [
        { id: '1', title: 'Verify Document', icon: '📄' },
        { id: '2', title: 'Share V-Card', icon: '🔗' },
        { id: '3', title: 'Scan QR', icon: '📷' },
        { id: '4', title: 'Block ID Info', icon: '🔐' },
        { id: '5', title: 'Audit Log', icon: '📊' },
        { id: '6', title: 'Settings', icon: '⚙️' },
        { id: '7', title: 'Help', icon: '❓' },
        { id: '8', title: 'Security', icon: '🛡️' },
        { id: '9', title: 'Backup', icon: '💾' },
    ];

    return (
        <View style={styles.container}>
            {/* Orange Header */}
            <View style={styles.headerBackground}>
                <SafeAreaView>
                    <View style={styles.headerContent}>
                        <View style={styles.logoContainer}>
                            <Image
                                source={require('../../assets/vaidhidlogo.png')}
                                style={styles.logo}
                                resizeMode="contain"
                            />
                        </View>
                        <TouchableOpacity
                            style={styles.profileImageContainer}
                            onPress={() => navigation.navigate('Profile' as never)}
                        >
                            <Image
                                source={require('../../assets/aditya.png')}
                                style={styles.profileImage}
                                resizeMode="cover"
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Welcome Text */}
                    <View style={styles.welcomeSection}>
                        <Text style={styles.welcomeText}>Welcome, Aditya Dave!</Text>
                        <Text style={styles.subtitleText}>
                            VaidhID "Issued Document" are at par with original document as per IT ACR, 2000
                        </Text>
                    </View>
                </SafeAreaView>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search color="#9CA3AF" size={20} />
                    <Text style={styles.searchPlaceholder}>Search for</Text>
                    <View style={styles.searchActions}>
                        <View style={styles.filterButton} />
                        <Mic color="#374151" size={20} />
                    </View>
                </View>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Document Cards */}
                <View style={styles.documentsSection}>
                    {documents.map((doc) => (
                        <View key={doc.id} style={styles.documentCard}>
                            <View style={styles.documentHeader}>
                                <View style={styles.documentIconContainer}>
                                    {doc.type === 'aadhaar' && (
                                        <View style={styles.aadhaarIcon}>
                                            <Text style={styles.aadhaarIconText}>आधार</Text>
                                        </View>
                                    )}
                                    {doc.type === 'dl' && (
                                        <View style={styles.dlIcon}>
                                            <Text style={styles.dlIconText}>DL</Text>
                                        </View>
                                    )}
                                </View>
                                <View style={styles.documentInfo}>
                                    <Text style={styles.documentTitle}>{doc.title}</Text>
                                    <Text style={styles.documentNumber}>{doc.number}</Text>
                                </View>
                            </View>
                            <View style={styles.documentFooter}>
                                <Text style={styles.issuerText}>{doc.issuer}</Text>
                            </View>
                            {/* Watermark */}
                            {doc.type === 'aadhaar' && (
                                <View style={styles.watermark}>
                                    <Text style={styles.watermarkText}>आधार</Text>
                                </View>
                            )}
                        </View>
                    ))}
                </View>

                {/* VaidhID Utility Section */}
                <View style={styles.utilitySection}>
                    <Text style={styles.sectionTitle}>VaidhID Utility</Text>
                    <View style={styles.utilityGrid}>
                        {utilityFeatures.map((feature) => (
                            <TouchableOpacity key={feature.id} style={styles.utilityCard}>
                                <Text style={styles.utilityIcon}>{feature.icon}</Text>
                                <Text style={styles.utilityTitle}>{feature.title}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Bottom padding for tab bar */}
                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F9FAFB',
    },
    headerBackground: {
        backgroundColor: COLORS.primary,
        paddingBottom: 20,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
        paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 0,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    logoContainer: {
        height: 100,
        width: 180,
        marginRight: 'auto',
        marginLeft: -40,
    },
    logo: {
        width: '100%',
        height: '100%',
    },
    profileImageContainer: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    welcomeSection: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    welcomeText: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    subtitleText: {
        color: COLORS.white,
        fontSize: 11,
        opacity: 0.9,
        lineHeight: 16,
    },
    searchContainer: {
        paddingHorizontal: 20,
        marginTop: -25,
        marginBottom: 20,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 25,
        paddingHorizontal: 16,
        paddingVertical: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        gap: 10,
    },
    searchPlaceholder: {
        flex: 1,
        color: '#9CA3AF',
        fontSize: 15,
    },
    searchActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    filterButton: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    documentsSection: {
        paddingHorizontal: 20,
        gap: 15,
    },
    documentCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        position: 'relative',
        overflow: 'hidden',
    },
    documentHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    documentIconContainer: {
        marginRight: 12,
    },
    aadhaarIcon: {
        width: 50,
        height: 50,
        backgroundColor: '#1E3A8A',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    aadhaarIconText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    dlIcon: {
        width: 50,
        height: 50,
        backgroundColor: '#059669',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
    },
    dlIconText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    documentInfo: {
        flex: 1,
    },
    documentTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    documentNumber: {
        fontSize: 13,
        color: COLORS.textLight,
    },
    documentFooter: {
        borderTopWidth: 1,
        borderTopColor: '#F3F4F6',
        paddingTop: 12,
    },
    issuerText: {
        fontSize: 11,
        color: COLORS.textLight,
    },
    watermark: {
        position: 'absolute',
        right: -10,
        bottom: -10,
        opacity: 0.05,
    },
    watermarkText: {
        fontSize: 80,
        fontWeight: 'bold',
        color: '#1E3A8A',
    },
    utilitySection: {
        paddingHorizontal: 20,
        marginTop: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 15,
    },
    utilityGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    utilityCard: {
        width: '30.5%',
        aspectRatio: 1,
        backgroundColor: '#E5E7EB',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
    },
    utilityIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    utilityTitle: {
        fontSize: 11,
        color: COLORS.text,
        textAlign: 'center',
        fontWeight: '500',
    },
});
