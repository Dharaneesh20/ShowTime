import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../constants/theme';
import { GlassView } from './GlassView';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.7;

export const MovieCard = ({ movie, onPress }) => {
    return (
        <TouchableOpacity activeOpacity={0.8} onPress={onPress}>
            <View style={styles.container}>
                <Image source={{ uri: movie.poster }} style={styles.poster} resizeMode="cover" />
                <GlassView style={styles.details} intensity={60} tint="dark">
                    <View style={{ padding: 12 }}>
                        <Text style={styles.title} numberOfLines={1}>{movie.title}</Text>
                        <View style={styles.row}>
                            <Text style={styles.rating}>★ {movie.rating}</Text>
                            <Text style={styles.genre} numberOfLines={1}>{movie.genre}</Text>
                        </View>
                    </View>
                </GlassView>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: CARD_WIDTH,
        height: CARD_WIDTH * 1.5,
        marginRight: 20,
        borderRadius: 24,
        overflow: 'hidden',
    },
    poster: {
        width: '100%',
        height: '100%',
    },
    details: {
        position: 'absolute',
        bottom: 12,
        left: 12,
        right: 12,
        borderRadius: 16,
    },
    title: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rating: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    genre: {
        color: COLORS.grey,
        maxWidth: '70%',
    },
});
