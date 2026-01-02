<div align="center">

# 🎬 ShowTime
### *A Production-Grade Movie Booking System Built with React Native* 

<img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native" />
<img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo" />
<img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
<img src="https://img.shields.io/badge/Made%20with-❤️-red?style=for-the-badge" alt="Made with Love" />

*A comprehensive exploration of React Native architecture and mobile development patterns* 🚀

[Architecture](#-architecture) • [Features](#-core-features) • [Setup](#️-quick-start) • [Technical Deep Dive](#-technical-deep-dive)

</div>

---

## 🌟 Project Overview

ShowTime is a full-stack mobile application demonstrating modern React Native development practices and cross-platform mobile architecture. Built as a learning project to master mobile development fundamentals, it implements a complete booking workflow with authentication, state management, navigation, and native integrations.

The project explores key architectural patterns including component composition, performance optimization through memoization and lazy loading, gesture handling with `react-native-reanimated`, and native module integration for features like QR code generation.

---

## 🏗️ Architecture

### Component Structure
```
app/
├── components/       # Reusable UI components
├── screens/          # Screen-level components
├── navigation/       # Navigation configuration
├── services/         # Business logic & API calls
├── hooks/            # Custom React hooks
├── utils/            # Helper functions
└── types/            # TypeScript definitions
```

### State Management
- **Local State**: React Hooks (useState, useReducer)
- **Context API**: Authentication state, theme management
- **Async Storage**: Persistent user sessions and booking history
- **Component Memoization**: useMemo, useCallback for performance optimization

### Navigation Architecture
- Stack Navigator for auth flow
- Tab Navigator for main app sections
- Nested navigation for complex user flows
- Deep linking support for direct screen access

---

## ⚡ Core Features

### 🔐 Authentication System
- Multi-step authentication flow (Login → OTP → Session)
- JWT token management with automatic refresh
- Secure credential storage using Expo SecureStore
- Session persistence across app restarts
- Form validation with custom hooks

### 🎥 Movie Discovery & Booking
- Paginated movie listings with lazy loading
- Real-time seat availability management
- Dynamic pricing calculation engine
- Booking state management with conflict resolution
- Theater-specific showtime filtering

### 🪑 Seat Selection Algorithm
- 2D grid state management for seat availability
- Constraint-based selection (max seats, booking limits)
- Real-time price aggregation
- Optimistic UI updates with rollback capability
- Touch gesture handling for intuitive selection

### 🎟️ Digital Ticket Generation
- QR code encoding with booking metadata
- SVG-based ticket rendering
- Booking confirmation workflow
- Mock payment gateway integration
- Transaction state machine implementation

### 🎨 Animation & Gestures
- Declarative animations with `react-native-reanimated`
- Shared element transitions between screens
- Pan gesture responders for carousel interactions
- Spring physics for natural motion
- 60 FPS performance optimization

---

## 📸 Screenshots

### Authentication Flow
<div align="center">
  <img src="https://i.ibb.co/23KFSt3P/Screenshot-20260102-185459-Show-Time.png" alt="Login Page" width="250"/>
  <img src="https://i.ibb.co/WvYBSmzM/Screenshot-20260102-185515-Show-Time.png" alt="OTP Verification" width="250"/>
  <img src="https://i.ibb.co/b5B5bKhz/Screenshot-20260102-185648-Show-Time.png" alt="Profile Page" width="250"/>
</div>

### Booking Workflow
<div align="center">
  <img src="https://i.ibb.co/pvdrJ1Zc/Screenshot-20260102-191040-Show-Time.png" alt="Dashboard" width="250"/>
  <img src="https://i.ibb.co/PZWsTgN7/Screenshot-20260102-185552-Show-Time.png" alt="Movie Selection" width="250"/>
  <img src="https://i.ibb.co/XrDxqqjH/Screenshot-20260102-185600-Show-Time.png" alt="Theatre Selection" width="250"/>
  
</div>

### Seat Selection & Payment
<div align="center">
  <img src="https://i.ibb.co/ynb6ZRmC/Screenshot-20260102-185620-Show-Time.png" alt="Seat Selection" width="250"/>
  <img src="https://i.ibb.co/5hRHfHmp/Screenshot-20260102-185630-Show-Time.png" alt="Payment Success" width="250"/>
  <img src="https://i.ibb.co/Jwsgxjcf/Screenshot-20260102-185637-Show-Time.png" alt="Digital Ticket" width="250"/>
</div>

---

## 🛠️ Tech Stack & Dependencies

| Category | Technology | Purpose |
|----------|-----------|---------|
| **Framework** | React Native 0.74+ | Cross-platform mobile development |
| **Runtime** | Expo SDK 51 | Development tooling and native APIs |
| **Language** | TypeScript 5.0+ | Type safety and developer experience |
| **Animations** | Reanimated 3.x | Performant 60 FPS animations on native thread |
| **Navigation** | React Navigation 6.x | Stack, tab, and drawer navigation |
| **Storage** | AsyncStorage + SecureStore | Data persistence and secure credential storage |
| **Networking** | Axios | HTTP client with interceptors |
| **State** | Context API + Hooks | Lightweight state management |
| **QR Generation** | react-native-qrcode-svg | SVG-based QR code rendering |
| **UI Enhancement** | Expo Blur | Native blur effects (iOS/Android) |

### Performance Considerations
- **Bundle size**: Optimized with Metro bundler tree-shaking
- **Image optimization**: WebP format with lazy loading
- **Memory management**: Component unmounting cleanup
- **Network caching**: Request deduplication and caching strategy

---

## ⚡️ Quick Start

### Prerequisites
```bash
Node.js >= 16.x
npm >= 8.x or yarn >= 1.22
Expo CLI (installed globally)
iOS Simulator (macOS) or Android Studio (Windows/Linux/macOS)
```

### Installation

```bash
# Clone the repository
git clone https://github.com/Dharaneesh20/ShowTime.git
cd ShowTime

# Install dependencies
npm install

# Start development server
npx expo start --clear

# Run on specific platform
npx expo start --ios      # iOS Simulator
npx expo start --android  # Android Emulator
npx expo start --web      # Web browser
```

### Development Workflow
```bash
# Type checking
npm run typecheck

# Linting
npm run lint

# Run tests
npm test

# Build for production
expo build:android
expo build:ios
```

---

## 🎯 Technical Deep Dive

### Key Learnings & Implementation Details

#### **Cross-Platform Development**
- Navigating platform-specific APIs (iOS vs Android)
- Conditional rendering based on `Platform.OS`
- Managing platform-specific styling (shadow vs elevation)
- Handling different screen densities and safe areas

#### **Performance Optimization**
- Implemented `FlatList` virtualization for large movie datasets
- Used `React.memo` and `useMemo` to prevent unnecessary re-renders
- Optimized animation performance by running on native thread
- Lazy loading of images with placeholder strategy
- Reduced bundle size through code splitting

#### **State Management Patterns**
- Context + Reducer pattern for complex authentication flow
- Custom hooks for reusable stateful logic
- Optimistic UI updates with error rollback
- Async state handling with proper loading/error states
- State persistence with AsyncStorage

#### **Navigation Challenges**
- Deep linking configuration for external navigation
- Stack navigation with nested navigators
- Screen transition animations and custom headers
- Navigation state persistence across app restarts
- Passing parameters between screens efficiently

#### **Animation Architecture**
- Declarative animations using `useAnimatedStyle`
- Shared values for coordinated multi-component animations
- Spring physics configuration for natural motion
- Gesture-driven animations with `useAnimatedGestureHandler`
- Worklet functions for native thread execution

#### **Data Flow & Architecture**
- Unidirectional data flow pattern
- Service layer abstraction for API calls
- Error boundary implementation for graceful failures
- Type-safe API responses with TypeScript
- Mock data implementation for development

### Technical Challenges Overcome

#### **Memory Management**
- Proper cleanup in `useEffect` hooks
- Removing event listeners on component unmount
- Managing animation memory leaks
- Large list optimization with `windowSize` tuning

#### **Cross-Platform Rendering**
- Shadow rendering differences (iOS shadowOffset vs Android elevation)
- Font loading and custom font integration
- StatusBar styling per screen
- Safe area handling for notched devices

#### **Async Operations**
- Race condition handling in concurrent requests
- Request cancellation with AbortController
- Retry logic for failed network requests
- Token refresh flow implementation

#### **Type Safety**
- Complex TypeScript generics for reusable components
- Discriminated unions for state machines
- Type guards for runtime type checking
- Strict null checks and proper error typing

---

## 🗺️ Roadmap & Future Enhancements

### Backend Integration
- [ ] 🔥 **Firebase/Supabase Integration** - Real-time database and authentication
- [ ] 🔐 **OAuth 2.0** - Social login integration (Google, Apple, Facebook)
- [ ] 🌐 **REST API Development** - Custom Node.js/Express backend
- [ ] 📡 **WebSocket Integration** - Real-time seat availability updates
- [ ] 🗄️ **Database Design** - PostgreSQL schema for bookings and users

### Advanced Features
- [ ] 🔔 **Push Notifications** - FCM/APNs integration for booking reminders
- [ ] 🎟️ **Apple Wallet/Google Pay** - Native wallet integration
- [ ] 🎬 **Video Playback** - In-app trailer streaming with react-native-video
- [ ] 📍 **Geolocation** - Nearby theaters with Expo Location API
- [ ] 🔍 **Search & Filters** - Advanced search with fuzzy matching
- [ ] ⭐ **Rating System** - User reviews and ratings implementation

### Technical Improvements
- [ ] 🧪 **Testing Suite** - Jest + React Native Testing Library
- [ ] 📊 **Analytics** - Firebase Analytics / Amplitude integration
- [ ] 🚀 **CI/CD Pipeline** - GitHub Actions for automated builds
- [ ] 📱 **Native Modules** - Custom native code for specific features
- [ ] 🌓 **Theme System** - Dynamic theme switching with Context
- [ ] 🌍 **i18n** - Internationalization with react-i18next
- [ ] ♿ **Accessibility** - Screen reader support and WCAG compliance

---

## 👥 Dream Team

Built with passion, bugs, and determination by:

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/Dharaneesh20">
        <img src="https://github.com/Dharaneesh20.png" width="100px;" alt="Dharaneesh20"/>
        <br />
        <sub><b>Dharaneesh</b></sub>
      </a>
      <br />
      <sub>Creator & Lead Dev</sub>
    </td>
    <td align="center">
      <a href="https://github.com/Gopika-sys">
        <img src="https://github.com/Gopika-sys.png" width="100px;" alt="Gopika-sys"/>
        <br />
        <sub><b>Gopika</b></sub>
      </a>
      <br />
      <sub>Collaborator</sub>
    </td>
  </tr>
</table>

---

## 🤝 Contributing

Found a bug? Have a cool idea? Want to make the glass even glossier?

1. Fork it
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

We're learners too, so don't be shy! 💪

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgments

- **React Native Community** - Open-source ecosystem and documentation
- **Expo Team** - Developer tooling and native API abstractions
- **William Candillon** - React Native animation tutorials
- **Stack Overflow** - Technical problem solving
- **GitHub Discussions** - Community support and issue resolution

---

## 📬 Connect & Contribute

- **⭐ Star** this repository if you find it technically interesting
- **🐛 Issues** - Report bugs or suggest technical improvements
- **💡 Discussions** - Share implementation ideas or ask questions
- **🔀 Pull Requests** - Contribute code improvements or new features

---

<div align="center">

### 🎬 *"Built for learning, engineered for understanding"*

**ShowTime** - *A deep dive into React Native development*

![Built](https://img.shields.io/badge/Built%20with-React%20Native-61DAFB?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active%20Development-success?style=flat-square)
![Learning](https://img.shields.io/badge/Purpose-Educational-blue?style=flat-square)

[⬆ Back to Top](#-showtime)

</div>
