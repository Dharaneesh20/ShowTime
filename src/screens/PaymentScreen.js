import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity, Image } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';
import Animated, { ZoomIn, FadeIn } from 'react-native-reanimated';
import { createBooking } from '../api';
import { useStore } from '../store';
import QRCode from 'react-native-qrcode-svg';

export default function PaymentScreen({ route }) {
    const { movie, theater, date, time, selectedSeats, totalAmount } = route.params;
    const navigation = useNavigation();
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);
    const [bookingId, setBookingId] = useState(null); // Valid MongoDB ID

    const { user } = useStore();

    useEffect(() => {
        const processBooking = async () => {
            // Mock Payment Gateway Delay
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Create Booking in Backend
            const bookingData = {
                userEmail: user?.email || 'guest@example.com',
                movieId: movie._id || movie.id,
                theaterId: theater._id || theater.id,
                seats: selectedSeats,
                totalAmount: totalAmount,
                status: 'Confirmed'
            };

            const result = await createBooking(bookingData);

            if (result && result._id) {
                setBookingId(result._id); // Save the real ID
                setLoading(false);
                setSuccess(true);
                Alert.alert('Payment Successful', 'Your booking is confirmed!');
            } else {
                setLoading(false);
                Alert.alert('Booking Failed', 'Could not connect to server.');
                navigation.goBack();
            }
        };

        processBooking();
    }, []);

    if (loading) {
        return (
            <ScreenWrapper>
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                    <Text style={styles.text}>Processing Secure Payment...</Text>
                    <Text style={styles.subText}>Please do not close the app.</Text>
                </View>
            </ScreenWrapper>
        );
    }

    return (
        <ScreenWrapper>
            <View style={styles.container}>
                <Animated.View entering={ZoomIn.springify()} style={styles.ticketContainer}>
                    <GlassView style={styles.ticket} intensity={90} tint="dark">
                        {/* Ticket Visuals */}
                        <Image source={{ uri: movie.poster }} style={styles.poster} />

                        <View style={styles.content}>
                            <Text style={styles.movieTitle}>{movie.title}</Text>
                            <Text style={styles.info}>{theater.name}</Text>
                            <Text style={styles.info}>{date} | {time}</Text>

                            <View style={styles.divider} />

                            <View style={styles.row}>
                                <View>
                                    <Text style={styles.label}>Seats</Text>
                                    <Text style={styles.value}>{selectedSeats.join(', ')}</Text>
                                </View>
                                <View>
                                    <Text style={styles.label}>Price</Text>
                                    <Text style={styles.value}>₹ {totalAmount}</Text>
                                </View>
                            </View>

                            <View style={styles.divider} />

                            <View style={{ alignItems: 'center', marginTop: 10 }}>
                                {/* QR Code mapped to Booking ID */}
                                <View style={styles.qrCode}>
                                    {bookingId && (
                                        <QRCode
                                            value={bookingId}
                                            size={90}
                                            backgroundColor="white"
                                            color="black"
                                        />
                                    )}
                                </View>
                                <Text style={{ color: COLORS.grey, fontSize: 10, marginTop: 5 }}>SCAN AT ENTRANCE</Text>
                                <Text style={{ color: COLORS.grey, fontSize: 8 }}>ID: {bookingId}</Text>
                            </View>
                        </View>
                    </GlassView>

                    <TouchableOpacity
                        style={styles.homeBtn}
                        onPress={() => navigation.reset({ index: 0, routes: [{ name: 'Home' }] })}
                    >
                        <Text style={styles.btnText}>Back to Home</Text>
                    </TouchableOpacity>
                </Animated.View>
            </View>
        </ScreenWrapper>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: COLORS.white,
        marginTop: 20,
        fontSize: 18,
        fontWeight: 'bold',
    },
    subText: {
        color: COLORS.grey,
        marginTop: 10,
    },
    ticketContainer: {
        alignItems: 'center',
    },
    ticket: {
        width: '100%',
        borderRadius: 24,
        overflow: 'hidden',
    },
    poster: {
        height: 150,
        width: '100%',
    },
    content: {
        padding: 24,
    },
    movieTitle: {
        color: COLORS.white,
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    info: {
        color: COLORS.grey,
        fontSize: 14,
        marginBottom: 4,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
        marginVertical: 20,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    label: {
        color: COLORS.grey,
        fontSize: 12,
    },
    value: {
        color: COLORS.primary,
        fontSize: 18,
        fontWeight: 'bold',
    },
    qrCode: {
        width: 100,
        height: 100,
        backgroundColor: 'white',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    homeBtn: {
        marginTop: 40,
        backgroundColor: 'rgba(255,255,255,0.1)',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 30,
    },
    btnText: {
        color: COLORS.white,
        fontWeight: 'bold',
    },
});
