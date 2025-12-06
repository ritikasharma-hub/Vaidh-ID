import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { COLORS } from '../constants/theme';
import { Fingerprint } from 'lucide-react-native';
import { blockchainSimulator, initializeMockData } from '../services/BlockchainSimulator';

export default function LoginScreen({ onLoginSuccess }: { onLoginSuccess: (userId: string) => void }) {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState<'phone' | 'otp'>('phone');
    const [loading, setLoading] = useState(false);

    const handleSendOTP = () => {
        if (phoneNumber.length === 10) {
            setLoading(true);
            // Mock API call
            setTimeout(() => {
                setLoading(false);
                setStep('otp');
            }, 1000);
        }
    };

    const handleVerifyOTP = async () => {
        if (otp.length === 6) {
            setLoading(true);
            // Mock verification - accept any 6-digit OTP
            setTimeout(async () => {

                // Create user ID from phone number
                const userId = `USER-${phoneNumber}`;

                // Initialize blockchain data for this user
                await initializeMockData(userId, 'Aditya Dave', `+91${phoneNumber}`);

                // Log blockchain data (for demo purposes)
                const userBlock = blockchainSimulator.getUserBlock(userId);
                console.log('User Blockchain Block Created:');
                console.log(JSON.stringify(userBlock, null, 2));

                setLoading(false);
                onLoginSuccess(userId);
            }, 1000);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.content}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Image
                        source={require('../../assets/vaidhidlogo.png')}
                        style={styles.logoImage}
                        resizeMode="contain"
                    />
                    <Text style={styles.subtitle}>Blockchain-Secured Digital Identity</Text>
                </View>

                {/* Form */}
                <View style={styles.formContainer}>
                    {step === 'phone' ? (
                        <>
                            <Text style={styles.title}>Login with Mobile Number</Text>
                            <Text style={styles.description}>
                                Enter your mobile number to receive an OTP and create your blockchain ID
                            </Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.countryCode}>+91</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Mobile Number"
                                    placeholderTextColor="#9CA3AF"
                                    keyboardType="phone-pad"
                                    maxLength={10}
                                    value={phoneNumber}
                                    onChangeText={setPhoneNumber}
                                />
                            </View>

                            <TouchableOpacity
                                style={[
                                    styles.button,
                                    phoneNumber.length !== 10 && styles.buttonDisabled
                                ]}
                                onPress={handleSendOTP}
                                disabled={phoneNumber.length !== 10 || loading}
                            >
                                <Text style={styles.buttonText}>
                                    {loading ? 'Sending...' : 'Send OTP'}
                                </Text>
                            </TouchableOpacity>
                        </>
                    ) : (
                        <>
                            <Text style={styles.title}>Verify OTP</Text>
                            <Text style={styles.description}>
                                Enter the 6-digit OTP sent to +91 {phoneNumber}
                            </Text>

                            <TextInput
                                style={styles.otpInput}
                                placeholder="Enter OTP"
                                placeholderTextColor="#9CA3AF"
                                keyboardType="number-pad"
                                maxLength={6}
                                value={otp}
                                onChangeText={setOtp}
                                textAlign="center"
                                autoFocus
                            />

                            <TouchableOpacity
                                style={[
                                    styles.button,
                                    otp.length !== 6 && styles.buttonDisabled
                                ]}
                                onPress={handleVerifyOTP}
                                disabled={otp.length !== 6 || loading}
                            >
                                <Text style={styles.buttonText}>
                                    {loading ? 'Creating Blockchain ID...' : 'Verify & Login'}
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.resendButton}
                                onPress={() => setStep('phone')}
                            >
                                <Text style={styles.resendText}>Change Number</Text>
                            </TouchableOpacity>
                        </>
                    )}
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        By continuing, you agree to VaidhID's
                    </Text>
                    <Text style={styles.footerLink}>Terms & Privacy Policy</Text>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
    },
    header: {
        alignItems: 'center',
        marginTop: 60,
        marginBottom: 40,
    },
    logoImage: {
        width: 200,
        height: 80,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 14,
        color: COLORS.textLight,
        marginTop: 4,
    },
    formContainer: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 8,
    },
    description: {
        fontSize: 14,
        color: COLORS.textLight,
        marginBottom: 32,
        lineHeight: 20,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    countryCode: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.text,
        marginRight: 12,
        paddingRight: 12,
        borderRightWidth: 1,
        borderRightColor: '#E5E7EB',
    },
    input: {
        flex: 1,
        height: 56,
        fontSize: 16,
        color: COLORS.text,
    },
    otpInput: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        height: 56,
        fontSize: 24,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 24,
        letterSpacing: 8,
    },
    button: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonDisabled: {
        backgroundColor: '#FCA5A5',
        opacity: 0.6,
    },
    buttonText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    resendButton: {
        marginTop: 16,
        alignItems: 'center',
    },
    resendText: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: '600',
    },
    footer: {
        alignItems: 'center',
        paddingBottom: 32,
    },
    footerText: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    footerLink: {
        fontSize: 12,
        color: COLORS.primary,
        fontWeight: '600',
        marginTop: 4,
    },
});
