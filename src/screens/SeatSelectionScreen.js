import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Dimensions } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { GlassView } from '../components/GlassView';
import { COLORS } from '../constants/theme';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

const { width } = Dimensions.get('window');
const ROWS = 8;
const COLS = 8;
const SEAT_PRICE = 250;

// Generate Mock Booked Seats
const BOOKED_SEATS = ['A3', 'A4', 'C5', 'C6', 'D1', 'D2'];

export default function SeatSelectionScreen({ route }) {
    const { movie, theater, date, time } = route.params;
    const navigation = useNavigation();
    const [selectedSeats, setSelectedSeats] = useState([]);

    const toggleSeat = (seatId) => {
        if (BOOKED_SEATS.includes(seatId)) return;

        if (selectedSeats.includes(seatId)) {
            setSelectedSeats(prev => prev.filter(id => id !== seatId));
        } else {
            if (selectedSeats.length >= 10) {
                Alert.alert('Limit Reached', 'You can only select up to 10 seats.');
                return;
            }
            setSelectedSeats(prev => [...prev, seatId]);
        }
    };

    const handleBook = () => {
        if (selectedSeats.length === 0) {
            Alert.alert('Select Seats', 'Please select at least one seat.');
            return;
        }
        // Proceed to Payment
        navigation.navigate('Payment', {
            movie, theater, date, time, selectedSeats,
            totalAmount: selectedSeats.length * SEAT_PRICE
        });
    };

    // Render Grid
    const renderSeats = () => {
        let rows = [];
        for (let r = 0; r < ROWS; r++) {
            let rowLabel = String.fromCharCode(65 + r); // A, B, C...
            let seats = [];
            for (let c = 1; c <= COLS; c++) {
                let seatId = `${rowLabel}${c}`;
                let status = 'available';
                if (BOOKED_SEATS.includes(seatId)) status = 'booked';
                if (selectedSeats.includes(seatId)) status = 'selected';

                seats.push(
                    <TouchableOpacity
                        key={seatId}
                        onPress={() => toggleSeat(seatId)}
                        disabled={status === 'booked'}
                        style={[
                            styles.seat,
                            status === 'booked' && styles.seatBooked,
                            status === 'selected' && styles.seatSelected
                        ]}
                    >
                        <Text style={styles.seatText}>{c}</Text>
                    </TouchableOpacity>
                );
            }
            rows.push(
                <View key={r} style={styles.rowContainer}>
                    <Text style={styles.rowLabel}>{rowLabel}</Text>
                    <View style={styles.seatsRow}>{seats}</View>
                </View>
            );
        }
        return rows;
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10 }}>
                    <Text style={{ color: 'white', fontSize: 24 }}>←</Text>
                </TouchableOpacity>
                <View>
                    <Text style={styles.movieTitle}>{movie.title}</Text>
                    <Text style={styles.subTitle}>{theater.name} | {date}, {time}</Text>
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Screen Visual */}
                <View style={styles.screenContainer}>
                    <View style={styles.screenCurve} />
                    <LinearGradient
                        colors={[COLORS.primary, 'transparent']}
                        style={styles.screenGlow}
                    />
                    <Text style={styles.screenText}>SCREEN THIS WAY</Text>
                </View>

                {/* Seat Grid */}
                <View style={styles.gridContainer}>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                        <View>
                            {renderSeats()}
                        </View>
                    </ScrollView>
                </View>

                {/* Legend */}
                <View style={styles.legend}>
                    <View style={styles.legendItem}>
                        <View style={[styles.seat, { width: 20, height: 20 }]} />
                        <Text style={styles.legendText}>Available</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.seat, styles.seatSelected, { width: 20, height: 20 }]} />
                        <Text style={styles.legendText}>Selected</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.seat, styles.seatBooked, { width: 20, height: 20 }]} />
                        <Text style={styles.legendText}>Booked</Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Bar */}
            <GlassView style={styles.footer} intensity={80}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20 }}>
                    <View>
                        <Text style={{ color: COLORS.grey }}>Total Price</Text>
                        <Text style={{ color: COLORS.white, fontSize: 24, fontWeight: 'bold' }}>
                            ₹ {selectedSeats.length * SEAT_PRICE}
                        </Text>
                        <Text style={{ color: COLORS.white, fontSize: 12 }}>
                            {selectedSeats.length} Seats
                        </Text>
                    </View>
                    <TouchableOpacity style={styles.payButton} onPress={handleBook}>
                        <Text style={styles.payButtonText}>Proceed to Pay</Text>
                    </TouchableOpacity>
                </View>
            </GlassView>
        </ScreenWrapper>
    );
}

import { LinearGradient } from 'expo-linear-gradient';

const styles = StyleSheet.create({
    header: {
        padding: 20,
        paddingTop: 50,
        flexDirection: 'row',
        alignItems: 'center',
    },
    movieTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    subTitle: {
        color: COLORS.grey,
        fontSize: 12,
        marginLeft: 10,
    },
    screenContainer: {
        alignItems: 'center',
        marginVertical: 30,
    },
    screenCurve: {
        width: width * 0.8,
        height: 10,
        borderRadius: 10,
        backgroundColor: COLORS.primary,
        marginBottom: 5,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.8,
        shadowRadius: 20,
        elevation: 20,
    },
    screenGlow: {
        width: width * 0.6,
        height: 30,
        opacity: 0.3,
    },
    screenText: {
        color: COLORS.grey,
        fontSize: 10,
        marginTop: 10,
    },
    gridContainer: {
        alignItems: 'center',
        marginBottom: 20,
        paddingHorizontal: 20,
    },
    rowContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    rowLabel: {
        color: COLORS.grey,
        width: 20,
        marginRight: 10,
        fontWeight: 'bold',
    },
    seatsRow: {
        flexDirection: 'row',
        gap: 10,
    },
    seat: {
        width: 35,
        height: 35,
        borderRadius: 8,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    seatSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 10,
    },
    seatBooked: {
        backgroundColor: '#333',
        borderColor: '#333',
    },
    seatText: {
        color: COLORS.white,
        fontSize: 10,
    },
    legend: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 20,
        marginBottom: 120, // For Footer
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    legendText: {
        color: COLORS.grey,
        fontSize: 12,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    payButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 20,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    payButtonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 16,
    },
});
