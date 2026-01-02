import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, Alert } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function RegisterScreen() {
    const navigation = useNavigation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleRegister = () => {
        if (email && name) {
            // Mock email sending
            Alert.alert('Verification Sent', `An OTP has been sent to ${email}. (Use 111111)`);
            navigation.navigate('OTP', { email });
        } else {
            Alert.alert('Error', 'Please fill all fields');
        }
    };

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <Text style={{ color: COLORS.white, fontSize: 24 }}>←</Text>
                    </TouchableOpacity>
                    <Text style={styles.title}>Create Account</Text>
                    <Text style={styles.subtitle}>Join us for the best movies</Text>
                </Animated.View>

                <Animated.View entering={FadeInUp.delay(400).springify()}>
                    <GlassView style={styles.formCard} intensity={80}>
                        <View style={{ padding: 24 }}>
                            <Text style={styles.label}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="John Doe"
                                placeholderTextColor={COLORS.grey}
                                value={name}
                                onChangeText={setName}
                            />

                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="john@example.com"
                                placeholderTextColor={COLORS.grey}
                                value={email}
                                onChangeText={setEmail}
                                autoCapitalize="none"
                            />

                            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                                <Text style={styles.buttonText}>Register</Text>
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
    backButton: {
        marginBottom: 20,
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    title: {
        fontSize: 40,
        fontWeight: '800',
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
    buttonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
});
