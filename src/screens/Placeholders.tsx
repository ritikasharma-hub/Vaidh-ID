import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

const createPlaceholderScreen = (name: string) => {
    return () => (
        <View style={styles.container}>
            <Text style={styles.text}>{name}</Text>
        </View>
    );
};

export const HomeScreen = createPlaceholderScreen('Home');
export const IssuedScreen = createPlaceholderScreen('Issued Documents');
export const QrCodeScreen = createPlaceholderScreen('QR Code');
export const ChatScreen = createPlaceholderScreen('AI Chat');
export const ProfileScreen = createPlaceholderScreen('Profile');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    text: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
    },
});
