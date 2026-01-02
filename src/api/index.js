import { API_BASE_URL } from './config';

export const fetchMovies = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/movies`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch Movies Error:', error);
        return [];
    }
};

export const fetchTheaters = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/theaters`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch Theaters Error:', error);
        return [];
    }
};

export const createBooking = async (bookingData) => {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(bookingData),
        });
        return await response.json();
    } catch (error) {
        console.error('Create Booking Error:', error);
        return null;
    }
};

export const fetchMyBookings = async (email) => {
    try {
        const response = await fetch(`${API_BASE_URL}/bookings?userEmail=${email}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch My Bookings Error:', error);
        return [];
    }
};
