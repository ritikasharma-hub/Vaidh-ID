import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, FlatList, SafeAreaView, Platform, StatusBar as RNStatusBar } from 'react-native';
import { Send } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { aiService } from '../services/AIService';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
}

export default function ChatScreen() {
    const [inputText, setInputText] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hello! I am Vaidhika AI, your digital identity assistant. How can I help you today?',
            sender: 'bot',
            timestamp: new Date(),
        },
    ]);

    const handleSend = async () => {
        if (!inputText.trim()) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            text: inputText,
            sender: 'user',
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMsg]);
        const currentInput = inputText;
        setInputText('');

        // Get AI response
        try {
            const aiResponse = await aiService.sendMessage(currentInput);

            const botMsg: Message = {
                id: (Date.now() + 1).toString(),
                text: aiResponse.message,
                sender: 'bot',
                timestamp: aiResponse.timestamp,
            };
            setMessages((prev) => [...prev, botMsg]);
        } catch (error) {
            console.error('AI service error:', error);
        }
    };

    const renderItem = ({ item }: { item: Message }) => {
        const isBot = item.sender === 'bot';
        return (
            <View style={[
                styles.messageContainer,
                isBot ? styles.botMessageContainer : styles.userMessageContainer
            ]}>
                {isBot && (
                    <View style={styles.botAvatar}>
                        <Text style={styles.botAvatarText}>V</Text>
                    </View>
                )}
                <View style={[
                    styles.bubble,
                    isBot ? styles.botBubble : styles.userBubble
                ]}>
                    <Text style={[
                        styles.messageText,
                        isBot ? styles.botText : styles.userText
                    ]}>{item.text}</Text>
                </View>
                {!isBot && (
                    <View style={styles.userAvatar}>
                        <Text style={styles.userAvatarText}>You</Text>
                    </View>
                )}
            </View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerAvatar}>
                    <Text style={styles.headerAvatarText}>V</Text>
                </View>
                <View style={styles.headerInfo}>
                    <Text style={styles.headerTitle}>Vaidhika AI</Text>
                    <Text style={styles.headerSubtitle}>Always here to help</Text>
                </View>
            </View>

            {/* Messages List */}
            <FlatList
                data={messages}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Input Area - Fixed at bottom */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Message"
                    placeholderTextColor="#9CA3AF"
                    value={inputText}
                    onChangeText={setInputText}
                />
                <TouchableOpacity
                    style={styles.sendButton}
                    onPress={handleSend}
                >
                    <Send color={COLORS.white} size={24} />
                </TouchableOpacity>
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
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB',
        paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight : 20,
    },
    headerAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    headerAvatarText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    headerSubtitle: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    messageContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        alignItems: 'flex-end',
    },
    botMessageContainer: {
        justifyContent: 'flex-start',
    },
    userMessageContainer: {
        justifyContent: 'flex-end',
    },
    botAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    botAvatarText: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
    },
    userAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#4B5563',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 8,
    },
    userAvatarText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: 'bold',
    },
    bubble: {
        maxWidth: '75%',
        padding: 12,
        borderRadius: 20,
    },
    botBubble: {
        backgroundColor: '#F3F4F6',
        borderTopLeftRadius: 4,
    },
    userBubble: {
        backgroundColor: COLORS.primary,
        borderTopRightRadius: 4,
    },
    messageText: {
        fontSize: 16,
    },
    botText: {
        color: COLORS.text,
    },
    userText: {
        color: COLORS.white,
    },
    inputContainer: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingBottom: 90, // Positioned above scan button
        paddingTop: 12,
        backgroundColor: 'transparent',
        alignItems: 'center',
        position: 'absolute',
        bottom: 30,
        left: 0,
        right: 0,
    },
    input: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: 30,
        paddingHorizontal: 20,
        paddingVertical: 12,
        fontSize: 16,
        color: COLORS.text,
        marginRight: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    sendButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
});
