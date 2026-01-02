import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { COLORS, STYLES } from '../constants/theme';

export const GlassView = ({ children, style, intensity = 50, tint = 'dark' }) => {
    return (
        <View style={[styles.container, style]}>
            <BlurView intensity={intensity} tint={tint} style={StyleSheet.absoluteFill} />
            <View style={styles.content}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: COLORS.glassBorder,
        backgroundColor: 'rgba(20,20,30,0.3)', // Fallback / Base tint
        ...STYLES.shadow,
    },
    content: {
        // Ensure content sits on top
        zIndex: 1,
    },
});
