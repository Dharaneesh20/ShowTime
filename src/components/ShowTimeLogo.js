import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export const ShowTimeLogo = ({ fontSize = 24 }) => (
    <View style={styles.container}>
        <Text style={[styles.text, { fontSize }]}>
            Show<Text style={{ color: COLORS.primary }}>Time</Text>
        </Text>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    text: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontStyle: 'italic',
        letterSpacing: 1,
    }
});
