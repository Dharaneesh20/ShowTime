import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { TheaterCard } from '../components/TheaterCard';
import { COLORS } from '../constants/theme';
// import { THEATERS } from '../constants/data'; // Deprecated
import { useStore } from '../store';
import { useNavigation } from '@react-navigation/native';
import Animated, { FadeInUp } from 'react-native-reanimated';
import { ShowTimeLogo } from '../components/ShowTimeLogo';

const DATES = ['Today', 'Tomorrow', 'Fri, 5 Jan', 'Sat, 6 Jan'];
const DEFAULT_TIMINGS = ['10:00 AM', '1:30 PM', '4:45 PM', '7:00 PM', '10:30 PM'];

export default function TheaterSelectionScreen({ route }) {
    const { movie } = route.params;
    const navigation = useNavigation();
    const { theaters } = useStore();
    const [selectedDate, setSelectedDate] = useState(0);

    const handleTheaterPress = (theater) => {
        navigation.navigate('SeatSelection', { movie, theater, date: DATES[selectedDate], time: '7:00 PM' });
    };

    return (
        <ScreenWrapper>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={{ padding: 10 }}>
                    <Text style={{ color: 'white', fontSize: 24 }}>←</Text>
                </TouchableOpacity>
                <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 20 }}>
                    <View>
                        <Text style={styles.movieTitle}>{movie.title}</Text>
                        <Text style={styles.subTitle}>Select Theater</Text>
                    </View>
                    <ShowTimeLogo fontSize={20} />
                </View>
            </View>

            {/* Date Selector */}
            <View style={{ marginBottom: 20 }}>
                <FlatList
                    data={DATES}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingHorizontal: 20 }}
                    keyExtractor={(item) => item}
                    renderItem={({ item, index }) => {
                        const isSelected = selectedDate === index;
                        return (
                            <TouchableOpacity
                                onPress={() => setSelectedDate(index)}
                                style={[styles.dateItem, isSelected && styles.selectedDate]}
                            >
                                <Text style={[styles.dateText, isSelected && { color: COLORS.white }]}>{item}</Text>
                            </TouchableOpacity>
                        );
                    }}
                />
            </View>

            <FlatList
                data={theaters}
                keyExtractor={(item) => item._id || item.id}
                contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 40 }}
                renderItem={({ item, index }) => (
                    <Animated.View entering={FadeInUp.delay(index * 100).duration(400)}>
                        <TheaterCard theater={item} onPress={() => handleTheaterPress(item)} />

                        <View style={styles.timings}>
                            {(item.showtimes && item.showtimes.length > 0 ? item.showtimes : DEFAULT_TIMINGS).map((time, i) => (
                                <TouchableOpacity key={i} onPress={() => navigation.navigate('SeatSelection', { movie, theater: item, date: DATES[selectedDate], time })} style={styles.timeTag}>
                                    <Text style={styles.timeText}>{time}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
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
    movieTitle: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
        marginLeft: 10,
    },
    subTitle: {
        color: COLORS.grey,
        fontSize: 14,
        marginLeft: 10,
    },
    dateItem: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        backgroundColor: 'rgba(255,255,255,0.1)',
        borderRadius: 20,
        marginRight: 10,
    },
    selectedDate: {
        backgroundColor: COLORS.primary,
    },
    dateText: {
        color: COLORS.grey,
        fontWeight: 'bold',
    },
    timings: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginBottom: 20,
        marginLeft: 10,
        gap: 10,
    },
    timeTag: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.success,
    },
    timeText: {
        color: COLORS.success,
        fontSize: 12,
        fontWeight: 'bold',
    },
});
