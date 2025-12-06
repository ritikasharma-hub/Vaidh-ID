import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MoreVertical, Fingerprint } from 'lucide-react-native'; // Using Fingerprint as Aadhaar placeholder
import { COLORS } from '../constants/theme';

interface DocumentCardProps {
    title: string;
    issuer: string;
    onPress?: () => void;
}

export default function DocumentCard({ title, issuer, onPress }: DocumentCardProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            <View style={styles.iconContainer}>
                {/* Placeholder for the document logo. In a real app, this would be an Image */}
                <Fingerprint color={COLORS.primary} size={32} />
            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.issuer}>{issuer}</Text>
            </View>
            <TouchableOpacity style={styles.menuButton}>
                <MoreVertical color={COLORS.black} size={24} />
            </TouchableOpacity>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        // Elevation for Android
        elevation: 2,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFF7ED', // Light orange bg
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    infoContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 4,
    },
    issuer: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    menuButton: {
        padding: 8,
    },
});
