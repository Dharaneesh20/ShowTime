import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { useStore } from '../store';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function OTPScreen({ route }) {
    const { email } = route.params || { email: 'user@example.com' };
    const [otp, setOtp] = useState('');
    const login = useStore(state => state.login);

    const handleVerify = () => {
        if (otp === '111111') {
            login(email);
        } else {
            Alert.alert('Error', 'Invalid OTP. Try 111111');
        }
    };

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.header}>
                    <Text style={styles.title}>Verification</Text>
                    <Text style={styles.subtitle}>Enter the code sent to {email}</Text>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(400).springify()}>
                    <GlassView style={styles.glass} intensity={80}>
                        <View style={{ padding: 24, alignItems: 'center' }}>
                            <TextInput
                                style={styles.otpInput}
                                placeholder="000000"
                                placeholderTextColor={COLORS.grey}
                                value={otp}
                                onChangeText={setOtp}
                                keyboardType="numeric"
                                maxLength={6}
                                textAlign="center"
                            />

                            <TouchableOpacity style={styles.button} onPress={handleVerify}>
                                <Text style={styles.buttonText}>Verify & Login</Text>
                            </TouchableOpacity>

                            <Text style={{ color: COLORS.grey, marginTop: 20 }}>
                                Resend code in <Text style={{ color: COLORS.white }}>30s</Text>
                            </Text>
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
        alignItems: 'center',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 16,
        color: COLORS.grey,
        textAlign: 'center',
    },
    glass: {
        borderRadius: 30,
    },
    otpInput: {
        backgroundColor: 'rgba(0,0,0,0.3)',
        borderRadius: 16,
        padding: 20,
        color: COLORS.white,
        fontSize: 32,
        marginBottom: 30,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        width: '100%',
        letterSpacing: 10,
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: COLORS.success,
        borderRadius: 16,
        paddingVertical: 18,
        alignItems: 'center',
        width: '100%',
        shadowColor: COLORS.success,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    buttonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
});
