import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { COLORS } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export const ScreenWrapper = ({ children }) => {
    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            {/* Background Gradient */}
            <LinearGradient
                colors={['#0f172a', '#1e1b4b', '#000000']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
            />

            {/* Dynamic Orbs/Glows (Static for now, can animate) */}
            <View style={[styles.orb, styles.orb1]} />
            <View style={[styles.orb, styles.orb2]} />

            <View style={styles.content}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
    },
    orb: {
        position: 'absolute',
        width: width * 0.8,
        height: width * 0.8,
        borderRadius: width * 0.4,
        opacity: 0.3,
    },
    orb1: {
        top: -100,
        left: -100,
        backgroundColor: '#0a84ff',
        transform: [{ scale: 1.2 }],
        opacity: 0.2,
    },
    orb2: {
        bottom: -100,
        right: -100,
        backgroundColor: '#5e5ce6',
        opacity: 0.2,
    },
});
