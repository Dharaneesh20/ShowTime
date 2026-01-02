import { create } from 'zustand';

export const useStore = create((set) => ({
    // User State
    user: null,
    isAuthenticated: false,
    login: (email) => set({ user: { email }, isAuthenticated: true }),
    logout: () => set({ user: null, isAuthenticated: false }),

    // Location State
    location: 'Bangalore',
    setLocation: (loc) => set({ location: loc }),

    // Data State
    movies: [],
    theaters: [],
    loadMovies: async () => {
        const { fetchMovies } = require('../api');
        const data = await fetchMovies();
        set({ movies: data });
    },
    loadTheaters: async () => {
        const { fetchTheaters } = require('../api');
        const data = await fetchTheaters();
        set({ theaters: data });
    },

    // Booking State
    selectedMovie: null,
    selectedTheater: null,
    selectedSeats: [],
    selectMovie: (movie) => set({ selectedMovie: movie, selectedTheater: null, selectedSeats: [] }),
    selectTheater: (theater) => set({ selectedTheater: theater, selectedSeats: [] }),
    toggleSeat: (seatId) => set((state) => {
        const isSelected = state.selectedSeats.includes(seatId);
        if (isSelected) {
            return { selectedSeats: state.selectedSeats.filter(id => id !== seatId) };
        } else {
            if (state.selectedSeats.length >= 10) return state; // Limit 10
            return { selectedSeats: [...state.selectedSeats, seatId] };
        }
    }),
    resetBooking: () => set({ selectedMovie: null, selectedTheater: null, selectedSeats: [] }),
}));
