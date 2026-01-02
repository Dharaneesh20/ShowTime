import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
// import { MOVIES } from '../constants/data'; // Deprecated
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInUp } from 'react-native-reanimated';

export default function TheaterDetailScreen({ route }) {
    const { theater } = route.params;
    const navigation = useNavigation();

    const handleMoviePress = (movie) => {
        // If we select a movie from a theater, we need to pick a time, so we can reuse logic or go straight to seats if timing is mocked
        // For simplicity, let's mock the timing selection here or send to SeatSelection with defaults
        navigation.navigate('SeatSelection', {
            movie,
            theater,
            date: 'Today',
            time: '7:00 PM'
        });
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10 }}>
                    <Text style={{ color: 'white', fontSize: 24 }}>←</Text>
                </TouchableOpacity>
                <View>
                    <Text style={styles.title}>{theater.name}</Text>
                    <Text style={styles.subtitle}>{theater.location}</Text>
                </View>
            </View>

            <View style={{ padding: 20 }}>
                <Text style={styles.sectionTitle}>Now Showing</Text>
            </View>

            <FlatList
                data={theater.movies || []}
                keyExtractor={(item) => item._id || item.id}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
                ListEmptyComponent={
                    <Text style={{ color: COLORS.grey, textAlign: 'center', marginTop: 20 }}>
                        No movies scheduled currently.
                    </Text>
                }
                renderItem={({ item, index }) => (
                    <Animated.View entering={FadeInUp.delay(index * 100).duration(400)}>
                        <TouchableOpacity onPress={() => handleMoviePress(item)} activeOpacity={0.8} style={styles.movieRow}>
                            <GlassView style={styles.movieCard} intensity={40}>
                                <View style={{ flexDirection: 'row', padding: 10 }}>
                                    <Image source={{ uri: item.poster }} style={styles.poster} />
                                    <View style={{ marginLeft: 15, flex: 1, justifyContent: 'center' }}>
                                        <Text style={styles.movieTitle}>{item.title}</Text>
                                        <Text style={styles.movieInfo}>{item.genre} | ⭐ {item.rating}</Text>
                                        <View style={styles.bookBtn}>
                                            <Text style={styles.bookText}>Book 7:00 PM</Text>
                                        </View>
                                    </View>
                                </View>
                            </GlassView>
                        </TouchableOpacity>
                    </Animated.View>
                )}
            />
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.white,
        marginLeft: 10,
    },
    subtitle: {
        color: COLORS.grey,
        marginLeft: 10,
    },
    sectionTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    movieRow: {
        marginBottom: 16,
    },
    movieCard: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    poster: {
        width: 60,
        height: 90,
        borderRadius: 8,
    },
    movieTitle: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    movieInfo: {
        color: COLORS.grey,
        fontSize: 12,
        marginBottom: 8,
    },
    bookBtn: {
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignSelf: 'flex-start',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    bookText: {
        color: COLORS.primary,
        fontWeight: 'bold',
        fontSize: 12,
    },
});
