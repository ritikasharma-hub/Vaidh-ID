import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { X, ArrowLeft } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';

interface DetailScreenProps {
    title: string;
    content: string;
}

export function PersonalDetailsScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Personal Details</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.content}>
                <Text style={styles.sectionTitle}>Name</Text>
                <Text style={styles.sectionValue}>Aditya Dave</Text>

                <Text style={styles.sectionTitle}>Date of Birth</Text>
                <Text style={styles.sectionValue}>15 June 1995</Text>

                <Text style={styles.sectionTitle}>Address</Text>
                <Text style={styles.sectionValue}>Mumbai, Maharashtra 400001</Text>

                <Text style={styles.sectionTitle}>Email</Text>
                <Text style={styles.sectionValue}>aditya.dave@example.com</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

export function SettingsScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.content}>
                <Text style={styles.sectionTitle}>Notifications</Text>
                <Text style={styles.sectionValue}>Push notifications enabled</Text>

                <Text style={styles.sectionTitle}>Language</Text>
                <Text style={styles.sectionValue}>English</Text>

                <Text style={styles.sectionTitle}>Theme</Text>
                <Text style={styles.sectionValue}>Light Mode</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

export function SecurityScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Security & Privacy</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.content}>
                <Text style={styles.sectionTitle}>Block ID Rotation</Text>
                <Text style={styles.sectionValue}>Every 24 hours (Active)</Text>

                <Text style={styles.sectionTitle}>Encryption</Text>
                <Text style={styles.sectionValue}>AES-256 Enabled</Text>

                <Text style={styles.sectionTitle}>Biometric Lock</Text>
                <Text style={styles.sectionValue}>Fingerprint Enabled</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

export function DataSharingScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Data Sharing Control</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.content}>
                <Text style={styles.sectionTitle}>V-Card Permissions</Text>
                <Text style={styles.sectionValue}>Selective disclosure enabled</Text>

                <Text style={styles.sectionTitle}>Auto-expire V-Cards</Text>
                <Text style={styles.sectionValue}>25 seconds</Text>

                <Text style={styles.sectionTitle}>Audit Logs</Text>
                <Text style={styles.sectionValue}>All sharing tracked</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

export function BackupScreen() {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color={COLORS.text} size={24} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Backup & Restore</Text>
                <View style={{ width: 24 }} />
            </View>
            <ScrollView style={styles.content}>
                <Text style={styles.sectionTitle}>Last Backup</Text>
                <Text style={styles.sectionValue}>Today at 2:30 PM</Text>

                <Text style={styles.sectionTitle}>Backup Location</Text>
                <Text style={styles.sectionValue}>IPFS Decentralized Storage</Text>

                <Text style={styles.sectionTitle}>Auto Backup</Text>
                <Text style={styles.sectionValue}>Daily at 3:00 AM</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textLight,
        marginTop: 20,
        marginBottom: 8,
    },
    sectionValue: {
        fontSize: 16,
        color: COLORS.text,
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
    },
});
