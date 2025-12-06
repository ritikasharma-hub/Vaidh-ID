import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Share } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { Share2, Download, Printer } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { SecurityService } from '../services/SecurityService';

export default function QrCodeScreen() {
    const [qrValue, setQrValue] = useState('');
    const [timeLeft, setTimeLeft] = useState(25); // 25 seconds timer
    const [blockId, setBlockId] = useState('');

    // Initialize Block ID (rotates daily, but fixed for session here)
    useEffect(() => {
        setBlockId(SecurityService.generateBlockId());
    }, []);

    // Generate new QR code and reset timer
    const refreshQrCode = () => {
        const newToken = SecurityService.generateVCardToken();
        setQrValue(JSON.stringify({
            blockId: blockId,
            token: newToken,
            type: 'VAIDH_ID_VCARD'
        }));
        setTimeLeft(25);
    };

    // Timer logic
    useEffect(() => {
        refreshQrCode(); // Initial generation

        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    refreshQrCode(); // Auto-refresh when time is up
                    return 25;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [blockId]);

    const handleShare = async () => {
        try {
            await Share.share({
                message: `My VaidhID V-Card Token: ${qrValue}`,
            });
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Aditya Dave</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.qrContainer}>
                    {qrValue ? (
                        <QRCode
                            value={qrValue}
                            size={250}
                            color="black"
                            backgroundColor="white"
                        />
                    ) : (
                        <View style={{ width: 250, height: 250, backgroundColor: '#eee' }} />
                    )}
                </View>

                <Text style={styles.timerText}>
                    00 : {timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                </Text>

                <View style={styles.actionsContainer}>
                    <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
                        <View style={styles.actionIcon}>
                            <Share2 color={COLORS.primary} size={24} />
                        </View>
                        <Text style={styles.actionText}>Share vCard</Text>
                        <View style={{ flex: 1 }} />
                        <Text style={styles.arrow}>{'>'}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={styles.actionIcon}>
                            <Download color={COLORS.primary} size={24} />
                        </View>
                        <Text style={styles.actionText}>Download vCard</Text>
                        <View style={{ flex: 1 }} />
                        <Text style={styles.arrow}>{'>'}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.actionButton}>
                        <View style={styles.actionIcon}>
                            <Printer color={COLORS.primary} size={24} />
                        </View>
                        <Text style={styles.actionText}>Print QR Code</Text>
                        <View style={{ flex: 1 }} />
                        <Text style={styles.arrow}>{'>'}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: 50,
        alignItems: 'center',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 40,
        paddingHorizontal: 20,
    },
    qrContainer: {
        padding: 20,
        backgroundColor: COLORS.white,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
        marginBottom: 30,
    },
    timerText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 40,
    },
    actionsContainer: {
        width: '100%',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    actionIcon: {
        marginRight: 15,
    },
    actionText: {
        fontSize: 16,
        color: '#4B5563',
        fontWeight: '500',
    },
    arrow: {
        fontSize: 20,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
});
