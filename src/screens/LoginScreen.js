import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Alert } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store';
import Animated, { FadeInUp } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function LoginScreen() {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Note: Actual login happens after OTP in this flow as per requirements
    const handleLoginPress = () => {
        if (email === 'admin@admin.com' && password === 'admin') {
            navigation.navigate('OTP', { email });
        } else {
            Alert.alert('Error', 'Invalid Credentials. Use admin@admin.com / admin');
        }
    };

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.header}>
                    <Text style={styles.title}>Welcome Back</Text>
                    <Text style={styles.subtitle}>Sign in to continue</Text>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(400).springify()}>
                    <GlassView style={styles.formCard} intensity={80}>
                        <View style={{ padding: 24 }}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="admin@admin.com"
                                placeholderTextColor={COLORS.grey}
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                            />

                            <Text style={styles.label}>Password</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="admin"
                                placeholderTextColor={COLORS.grey}
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry
                            />

                            <TouchableOpacity style={styles.button} onPress={handleLoginPress}>
                                <Text style={styles.buttonText}>Login</Text>
                            </TouchableOpacity>

                            <View style={styles.divider}>
                                <View style={styles.line} />
                                <Text style={styles.orText}>OR</Text>
                                <View style={styles.line} />
                            </View>

                            <TouchableOpacity style={[styles.button, styles.googleButton]} onPress={() => Alert.alert('Google Auth', 'Mocking Google Sign In')}>
                                <Text style={styles.buttonText}>Sign in with Google</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={() => navigation.navigate('Register')} style={{ marginTop: 20, alignItems: 'center' }}>
                                <Text style={{ color: COLORS.grey }}>Don't have an account? <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Register</Text></Text>
                            </TouchableOpacity>
                        </View>
                    </GlassView>
                </Animated.View>
            </View>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    header: {
        marginBottom: 40,
    },
    title: {
        fontSize: 40,
        fontWeight: '800', // Extra bold
        color: COLORS.white,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: COLORS.grey,
    },
    formCard: {
        borderRadius: 30,
    },
    label: {
        color: COLORS.white,
        fontSize: 14,
        marginBottom: 8,
        marginLeft: 4,
        fontWeight: '600',
    },
    input: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 16,
        padding: 16,
        color: COLORS.white,
        fontSize: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    button: {
        backgroundColor: COLORS.primary,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    googleButton: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginTop: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
        shadowColor: 'transparent',
    },
    buttonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 24,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    orText: {
        color: COLORS.grey,
        marginHorizontal: 16,
        fontSize: 14,
    },
});
