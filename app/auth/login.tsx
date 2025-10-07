import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const onLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validation Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);
    try {
      const stored = await AsyncStorage.getItem('user');

      if (!stored) {
        Alert.alert(
          'No Account Found',
          'Please sign up first or use demo credentials:\n\nEmail: demo@job.com\nPassword: demo123'
        );
        setLoading(false);
        return;
      }

      const user = JSON.parse(stored);

      if (user.email === email && user.password === password) {
        await AsyncStorage.setItem('token', 'token_' + Date.now());
        router.replace('/(tabs)/home');
      } else {
        Alert.alert('Invalid Credentials', 'Email or password is incorrect');
      }
    } catch (error) {
      Alert.alert('Error', 'Something went wrong. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    setEmail('demo@job.com');
    setPassword('demo123');
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="flex-1 p-6 justify-center min-h-screen">
        {/* Header */}
        <View className="items-center mb-8">
          <View className="bg-blue-100 p-4 rounded-full mb-4">
            <Ionicons name="briefcase" size={48} color="#2563eb" />
          </View>
          <Text className="text-3xl font-bold text-gray-800 mb-2">
            Welcome Back
          </Text>
          <Text className="text-gray-600 text-center">
            Login to continue job hunting
          </Text>
        </View>

        {/* Demo Credentials Info */}
        <TouchableOpacity
          onPress={fillDemoCredentials}
          className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6"
        >
          <View className="flex-row items-center mb-2">
            <Ionicons name="information-circle" size={20} color="#2563eb" />
            <Text className="text-blue-800 font-semibold ml-2">
              Demo Credentials
            </Text>
          </View>
          <Text className="text-blue-700 text-sm">Email: demo@job.com</Text>
          <Text className="text-blue-700 text-sm">Password: demo123</Text>
          <Text className="text-blue-600 text-xs mt-2">
            Tap here to auto-fill
          </Text>
        </TouchableOpacity>

        {/* Email Input */}
        <View className="mb-4">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Email Address
          </Text>
          <View className="flex-row items-center border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
            <Ionicons name="mail-outline" size={20} color="#6b7280" />
            <TextInput
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              className="flex-1 ml-3 text-gray-800"
            />
          </View>
        </View>

        {/* Password Input */}
        <View className="mb-6">
          <Text className="text-sm font-medium text-gray-700 mb-2">
            Password
          </Text>
          <View className="flex-row items-center border border-gray-300 rounded-lg px-4 py-3 bg-gray-50">
            <Ionicons name="lock-closed-outline" size={20} color="#6b7280" />
            <TextInput
              placeholder="Enter your password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              className="flex-1 ml-3 text-gray-800"
            />
          </View>
        </View>

        {/* Login Button */}
        <TouchableOpacity
          onPress={onLogin}
          disabled={loading}
          className={`p-4 rounded-lg mb-4 ${
            loading ? 'bg-blue-400' : 'bg-blue-600'
          }`}
        >
          <Text className="text-white text-center font-semibold text-lg">
            {loading ? 'Logging in...' : 'Login'}
          </Text>
        </TouchableOpacity>

        {/* Divider */}
        <View className="flex-row items-center my-6">
          <View className="flex-1 h-px bg-gray-300" />
          <Text className="mx-4 text-gray-500 text-sm">OR</Text>
          <View className="flex-1 h-px bg-gray-300" />
        </View>

        {/* Sign Up Link */}
        <View className="flex-row justify-center items-center">
          <Text className="text-gray-600">Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/auth/signup')}>
            <Text className="text-blue-600 font-semibold">Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
