# 📱 Mini Job Portal App

A beautiful and feature-rich mobile job portal application built with React Native, Expo, and Expo Router. This app allows users to browse jobs, save favorites, and manage their job search efficiently.

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

---

## ✨ Features

### 🔐 Authentication
- **Email & Password Sign Up** - Create new account with validation
- **Login System** - Secure login with AsyncStorage
- **Demo Credentials** - Quick access with pre-filled demo account
- **Session Management** - Automatic token-based authentication

### 🏠 Home Screen
- **Job Listings** - Browse all available job positions
- **Search Functionality** - Search by job title or company name
- **Category Filter** - Filter jobs by category (beauty, fragrances, furniture, groceries)
- **Pull to Refresh** - Refresh job listings with a swipe
- **Save/Unsave Jobs** - Quick save directly from the home screen with heart icon
- **Smooth Animations** - Beautiful fade-in and slide animations

### 💼 Job Details
- **Comprehensive Information** - View full job description, company details, location, and salary
- **Rating & Reviews** - Check job ratings and available positions
- **Save Job** - Save jobs to your favorites list
- **Already Saved Detection** - Smart detection of previously saved jobs

### ❤️ Saved Jobs
- **Favorites List** - View all your saved jobs in one place
- **Remove Jobs** - Delete jobs from saved list with confirmation
- **Pull to Refresh** - Update saved jobs list
- **Empty State** - Beautiful UI when no jobs are saved
- **Quick Navigation** - Jump to job details or browse more jobs

### 👤 Profile Screen
- **User Information** - Display name and email
- **Statistics Dashboard** - View total saved jobs and applications
- **Account Settings** - Edit profile, notifications, change password, help & support
- **About Section** - App info, privacy policy, terms & conditions
- **Logout** - Secure logout with confirmation dialog

---

## 🏗️ Project Structure

