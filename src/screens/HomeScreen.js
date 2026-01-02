import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, FlatList, TouchableOpacity, SafeAreaView, Dimensions, TextInput } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { MovieCard } from '../components/MovieCard';
import { TheaterCard } from '../components/TheaterCard';
import { COLORS } from '../constants/theme';
// import { MOVIES, THEATERS } from '../constants/data'; // Deprecated
import { useStore } from '../store';
import { useNavigation } from '@react-navigation/native';
import { ShowTimeLogo } from '../components/ShowTimeLogo';
import Animated, { FadeInDown } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const navigation = useNavigation();
    const { location, setLocation, user, movies, theaters, loadMovies, loadTheaters } = useStore();
    const [searchQuery, setSearchQuery] = useState('');
    const [locations, setLocations] = useState(['Bangalore']);
    const [showLocationModal, setShowLocationModal] = useState(false);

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

    // Extract unique locations from theaters
    useEffect(() => {
        if (theaters.length > 0) {
            const uniqueLocations = [...new Set(theaters.map(t => t.location).filter(Boolean))];
            if (uniqueLocations.length > 0) setLocations(uniqueLocations);
        }
    }, [theaters]);

    const handleMoviePress = (movie) => {
        navigation.navigate('MovieDetail', { movie });
    };

    // Filter Logic
    const filteredMovies = movies.filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()));

    // Updated Theater Filter Logic: Check Query AND Location
    const filteredTheaters = theaters.filter(t => {
        const matchesQuery = t.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesLocation = location === 'Bangalore' || t.location === location; // Default 'Bangalore' acts as "All" or similar if logic requires, but currently location state defaults to 'Bangalore'.
        // Wait, if location is 'Bangalore' (default), we might want to show theaters IN Bangalore. 
        // If we want a "All Locations" option, we should add it.
        // For now, strict filtering based on selected location:
        return matchesQuery && (location === t.location);
    });

    const renderHeader = () => (
        <View style={styles.header}>
            <View>
                <View style={{ marginBottom: 10 }}>
                    <ShowTimeLogo fontSize={28} />
                </View>
                <Text style={styles.greeting}>Hello, {user?.email?.split('@')[0] || 'Guest'} 👋</Text>
                <TouchableOpacity style={styles.locationBtn} onPress={() => setShowLocationModal(!showLocationModal)}>
                    <Text style={styles.locationText}>📍 {location} ▼</Text>
                </TouchableOpacity>
                {/* Simple Location Dropdown */}
                {showLocationModal && (
                    <View style={styles.locationDropdown}>
                        {locations.map((loc, index) => (
                            <TouchableOpacity key={index} onPress={() => { setLocation(loc); setShowLocationModal(false); }} style={{ padding: 10 }}>
                                <Text style={{ color: COLORS.white }}>{loc}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}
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
                        <TextInput
                            placeholder="🔍 Search movies, theaters..."
                            placeholderTextColor={COLORS.grey}
                            style={styles.searchText}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                        />
                    </GlassView>

                    {/* Now Showing Section */}
                    <Animated.View entering={FadeInDown.delay(200).springify()}>
                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>Now Showing</Text>
                            <TouchableOpacity><Text style={styles.seeAll}>See All</Text></TouchableOpacity>
                        </View>
                        <FlatList
                            data={filteredMovies}
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={{ paddingHorizontal: 20 }}
                            keyExtractor={(item) => item._id || item.id}
                            ListEmptyComponent={<Text style={{ color: COLORS.grey, marginLeft: 20 }}>No movies match your search.</Text>}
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
                            {filteredTheaters.length === 0 && <Text style={{ color: COLORS.grey }}>No theaters match your search.</Text>}
                            {filteredTheaters.map((theater) => (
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
        zIndex: 100, // For Dropdown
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
    locationDropdown: {
        position: 'absolute',
        top: 50,
        left: 0,
        backgroundColor: COLORS.card,
        borderRadius: 10,
        padding: 5,
        zIndex: 1000,
        minWidth: 150,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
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
        color: COLORS.white,
        fontSize: 16,
        flex: 1,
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
