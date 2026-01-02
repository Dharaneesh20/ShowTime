import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, RefreshControl } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { useStore } from '../store';
import { fetchMyBookings } from '../api';
import { useNavigation } from '@react-navigation/native';
import QRCode from 'react-native-qrcode-svg';
import { ShowTimeLogo } from '../components/ShowTimeLogo';

export default function ProfileScreen() {
    const { user, logout } = useStore();
    const [bookings, setBookings] = useState([]);
    const [refreshing, setRefreshing] = useState(false);
    const navigation = useNavigation();

    const loadBookings = async () => {
        if (user?.email) {
            setRefreshing(true);
            const data = await fetchMyBookings(user.email);
            setBookings(data);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadBookings();
    }, [user]);

    const handleLogout = () => {
        logout();
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    const renderBooking = ({ item }) => (
        <GlassView style={styles.ticketCard} intensity={20}>
            <View style={{ flexDirection: 'row' }}>
                <Image source={{ uri: item.movieId?.poster }} style={styles.poster} />
                <View style={{ flex: 1, marginLeft: 15, justifyContent: 'center' }}>
                    <Text style={styles.movieTitle}>{item.movieId?.title || 'Unknown Movie'}</Text>
                    <Text style={styles.theaterName}>{item.theaterId?.name || 'Unknown Theater'}</Text>
                    <Text style={styles.details}>{new Date(item.date).toLocaleDateString()} | {item.seats.join(', ')}</Text>
                    <Text style={[styles.status, { color: item.status === 'Confirmed' ? COLORS.success : COLORS.error }]}>{item.status}</Text>
                </View>
                <View style={{ justifyContent: 'center', paddingRight: 10 }}>
                    <QRCode value={item._id} size={50} backgroundColor="transparent" color="white" />
                </View>
            </View>
        </GlassView>
    );

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <View style={{ marginBottom: 20 }}>
                    <ShowTimeLogo fontSize={32} />
                </View>
                <View style={styles.profileImage}>
                    <Text style={{ fontSize: 40 }}>👤</Text>
                </View>
                <Text style={styles.userName}>{user?.name || 'Guest User'}</Text>
                <Text style={styles.userEmail}>{user?.email}</Text>

                <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>My Bookings</Text>
            </View>

            <FlatList
                data={bookings}
                keyExtractor={(item) => item._id}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadBookings} tintColor={COLORS.white} />}
                ListEmptyComponent={<Text style={{ color: COLORS.grey, textAlign: 'center', marginTop: 50 }}>No bookings found.</Text>}
                renderItem={renderBooking}
            />
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    header: {
        alignItems: 'center',
        paddingVertical: 30,
        marginBottom: 20,
    },
    profileImage: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 2,
        borderColor: COLORS.primary
    },
    userName: {
        color: COLORS.white,
        fontSize: 24,
        fontWeight: 'bold',
    },
    userEmail: {
        color: COLORS.grey,
        fontSize: 14,
        marginBottom: 20,
    },
    logoutBtn: {
        backgroundColor: 'rgba(255,50,50,0.2)',
        paddingHorizontal: 20,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'red',
    },
    logoutText: {
        color: '#ff6b6b',
        fontWeight: 'bold',
    },
    sectionHeader: {
        paddingHorizontal: 20,
        marginBottom: 15,
    },
    sectionTitle: {
        color: COLORS.white,
        fontSize: 20,
        fontWeight: 'bold',
    },
    ticketCard: {
        marginBottom: 15,
        borderRadius: 15,
        padding: 10,
        overflow: 'hidden',
    },
    poster: {
        width: 60,
        height: 90,
        borderRadius: 10,
        backgroundColor: 'gray',
    },
    movieTitle: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    theaterName: {
        color: COLORS.grey,
        fontSize: 12,
        marginBottom: 4,
    },
    details: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    status: {
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
});
