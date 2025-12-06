import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Home, FileText, QrCode, MessageSquare, User, Scan } from 'lucide-react-native';
import { COLORS } from '../constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
    const insets = useSafeAreaInsets();

    const handleScanPress = () => {
        // Navigate to ScanDocument modal (it's in the parent Stack navigator)
        navigation.getParent()?.navigate('ScanDocument' as never);
    };

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            {state.routes.map((route, index) => {
                const { options } = descriptors[route.key];
                const label =
                    options.tabBarLabel !== undefined
                        ? options.tabBarLabel
                        : options.title !== undefined
                            ? options.title
                            : route.name;

                const isFocused = state.index === index;

                const onPress = () => {
                    const event = navigation.emit({
                        type: 'tabPress',
                        target: route.key,
                        canPreventDefault: true,
                    });

                    if (!isFocused && !event.defaultPrevented) {
                        navigation.navigate(route.name);
                    }
                };

                const onLongPress = () => {
                    navigation.emit({
                        type: 'tabLongPress',
                        target: route.key,
                    });
                };

                let IconComponent;
                switch (route.name) {
                    case 'Home':
                        IconComponent = Home;
                        break;
                    case 'Issued':
                        IconComponent = FileText;
                        break;
                    case 'QrCode':
                        IconComponent = QrCode;
                        break;
                    case 'Chat':
                        IconComponent = MessageSquare;
                        break;
                    case 'Profile': // Assuming we might want a profile tab or similar, but design shows 4 items + center
                        // Actually design shows: Home, Issued, [Center], QR Code, AI Chat.
                        // Wait, the screenshot shows 5 items at the bottom?
                        // Screenshot 1: Home, Issued, [Orange Icon], QR Code, AI Chat.
                        // So 5 tabs.
                        // Let's map them correctly.
                        IconComponent = User; // Just a placeholder if needed, but we have specific icons.
                        break;
                    default:
                        IconComponent = Home;
                }

                // Add center scan button after Issued tab (index 1)
                const shouldShowCenterButton = index === 1;

                return (
                    <React.Fragment key={index}>
                        <TouchableOpacity
                            accessibilityRole="button"
                            accessibilityState={isFocused ? { selected: true } : {}}
                            accessibilityLabel={options.tabBarAccessibilityLabel}
                            onPress={onPress}
                            onLongPress={onLongPress}
                            style={styles.tabItem}
                        >
                            <IconComponent
                                color={isFocused ? COLORS.primary : COLORS.gray}
                                size={24}
                            />
                            {label && typeof label === 'string' && (
                                <Text
                                    style={[
                                        styles.label,
                                        { color: isFocused ? COLORS.primary : COLORS.gray },
                                    ]}
                                >
                                    {label}
                                </Text>
                            )}
                        </TouchableOpacity>

                        {/* Center Scan Button */}
                        {shouldShowCenterButton && (
                            <TouchableOpacity
                                accessibilityRole="button"
                                accessibilityLabel="Scan Document"
                                onPress={handleScanPress}
                                style={styles.centerButtonContainer}
                            >
                                <View style={styles.centerButton}>
                                    <Scan color={COLORS.white} size={32} strokeWidth={2.5} />
                                </View>
                            </TouchableOpacity>
                        )}
                    </React.Fragment>
                );
            })}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        height: 60 + (Platform.OS === 'ios' ? 20 : 0), // Adjust for safe area
        alignItems: 'center',
        justifyContent: 'space-around',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    tabItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 10,
    },
    label: {
        fontSize: 10,
        marginTop: 4,
        fontWeight: '500',
    },
    centerButtonContainer: {
        top: -25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    centerButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        borderWidth: 4,
        borderColor: COLORS.white,
    },
});
