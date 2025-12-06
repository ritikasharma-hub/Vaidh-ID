// AI Service for Vaidhika AI
// Connects to actual AI API (OpenAI/Gemini) for intelligent responses

export interface AIMessage {
    role: 'user' | 'assistant';
    content: string;
}

export interface AIResponse {
    message: string;
    timestamp: Date;
}

class AIService {
    private conversationHistory: AIMessage[] = [];
    private apiKey: string = ''; // Set this to use real API

    // System prompt for Vaidhika AI
    private systemPrompt = `You are Vaidhika AI, a helpful assistant for the VaidhID digital identity platform. 
You help users with:
- Understanding their blockchain-secured documents
- Explaining how Block ID rotation works
- Guiding them through document verification
- Answering questions about privacy and security
- Helping with V-Card generation and sharing

Be concise, friendly, and security-focused. Always emphasize the blockchain and privacy features of VaidhID.`;

    // Send message to AI (with fallback to mock responses)
    async sendMessage(userMessage: string): Promise<AIResponse> {
        this.conversationHistory.push({
            role: 'user',
            content: userMessage,
        });

        // Try real API first (if API key is set)
        if (this.apiKey) {
            try {
                const response = await this.callRealAPI(userMessage);
                this.conversationHistory.push({
                    role: 'assistant',
                    content: response,
                });
                return {
                    message: response,
                    timestamp: new Date(),
                };
            } catch (error) {
                console.log('AI API failed, using fallback');
            }
        }

        // Fallback to intelligent mock responses
        const response = this.generateIntelligentResponse(userMessage);
        this.conversationHistory.push({
            role: 'assistant',
            content: response,
        });

        return {
            message: response,
            timestamp: new Date(),
        };
    }

    // Call real AI API (OpenAI/Gemini)
    private async callRealAPI(message: string): Promise<string> {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // TODO: Implement actual API call
        // Example for OpenAI:
        // const response = await fetch('https://api.openai.com/v1/chat/completions', {
        //     method: 'POST',
        //     headers: {
        //         'Authorization': `Bearer ${this.apiKey}`,
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({
        //         model: 'gpt-3.5-turbo',
        //         messages: [
        //             { role: 'system', content: this.systemPrompt },
        //             ...this.conversationHistory,
        //         ],
        //     }),
        // });

        throw new Error('API not configured');
    }

    // Generate intelligent mock responses based on keywords
    private generateIntelligentResponse(message: string): string {
        const lowerMessage = message.toLowerCase();

        // Keyword-based responses
        if (lowerMessage.includes('block') && lowerMessage.includes('id')) {
            return 'Your Block ID is a unique identifier that rotates every 24 hours for maximum security. This means even if someone intercepts your Block ID today, it becomes useless tomorrow. Think of it as a shapeshifting shield that changes its frequency daily!';
        }

        if (lowerMessage.includes('document') || lowerMessage.includes('add')) {
            return 'To add a document, tap the "+" button on the home screen. You can verify documents from government databases like RTO (Driving License), UIDAI (Aadhaar), or universities. Each document is encrypted with AES-256 and stored on IPFS with a unique hash on the blockchain.';
        }

        if (lowerMessage.includes('v-card') || lowerMessage.includes('qr')) {
            return 'V-Cards are time-limited QR codes (valid for 25 seconds) that let you share documents securely. You can choose what to share - just your age, just your name, or the full document. The verifier never gets a copy, only proof that the document is valid!';
        }

        if (lowerMessage.includes('secure') || lowerMessage.includes('safe') || lowerMessage.includes('privacy')) {
            return 'VaidhID uses blockchain-inspired security with rotating Block IDs, AES-256 encryption, and zero-knowledge proofs. Your documents are stored on IPFS (decentralized), and only you hold the decryption keys. Even we can\'t access your data!';
        }

        if (lowerMessage.includes('verify') || lowerMessage.includes('check')) {
            return 'Document verification happens in real-time. When you add a document, we check it against the issuer\'s database (RTO, UIDAI, etc.). Once verified, the document hash is stored on the blockchain, making it tamper-proof forever.';
        }

        if (lowerMessage.includes('how') && lowerMessage.includes('work')) {
            return 'VaidhID works like this: 1) You create a DID (Decentralized ID), 2) Add documents from government sources, 3) Documents are encrypted and stored on IPFS, 4) Only the hash goes on blockchain, 5) Share via V-Cards with selective disclosure. Your data, your control!';
        }

        if (lowerMessage.includes('aadhaar') || lowerMessage.includes('aadhar')) {
            return 'Aadhaar can be added by entering your 12-digit number. We verify it with UIDAI\'s database, encrypt it, and store only the hash on blockchain. Your Aadhaar number is never exposed - we use zero-knowledge proofs for age verification!';
        }

        if (lowerMessage.includes('pan')) {
            return 'PAN cards are verified through the Income Tax Department\'s database. Enter your 10-character PAN number, and we\'ll fetch and verify it in real-time. Perfect for KYC without sharing physical documents!';
        }

        if (lowerMessage.includes('driving') || lowerMessage.includes('license') || lowerMessage.includes('dl')) {
            return 'Driving Licenses are verified via the RTO database. Just enter your DL number, and we\'ll pull your verified license data. Show it to traffic police via V-Card - no need to carry the physical card!';
        }

        if (lowerMessage.includes('help') || lowerMessage.includes('what can you')) {
            return 'I can help you with:\n• Adding and verifying documents\n• Understanding Block ID rotation\n• Generating V-Cards for sharing\n• Explaining security features\n• Troubleshooting issues\n\nWhat would you like to know?';
        }

        // Default intelligent response
        const defaultResponses = [
            'I can help you with that! VaidhID uses blockchain technology to keep your documents secure. What specific aspect would you like to know more about?',
            'Great question! VaidhID is designed to give you complete control over your digital identity. Would you like me to explain how document verification works?',
            'I\'m here to help! You can add documents, generate V-Cards, or check your blockchain security status. What would you like to do?',
            'VaidhID makes digital identity simple and secure. Your data is encrypted, decentralized, and always under your control. How can I assist you today?',
        ];

        return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
    }

    // Set API key for real AI
    setAPIKey(key: string) {
        this.apiKey = key;
    }

    // Clear conversation history
    clearHistory() {
        this.conversationHistory = [];
    }

    // Get conversation history
    getHistory(): AIMessage[] {
        return this.conversationHistory;
    }
}

export const aiService = new AIService();