```
job-portal-app/
├── app/
│   ├── _layout.tsx                 # Root layout
│   ├── index.tsx                   # Entry point with auth check
│   ├── (tabs)/
│   │   ├── _layout.tsx             # Tab navigation layout
│   │   ├── home.tsx                # Home/Job list screen
│   │   ├── saved.tsx               # Saved jobs screen
│   │   └── profile.tsx             # Profile screen
│   ├── auth/
│   │   ├── login.tsx               # Login screen
│   │   └── signup.tsx              # Sign up screen
│   └── job/
│       └── [id].tsx                # Job detail screen (dynamic route)
├── components/
│   └── JobCard.tsx                 # Reusable job card component
├── utils/
│   └── db.ts                       # Database utilities (AsyncStorage)
├── package.json
├── tailwind.config.js
├── babel.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16 or higher)
- **npm** or **yarn**
- **Expo CLI** (optional but recommended)
- **iOS Simulator** (for Mac) or **Android Studio** (for Android)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mini-job-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install required packages**
   ```bash
   npx expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants expo-status-bar
   
   npm install axios @react-native-async-storage/async-storage nativewind
   npm install --save-dev tailwindcss@3.3.2
   
   npx expo install @expo/vector-icons
   ```

### Configuration

1. **Create `tailwind.config.js`**
   ```javascript
   module.exports = {
     content: [
       "./app/**/*.{js,jsx,ts,tsx}",
       "./components/**/*.{js,jsx,ts,tsx}"
     ],
     theme: {
       extend: {},
     },
     plugins: [],
   }
   ```

2. **Update `babel.config.js`**
   ```javascript
   module.exports = function(api) {
     api.cache(true);
     return {
       presets: ['babel-preset-expo'],
       plugins: ['nativewind/babel'],
     };
   };
   ```

### Running the App

1. **Start the development server**
   ```bash
   npx expo start
   ```

2. **Run on specific platform**
   ```bash
   # iOS
   npx expo start --ios
   
   # Android
   npx expo start --android
   
   # Web
   npx expo start --web
   ```

3. **Using Expo Go App**
   - Download **Expo Go** from App Store or Play Store
   - Scan the QR code from terminal
   - App will open in Expo Go

---

## 🎮 Usage

### Demo Credentials
For quick testing, use these demo credentials:
- **Email:** `demo@job.com`
- **Password:** `demo123`

### Creating a New Account
1. Open the app
2. Tap **"Sign Up"** on the login screen
3. Fill in your details:
   - Full Name
   - Email Address
   - Password (min 6 characters)
   - Confirm Password
4. Tap **"Sign Up"** button

### Browsing Jobs
1. After login, you'll see the home screen with job listings
2. Use the **search bar** to find specific jobs or companies
3. Filter by **category** using the horizontal scroll pills
4. Tap **heart icon** to save/unsave jobs instantly
5. Tap **"View Details"** to see full job information

### Managing Saved Jobs
1. Go to the **"Saved"** tab at the bottom
2. View all your saved jobs
3. Tap **"View Details"** to see job information
4. Tap **trash icon** to remove from saved list
5. Pull down to refresh the list

### Profile Management
1. Go to the **"Profile"** tab
2. View your statistics (saved jobs count)
3. Access settings and app information
4. Tap **"Logout"** to sign out

---

## 🛠️ Tech Stack

- **Framework:** React Native with Expo
- **Navigation:** Expo Router (file-based routing)
- **Language:** TypeScript
- **Styling:** NativeWind (TailwindCSS for React Native)
- **State Management:** React Hooks (useState, useEffect)
- **Data Storage:** AsyncStorage
- **API:** DummyJSON API (https://dummyjson.com/products)
- **Icons:** Expo Vector Icons (Ionicons)
- **HTTP Client:** Axios

---

## 📦 Key Dependencies

```json
{
  "expo": "~51.0.0",
  "expo-router": "~3.5.0",
  "react-native": "0.74.0",
  "axios": "^1.6.0",
  "@react-native-async-storage/async-storage": "^1.23.0",
  "nativewind": "^2.0.11",
  "@expo/vector-icons": "^14.0.0",
  "react-native-screens": "~3.31.0",
  "react-native-safe-area-context": "4.10.0"
}
```

---

## 🎨 Design Features

- **Modern UI/UX** - Clean and intuitive interface
- **Gradient Headers** - Beautiful blue gradient backgrounds
- **Card-Based Layout** - Easy-to-scan job cards
- **Smooth Animations** - Fade-in and slide animations
- **Responsive Design** - Works on all screen sizes
- **Interactive Elements** - Hover effects and touch feedback
- **Empty States** - Beautiful UI for empty screens
- **Loading States** - Smooth loading indicators
- **Pull-to-Refresh** - Intuitive data refresh

---

## 🔧 Troubleshooting

### Common Issues

1. **Metro bundler cache issues**
   ```bash
   npx expo start -c
   ```

2. **Dependencies not installed**
   ```bash
   rm -rf node_modules
   npm install
   ```

3. **iOS/Android build issues**
   ```bash
   npx expo prebuild --clean
   ```

4. **AsyncStorage not working**
   ```bash
   npx expo install @react-native-async-storage/async-storage
   ```

---

## 🎯 Future Enhancements

- [ ] Job application tracking
- [ ] Push notifications for new jobs
- [ ] Advanced filters (salary range, experience level)
- [ ] Job recommendations based on preferences
- [ ] Resume upload and management
- [ ] Company profiles
- [ ] Real-time chat with recruiters
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Social media integration

---


## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👨‍💻 Developer

**Ratul Hasan Rafi**

- 📧 Email: ratulhasan9369@gmail.com
- 💼 GitHub: https://github.com/ratulhasan987
- 🔗 LinkedIn: https://www.linkedin.com/in/ratul-hasan-rafi-0b79a721b
- 🌐 Portfolio: https://ratuls-portfolio.vercel.app

---

## 📞 Contact & Support

If you have any questions, suggestions, or need support, feel free to reach out:

- **Email:** [ratulhasan9369@gmail.com](mailto:ratulhasan9369@gmail.com)
- **Issues:** Please report bugs and request features through GitHub Issues

---

## 🙏 Acknowledgments

- **DummyJSON API** - For providing free mock API for testing
- **Expo Team** - For the amazing React Native framework
- **React Native Community** - For continuous support and resources
- **Ionicons** - For beautiful and free icons

---

## ⭐ Show Your Support

If you find this project helpful, please give it a ⭐️ on GitHub!

---

**Made with ❤️ by Ratul Hasan Rafi**

---

### 📝 Version History

- **v1.0.0** (2024) - Initial release
  - Authentication system
  - Job browsing and search
  - Save/unsave functionality
  - Profile management
  - Category filters

---

### 🔗 Useful Links

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/docs/getting-started)
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/)
- [NativeWind Documentation](https://www.nativewind.dev/)
- [AsyncStorage Documentation](https://react-native-async-storage.github.io/async-storage/)

---

**Happy Job Hunting! 🚀**
