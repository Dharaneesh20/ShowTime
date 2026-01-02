import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';
import { GlassView } from './GlassView';

export const TheaterCard = ({ theater, onPress }) => {
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress} style={{ marginBottom: 16 }}>
            <GlassView style={styles.container} intensity={40}>
                <View style={{ padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <View>
                        <Text style={styles.name}>{theater.name}</Text>
                        <Text style={styles.location}>{theater.location} • {theater.distance || '2.5 km'}</Text>
                        <View style={styles.tags}>
                            {(theater.amenities || theater.facilities || []).map((fac, index) => (
                                <View key={index} style={styles.tag}>
                                    <Text style={styles.tagText}>{fac}</Text>
                                </View>
                            ))}
                        </View>
                    </View>
                    <View style={styles.arrow}>
                        <Text style={{ color: COLORS.primary, fontWeight: 'bold' }}>Book</Text>
                    </View>
                </View>
            </GlassView>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: 20,
    },
    name: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    location: {
        color: COLORS.grey,
        fontSize: 14,
        marginBottom: 8,
    },
    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    tagText: {
        color: COLORS.grey,
        fontSize: 10,
    },
});
