import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

export default function MovieDetailScreen({ route }) {
    const { movie } = route.params || {};
    const navigation = useNavigation();

    if (!movie) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: COLORS.white }}>Error: Movie details not found.</Text>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginTop: 20, padding: 10, backgroundColor: COLORS.primary, borderRadius: 10 }}>
                    <Text style={{ color: 'white' }}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Full Screen Background Image */}
            <Image source={{ uri: movie.poster }} style={styles.poster} resizeMode="cover" />

            {/* Gradient Overlay */}
            <LinearGradient
                colors={['transparent', COLORS.background]}
                locations={[0.2, 0.9]}
                style={StyleSheet.absoluteFill}
            />

            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <GlassView intensity={40} style={styles.iconContainer}>
                            <Text style={{ color: 'white', fontSize: 24 }}>←</Text>
                        </GlassView>
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.spacer} />

                    <Animated.View entering={FadeInDown.springify()}>
                        <Text style={styles.title}>{movie.title}</Text>

                        <View style={styles.tags}>
                            <View style={styles.tag}><Text style={styles.tagText}>{movie.genre}</Text></View>
                            <View style={styles.tag}><Text style={styles.tagText}>⭐ {movie.rating}</Text></View>
                            <View style={styles.tag}><Text style={styles.tagText}>2h 15m</Text></View>
                        </View>

                        <GlassView style={styles.infoCard} intensity={60}>
                            <View style={{ padding: 20 }}>
                                <Text style={styles.sectionTitle}>Storyline</Text>
                                <Text style={styles.description}>{movie.description}</Text>

                                <Text style={[styles.sectionTitle, { marginTop: 20 }]}>Cast</Text>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    {[1, 2, 3, 4].map((i) => (
                                        <View key={i} style={{ marginRight: 16, alignItems: 'center' }}>
                                            <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: 'gray', marginBottom: 8 }} />
                                            <Text style={{ color: COLORS.grey, fontSize: 12 }}>Actor {i}</Text>
                                        </View>
                                    ))}
                                </ScrollView>
                            </View>
                        </GlassView>
                    </Animated.View>
                </ScrollView>

                <Animated.View entering={FadeInDown.delay(200)} style={styles.footer}>
                    <TouchableOpacity style={styles.bookButton} onPress={() => navigation.navigate('TheaterSelection', { movie })}>
                        <Text style={styles.bookText}>Book Tickets</Text>
                    </TouchableOpacity>
                </Animated.View>
            </SafeAreaView>
        </View>
    );
}

// Helper to wrap SafeArea
import { SafeAreaView } from 'react-native-safe-area-context';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    poster: {
        ...StyleSheet.absoluteFillObject,
        height: height * 0.7,
    },
    header: {
        paddingHorizontal: 20,
        marginTop: 10,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollContent: {
        paddingBottom: 120,
    },
    spacer: {
        height: height * 0.4,
    },
    title: {
        fontSize: 36,
        fontWeight: 'bold',
        color: COLORS.white,
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    tags: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        gap: 10,
        marginBottom: 24,
    },
    tag: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    tagText: {
        color: COLORS.white,
        fontSize: 12,
    },
    infoCard: {
        marginHorizontal: 10,
        borderRadius: 30,
        marginBottom: 20,
    },
    sectionTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    description: {
        color: COLORS.grey,
        lineHeight: 22,
    },
    footer: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
    },
    bookButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 18,
        borderRadius: 20,
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    bookText: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
});
