import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { MovieCard } from '../components/MovieCard';
import { TheaterCard } from '../components/TheaterCard';
import { COLORS } from '../constants/theme';
// import { MOVIES, THEATERS } from '../constants/data'; // Deprecated
import { useStore } from '../store';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const navigation = useNavigation();
    const { location, setLocation, user, movies, theaters, loadMovies, loadTheaters } = useStore();
    const [activeTab, setActiveTab] = useState('Movies'); // Movies | Theaters

    useEffect(() => {
        loadMovies();
        loadTheaters();

        // Refresh every 15 seconds
        const interval = setInterval(() => {
            loadMovies();
            loadTheaters();
        }, 15000);

        return () => clearInterval(interval);
    }, []);

    const handleMoviePress = (movie) => {
        navigation.navigate('MovieDetail', { movie });
    };

    const renderHeader = () => (
        <View style={styles.header}>
            <View>
                <Text style={styles.greeting}>Hello, {user?.email?.split('@')[0] || 'Guest'} 👋</Text>
                <TouchableOpacity style={styles.locationBtn}>
                    <Text style={styles.locationText}>📍 {location} ▼</Text>
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.profileBtn} onPress={() => navigation.navigate('Profile')}>
                <GlassView style={styles.profileIcon} intensity={50}>
                    <Text style={{ fontSize: 20 }}>👤</Text>
                </GlassView>
            </TouchableOpacity>
        </View>
    );

    return (
        <ScreenWrapper>
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                    {renderHeader()}

                    {/* Search Bar */}
                    <GlassView style={styles.searchBar} intensity={30}>
                        <Text style={styles.searchText}>🔍 Search movies, theaters...</Text>
                    </GlassView>

                    {/* Now Showing Section */}
                    <Animated.View entering={FadeInDown.delay(200).springify()}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Now Showing</Text>
                            <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
                        </View>
                        <FlatList
                            data={movies}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 20 }}
                            keyExtractor={(item) => item._id || item.id}
                            renderItem={({ item }) => <MovieCard movie={item} onPress={() => handleMoviePress(item)} />}
                        />
                    </Animated.View>

                    {/* Nearby Theaters Section */}
                    <Animated.View entering={FadeInDown.delay(400).springify()}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Nearby Theaters</Text>
                            <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
                        </View>
                        <View style={{ paddingHorizontal: 20 }}>
                            {theaters.map((theater) => (
                                <TheaterCard key={theater._id || theater.id} theater={theater} onPress={() => navigation.navigate('TheaterDetail', { theater })} />
                            ))}
                        </View>
                    </Animated.View>
                </ScrollView>
            </SafeAreaView>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 40, // Top Safe Area
        marginBottom: 20,
    },
    greeting: {
        color: COLORS.grey,
        fontSize: 14,
        marginBottom: 4,
    },
    locationBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    locationText: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: 'bold',
    },
    profileIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBar: {
        height: 50,
        marginHorizontal: 20,
        borderRadius: 16,
        marginBottom: 30,
        justifyContent: 'center',
        paddingHorizontal: 16,
    },
    searchText: {
        color: COLORS.grey,
        fontSize: 16,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
        marginTop: 10,
    },
    sectionTitle: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: 'bold',
    },
    seeAll: {
        color: COLORS.primary,
        fontSize: 14,
    },
});
