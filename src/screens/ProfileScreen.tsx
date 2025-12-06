import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, Image, Linking } from 'react-native';
import { X, User, Settings, Shield, Share2, Database, Phone, ChevronRight, LogOut } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
    const navigation = useNavigation();

    const profileOptions = [
        {
            id: '1',
            title: 'Personal Details',
            subtitle: 'Name, DOB, Address',
            icon: User,
            onPress: () => navigation.navigate('PersonalDetails' as never),
        },
        {
            id: '2',
            title: 'Settings',
            subtitle: 'App preferences & notifications',
            icon: Settings,
            onPress: () => navigation.navigate('Settings' as never),
        },
        {
            id: '3',
            title: 'Security & Privacy',
            subtitle: 'Block ID rotation, encryption',
            icon: Shield,
            onPress: () => navigation.navigate('Security' as never),
        },
        {
            id: '4',
            title: 'Data Sharing Control',
            subtitle: 'Manage V-Card permissions',
            icon: Share2,
            onPress: () => navigation.navigate('DataSharing' as never),
        },
        {
            id: '5',
            title: 'Backup & Restore',
            subtitle: 'Blockchain backup to cloud',
            icon: Database,
            onPress: () => navigation.navigate('Backup' as never),
        },
    ];

    const governmentContacts = [
        {
            id: '1',
            name: 'UIDAI (Aadhaar)',
            phone: '1947',
            website: 'https://uidai.gov.in',
        },
        {
            id: '2',
            name: 'Income Tax Department',
            phone: '1800-180-1961',
            website: 'https://incometaxindia.gov.in',
        },
        {
            id: '3',
            name: 'Ministry of Road Transport',
            phone: '1800-110-321',
            website: 'https://parivahan.gov.in',
        },
        {
            id: '4',
            name: 'Ministry of Health',
            phone: '1075',
            website: 'https://mohfw.gov.in',
        },
        {
            id: '5',
            name: 'Digital India',
            phone: '1800-3000-3468',
            website: 'https://digitalindia.gov.in',
        },
    ];

    const handleCall = (phone: string) => {
        Linking.openURL(`tel:${phone}`);
    };

    const handleWebsite = (url: string) => {
        Linking.openURL(url);
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <SafeAreaView>
                    <View style={styles.headerContent}>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => navigation.goBack()}
                        >
                            <X color={COLORS.white} size={24} />
                        </TouchableOpacity>
                        <Text style={styles.headerTitle}>Profile</Text>
                        <View style={{ width: 40 }} />
                    </View>
                </SafeAreaView>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <Image
                        source={require('../../assets/aditya.png')}
                        style={styles.profileImage}
                        resizeMode="cover"
                    />
                    <Text style={styles.profileName}>Aditya Dave</Text>
                    <Text style={styles.profilePhone}>+91 9876543210</Text>
                    <View style={styles.didContainer}>
                        <Text style={styles.didLabel}>DID:</Text>
                        <Text style={styles.didValue}>did:vaidh:0x7a3f9b2e...</Text>
                    </View>
                    <View style={styles.blockIdContainer}>
                        <Text style={styles.blockIdLabel}>Block ID:</Text>
                        <Text style={styles.blockIdValue}>BLK-1733265412-A7F3</Text>
                    </View>
                </View>

                {/* Profile Options */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Settings</Text>
                    {profileOptions.map((option) => {
                        const IconComponent = option.icon;
                        return (
                            <TouchableOpacity
                                key={option.id}
                                style={styles.optionItem}
                                onPress={option.onPress}
                            >
                                <View style={styles.optionIcon}>
                                    <IconComponent color={COLORS.primary} size={22} />
                                </View>
                                <View style={styles.optionContent}>
                                    <Text style={styles.optionTitle}>{option.title}</Text>
                                    <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                                </View>
                                <ChevronRight color={COLORS.textLight} size={20} />
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Government Contacts */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Government Contacts</Text>
                    <Text style={styles.sectionDescription}>
                        Official helpline numbers and websites for document issuers
                    </Text>
                    {governmentContacts.map((contact) => (
                        <View key={contact.id} style={styles.contactItem}>
                            <View style={styles.contactInfo}>
                                <Text style={styles.contactName}>{contact.name}</Text>
                                <TouchableOpacity
                                    style={styles.contactPhone}
                                    onPress={() => handleCall(contact.phone)}
                                >
                                    <Phone color={COLORS.primary} size={14} />
                                    <Text style={styles.contactPhoneText}>{contact.phone}</Text>
                                </TouchableOpacity>
                            </View>
                            <TouchableOpacity
                                style={styles.websiteButton}
                                onPress={() => handleWebsite(contact.website)}
                            >
                                <Text style={styles.websiteButtonText}>Visit</Text>
                            </TouchableOpacity>
                        </View>
                    ))}
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton}>
                    <LogOut color="#DC2626" size={20} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                {/* App Version */}
                <View style={styles.versionContainer}>
                    <Text style={styles.versionText}>VaidhID v1.0.0</Text>
                    <Text style={styles.versionSubtext}>Blockchain-Secured Identity</Text>
                </View>

                <View style={{ height: 40 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.primary,
        paddingBottom: 20,
    },
    headerContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    closeButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        flex: 1,
    },
    profileCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: 20,
        marginTop: -10,
        borderRadius: 16,
        padding: 24,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 16,
        borderWidth: 3,
        borderColor: COLORS.primary,
    },
    profileName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    profilePhone: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: 16,
    },
    didContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        marginBottom: 8,
    },
    didLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.textLight,
        marginRight: 6,
    },
    didValue: {
        fontSize: 12,
        fontFamily: 'monospace',
        color: COLORS.text,
    },
    blockIdContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF7ED',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    blockIdLabel: {
        fontSize: 12,
        fontWeight: '600',
        color: COLORS.primary,
        marginRight: 6,
    },
    blockIdValue: {
        fontSize: 12,
        fontFamily: 'monospace',
        color: COLORS.primary,
    },
    section: {
        marginTop: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    sectionDescription: {
        fontSize: 13,
        color: COLORS.textLight,
        marginBottom: 16,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    optionIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFF7ED',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    optionContent: {
        flex: 1,
    },
    optionTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 2,
    },
    optionSubtitle: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    contactItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: 14,
        borderRadius: 12,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    contactInfo: {
        flex: 1,
    },
    contactName: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 4,
    },
    contactPhone: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    contactPhoneText: {
        fontSize: 13,
        color: COLORS.primary,
        fontWeight: '500',
    },
    websiteButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    websiteButtonText: {
        color: COLORS.white,
        fontSize: 13,
        fontWeight: '600',
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        marginHorizontal: 20,
        marginTop: 32,
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FCA5A5',
        backgroundColor: '#FEF2F2',
    },
    logoutText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#DC2626',
    },
    versionContainer: {
        alignItems: 'center',
        marginTop: 24,
        paddingVertical: 16,
    },
    versionText: {
        fontSize: 13,
        fontWeight: '600',
        color: COLORS.textLight,
    },
    versionSubtext: {
        fontSize: 11,
        color: COLORS.textLight,
        marginTop: 2,
    },
});
