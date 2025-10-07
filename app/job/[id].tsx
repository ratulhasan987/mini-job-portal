import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import axios from 'axios';
import { saveJob, isJobSaved } from '../../utils/db';
import { Ionicons } from '@expo/vector-icons';

export default function JobDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [job, setJob] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Fetch job details
  useEffect(() => {
    fetchJobDetails();
    checkIfSaved();
  }, [id]);

  const fetchJobDetails = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      setJob(response.data);
    } catch (error) {
      console.error('Error fetching job:', error);
      Alert.alert('Error', 'Failed to load job details');
    } finally {
      setLoading(false);
    }
  };

  const checkIfSaved = async () => {
    const saved = await isJobSaved(Number(id));
    setIsSaved(saved);
  };

  const handleSave = async () => {
    if (!job) return;

    setSaving(true);
    const success = await saveJob({
      id: job.id,
      title: job.title,
      brand: job.brand,
      price: job.price,
      category: job.category,
      description: job.description,
      rating: job.rating,
      stock: job.stock,
      raw: job,
    });

    setSaving(false);

    if (success) {
      setIsSaved(true);
      Alert.alert('Success!', 'Job has been saved successfully.', [
        { text: 'OK' },
      ]);
    } else {
      Alert.alert('Already Saved', 'This job is already in your saved list.', [
        { text: 'OK' },
        {
          text: 'View Saved Jobs',
          onPress: () => router.push('/(tabs)/saved'),
        },
      ]);
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563eb" />
        <Text className="mt-4 text-gray-600">Loading job details...</Text>
      </View>
    );
  }

  if (!job) {
    return (
      <View className="flex-1 justify-center items-center bg-white p-6">
        <Ionicons name="alert-circle-outline" size={64} color="#ef4444" />
        <Text className="text-xl font-semibold text-gray-800 mt-4 mb-2">
          Job Not Found
        </Text>
        <Text className="text-gray-600 text-center mb-6">
          The job you're looking for doesn't exist or has been removed.
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="bg-blue-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-semibold">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        {/* Job Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-gray-800 mb-3">
            {job.title}
          </Text>

          <View className="flex-row items-center mb-2">
            <Ionicons name="business" size={20} color="#6b7280" />
            <Text className="text-lg text-gray-700 ml-2">{job.brand}</Text>
          </View>

          <View className="flex-row items-center mb-2">
            <Ionicons name="location" size={20} color="#6b7280" />
            <Text className="text-gray-600 ml-2">{job.category}</Text>
          </View>

          <View className="flex-row items-center mt-3">
            <Ionicons name="cash" size={24} color="#2563eb" />
            <Text className="text-2xl font-bold text-blue-600 ml-2">
              ${job.price}
            </Text>
            <Text className="text-gray-500 ml-2">per month</Text>
          </View>
        </View>

        {/* Job Description */}
        <View className="mb-6">
          <Text className="text-xl font-bold text-gray-800 mb-3">
            Job Description
          </Text>
          <Text className="text-gray-700 leading-relaxed">
            {job.description}
          </Text>
        </View>

        {/* Additional Info */}
        <View className="bg-gray-50 p-4 rounded-xl mb-6">
          <Text className="text-lg font-bold text-gray-800 mb-3">
            Additional Information
          </Text>
          <View className="space-y-2">
            <View className="flex-row justify-between py-2">
              <Text className="text-gray-600">Category</Text>
              <Text className="font-semibold text-gray-800">
                {job.category}
              </Text>
            </View>
            <View className="flex-row justify-between py-2">
              <Text className="text-gray-600">Rating</Text>
              <Text className="font-semibold text-gray-800">
                ⭐ {job.rating}
              </Text>
            </View>
            <View className="flex-row justify-between py-2">
              <Text className="text-gray-600">Positions Available</Text>
              <Text className="font-semibold text-gray-800">{job.stock}</Text>
            </View>
          </View>
        </View>

        {/* Save/Apply Button */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={saving || isSaved}
          className={`py-4 rounded-xl flex-row justify-center items-center ${
            isSaved ? 'bg-green-600' : saving ? 'bg-blue-400' : 'bg-blue-600'
          }`}
        >
          <Ionicons
            name={isSaved ? 'checkmark-circle' : 'heart'}
            size={24}
            color="white"
          />
          <Text className="text-white font-bold text-lg ml-2">
            {saving ? 'Saving...' : isSaved ? 'Already Saved' : 'Save Job'}
          </Text>
        </TouchableOpacity>

        {isSaved && (
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/saved')}
            className="mt-3 py-3 border-2 border-blue-600 rounded-xl"
          >
            <Text className="text-blue-600 font-semibold text-center">
              View Saved Jobs
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}
