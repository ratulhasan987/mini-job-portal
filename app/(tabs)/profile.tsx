import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { getSavedJobs } from '../../utils/db';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Profile() {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  // Load user data and saved jobs count
  const loadProfileData = async () => {
    setLoading(true);
    try {
      // Get user data
      const userData = await AsyncStorage.getItem('user');
      if (userData) {
        setUser(JSON.parse(userData));
      }

      // Get saved jobs count
      const jobs = await getSavedJobs();
      setCount(jobs.length);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfileData();

    // Update when screen comes into focus
    const unsub = router.addListener?.('focus', loadProfileData);
    return () => unsub?.remove?.();
  }, []);

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await AsyncStorage.removeItem('token');
          router.replace('/auth/login');
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-4">
        {/* Profile Header */}
        <View className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 mb-6 shadow-lg border border-gray-300">
          <View className="flex-row items-center mb-4">
            <View className="bg-white rounded-full p-1">
              <Ionicons name="person-circle" size={72} color="#2563eb" />
            </View>
            <View className="ml-4 flex-1">
              <Text className="text-2xl font-bold text-black mb-1">
                {user?.name || 'Job Seeker'}
              </Text>
              <Text className="text-blue-500 text-base">
                {user?.email || 'user@example.com'}
              </Text>
            </View>
          </View>

          <View className="bg-white/20 rounded-xl p-3 backdrop-blur">
            <View className="flex-row items-center">
              <Ionicons name="briefcase" size={20} color="white" />
              <Text className="text-gray-600 ml-2 font-medium">
                Active Job Seeker
              </Text>
            </View>
          </View>
        </View>

        {/* Stats Card */}
        <View className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-300">
          <Text className="text-lg font-semibold text-gray-800 mb-4">
            Your Statistics
          </Text>

          <View className="flex-row justify-between items-center bg-blue-50 p-4 rounded-xl mb-3">
            <View className="flex-row items-center">
              <View className="bg-blue-100 p-3 rounded-full">
                <Ionicons name="heart" size={24} color="#2563eb" />
              </View>
              <View className="ml-3">
                <Text className="text-gray-600 text-sm">Saved Jobs</Text>
                <Text className="text-2xl font-bold text-gray-800">
                  {count}
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/saved')}
              className="bg-blue-600 px-4 py-2 rounded-lg"
            >
              <Text className="text-white font-semibold">View</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-between items-center bg-green-50 p-4 rounded-xl">
            <View className="flex-row items-center">
              <View className="bg-green-100 p-3 rounded-full">
                <Ionicons name="checkmark-circle" size={24} color="#059669" />
              </View>
              <View className="ml-3">
                <Text className="text-gray-600 text-sm">Applications</Text>
                <Text className="text-2xl font-bold text-gray-800">
                  {count}
                </Text>
              </View>
            </View>
            <View className="bg-green-600 px-4 py-2 rounded-lg">
              <Text className="text-white font-semibold">Pending</Text>
            </View>
          </View>
        </View>

        {/* Account Settings */}
        <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-300">
          <Text className="text-lg font-semibold text-gray-800 mb-4 px-2">
            Account Settings
          </Text>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="person-outline" size={24} color="#6b7280" />
              <Text className="text-gray-700 ml-3 text-base">Edit Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons
                name="notifications-outline"
                size={24}
                color="#6b7280"
              />
              <Text className="text-gray-700 ml-3 text-base">
                Notifications
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons name="lock-closed-outline" size={24} color="#6b7280" />
              <Text className="text-gray-700 ml-3 text-base">
                Change Password
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4">
            <View className="flex-row items-center">
              <Ionicons name="help-circle-outline" size={24} color="#6b7280" />
              <Text className="text-gray-700 ml-3 text-base">
                Help & Support
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View className="bg-white rounded-2xl p-4 mb-6 shadow-sm border border-gray-300">
          <Text className="text-lg font-semibold text-gray-800 mb-4 px-2">
            About
          </Text>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#6b7280"
              />
              <Text className="text-gray-700 ml-3 text-base">About App</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-gray-100">
            <View className="flex-row items-center">
              <Ionicons
                name="shield-checkmark-outline"
                size={24}
                color="#6b7280"
              />
              <Text className="text-gray-700 ml-3 text-base">
                Privacy Policy
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center justify-between p-4">
            <View className="flex-row items-center">
              <Ionicons
                name="document-text-outline"
                size={24}
                color="#6b7280"
              />
              <Text className="text-gray-700 ml-3 text-base">
                Terms & Conditions
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <TouchableOpacity
          onPress={handleLogout}
          className="bg-red-500 rounded-xl p-4 mb-6 shadow-sm"
        >
          <View className="flex-row items-center justify-center">
            <Ionicons name="log-out-outline" size={24} color="white" />
            <Text className="text-white font-bold text-lg ml-2">Logout</Text>
          </View>
        </TouchableOpacity>

        {/* App Version */}
        <Text className="text-center text-gray-400 text-sm mb-4">
          Job Portal App v1.0.0
        </Text>
      </View>
    </ScrollView>
  );
}
