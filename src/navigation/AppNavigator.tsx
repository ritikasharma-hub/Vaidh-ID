import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import HomeScreen from '../screens/HomeScreen';
import IssuedScreen from '../screens/IssuedScreen';
import QrCodeScreen from '../screens/QrCodeScreen';
import ChatScreen from '../screens/ChatScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ScanDocumentScreen from '../screens/ScanDocumentScreen';
import { PersonalDetailsScreen, SettingsScreen, SecurityScreen, DataSharingScreen, BackupScreen } from '../screens/ProfileDetailScreens';
import CustomTabBar from '../components/CustomTabBar';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Bottom Tab Navigator
function TabNavigator() {
    return (
        <Tab.Navigator
            tabBar={(props) => <CustomTabBar {...props} />}
            screenOptions={{
                headerShown: false,
            }}
            initialRouteName="Home"
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{ tabBarLabel: 'HOME' }}
            />
            <Tab.Screen
                name="Issued"
                component={IssuedScreen}
                options={{ tabBarLabel: 'ISSUED' }}
            />
            <Tab.Screen
                name="QrCode"
                component={QrCodeScreen}
                options={{ tabBarLabel: 'QR CODE' }}
            />
            <Tab.Screen
                name="Chat"
                component={ChatScreen}
                options={{ tabBarLabel: 'AI CHAT' }}
            />
        </Tab.Navigator>
    );
}

// Main Stack Navigator (includes Profile as a modal/overlay screen)
export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >
                <Stack.Screen name="MainTabs" component={TabNavigator} />
                <Stack.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{
                        presentation: 'modal',
                    }}
                />
                <Stack.Screen
                    name="ScanDocument"
                    component={ScanDocumentScreen}
                    options={{
                        presentation: 'modal',
                    }}
                />
                <Stack.Screen
                    name="PersonalDetails"
                    component={PersonalDetailsScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
                <Stack.Screen
                    name="Settings"
                    component={SettingsScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
                <Stack.Screen
                    name="Security"
                    component={SecurityScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
                <Stack.Screen
                    name="DataSharing"
                    component={DataSharingScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
                <Stack.Screen
                    name="Backup"
                    component={BackupScreen}
                    options={{
                        presentation: 'card',
                    }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
