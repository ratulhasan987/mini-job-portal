import axios from 'axios';
import { Link, useRouter } from 'expo-router';
import { useEffect, useState, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { saveJob, removeJob, getSavedJobs } from '../../utils/db';

export default function Home() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<any[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const fade = useRef(new Animated.Value(0)).current;
  const router = useRouter();

  const categories = ['All', 'beauty', 'fragrances', 'furniture', 'groceries'];

  useEffect(() => {
    fetchJobs();
    loadSavedJobs();
  }, []);

  useEffect(() => {
    filterJobs();
  }, [searchQuery, selectedCategory, jobs]);

  // Reload saved jobs when screen comes into focus
  useEffect(() => {
    const unsubscribe = router.addListener?.('focus', () => {
      loadSavedJobs();
    });
    return () => unsubscribe?.remove?.();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products');
      setJobs(res.data.products || []);

      Animated.timing(fade, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }).start();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const loadSavedJobs = async () => {
    const saved = await getSavedJobs();
    const ids = saved.map(job => job.id);
    setSavedJobIds(ids);
  };

  const filterJobs = () => {
    let filtered = jobs;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter(
        job => job.category?.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(
        job =>
          (job.title?.toLowerCase() || '').includes(
            searchQuery.toLowerCase()
          ) ||
          (job.brand?.toLowerCase() || '').includes(searchQuery.toLowerCase())
      );
    }

    setFilteredJobs(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchJobs();
    loadSavedJobs();
  };

  const handleSaveToggle = async (job: any, event: any) => {
    event.preventDefault();
    event.stopPropagation();

    const isSaved = savedJobIds.includes(job.id);

    if (isSaved) {
      // Unsave
      Alert.alert('Remove Job', `Remove "${job.title}" from saved jobs?`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await removeJob(job.id);
            await loadSavedJobs();
            Alert.alert('Removed', 'Job removed from saved list');
          },
        },
      ]);
    } else {
      // Save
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

      if (success) {
        await loadSavedJobs();
        Alert.alert('Saved!', 'Job saved successfully');
      } else {
        Alert.alert('Already Saved', 'This job is already in your saved list');
      }
    }
  };

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <View className="bg-white p-8 rounded-3xl shadow-lg">
          <ActivityIndicator size="large" color="#2563eb" />
          <Text className="mt-4 text-gray-600 text-base font-medium">
            Loading amazing jobs...
          </Text>
        </View>
      </View>
    );
  }

  if (!jobs.length) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50 p-6">
        <Ionicons name="briefcase-outline" size={80} color="#d1d5db" />
        <Text className="text-gray-700 text-xl font-bold mt-4">
          No jobs found
        </Text>
        <Text className="text-gray-500 text-center mt-2">
          Check back later for new opportunities
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50">
      {/* Header Section */}
      <View
        className="bg-blue-600 pt-4 pb-6 px-4"
        style={{ borderBottomLeftRadius: 24, borderBottomRightRadius: 24 }}
      >
        <View className="flex-row items-center justify-between mb-4">
          <View className="flex-1">
            <Text className="text-white text-2xl font-bold">
              Find Your Dream Job
            </Text>
            <Text className="text-blue-100 text-sm mt-1">
              {filteredJobs.length} positions available
            </Text>
          </View>
          <TouchableOpacity className="bg-white bg-opacity-20 p-3 rounded-full">
            <Ionicons name="notifications-outline" size={24} color="black" />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="bg-white rounded-2xl flex-row items-center px-4 py-3">
          <Ionicons name="search" size={20} color="#6b7280" />
          <TextInput
            placeholder="Search jobs, companies..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="flex-1 ml-3 text-gray-800 text-base"
            placeholderTextColor="#9ca3af"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category Filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-4 px-4 flex-grow-0"
        contentContainerStyle={{ paddingRight: 16 }}
      >
        {categories.map(category => (
          <TouchableOpacity
            key={category}
            onPress={() => setSelectedCategory(category)}
            className={`mr-3 px-5 py-2.5 rounded-full ${
              selectedCategory === category
                ? 'bg-blue-500'
                : 'bg-white border border-gray-200'
            }`}
          >
            <Text
              className={`font-semibold ${
                selectedCategory === category ? 'text-white' : 'text-gray-600'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Jobs List */}
      <Animated.View style={{ flex: 1, opacity: fade }}>
        <ScrollView
          contentContainerStyle={{ padding: 16 }}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          {filteredJobs.length === 0 ? (
            <View className="items-center justify-center py-12">
              <Ionicons name="search-outline" size={64} color="#d1d5db" />
              <Text className="text-gray-500 text-lg mt-4">
                No jobs match your search
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-4 bg-blue-500 px-6 py-3 rounded-full"
              >
                <Text className="text-white font-semibold">Clear Filters</Text>
              </TouchableOpacity>
            </View>
          ) : (
            filteredJobs.map((job, index) => {
              const isSaved = savedJobIds.includes(job.id);

              return (
                <View key={job.id} className="mb-4">
                  <Link href={`/job/${job.id}`} asChild>
                    <TouchableOpacity className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                      {/* Card Content */}
                      <View className="p-5">
                        {/* Header Row */}
                        <View className="flex-row justify-between items-start mb-3">
                          <View className="flex-1 mr-3">
                            <Text
                              className="font-bold text-xl text-gray-800 mb-2"
                              numberOfLines={2}
                            >
                              {job.title}
                            </Text>
                            <View className="flex-row items-center">
                              <View className="bg-blue-50 p-2 rounded-lg mr-2">
                                <Ionicons
                                  name="business"
                                  size={16}
                                  color="#2563eb"
                                />
                              </View>
                              <Text className="text-sm text-gray-600 font-medium">
                                {job.brand}
                              </Text>
                            </View>
                          </View>

                          {/* Price Tag */}
                          <View className="bg-green-50 border border-gray-100 px-4 py-2 rounded-full items-center">
                            <Text className="text-black font-bold text-base">
                              ${job.price}
                            </Text>
                            <Text className="text-black text-xs">/month</Text>
                          </View>
                        </View>

                        {/* Job Details */}
                        <View className="flex-row items-center mb-4">
                          <View className="flex-row items-center bg-gray-50 px-3 py-1.5 rounded-lg mr-2">
                            <Ionicons
                              name="location"
                              size={14}
                              color="#6b7280"
                            />
                            <Text className="text-xs text-gray-600 ml-1 font-medium">
                              {job.category || 'N/A'}
                            </Text>
                          </View>
                          <View className="flex-row items-center bg-green-50 px-3 py-1.5 rounded-lg">
                            <Ionicons name="time" size={14} color="#059669" />
                            <Text className="text-xs text-green-700 ml-1 font-medium">
                              Full Time
                            </Text>
                          </View>
                        </View>

                        {/* Rating & Stock */}
                        <View className="flex-row items-center justify-between mb-4 pb-4 border-b border-gray-100">
                          <View className="flex-row items-center">
                            <Ionicons name="star" size={16} color="#fbbf24" />
                            <Text className="text-sm text-gray-700 font-semibold ml-1">
                              {job.rating}
                            </Text>
                            <Text className="text-xs text-gray-500 ml-1">
                              Rating
                            </Text>
                          </View>
                          <View className="flex-row items-center">
                            <Ionicons name="people" size={16} color="#6b7280" />
                            <Text className="text-sm text-gray-700 font-semibold ml-1">
                              {job.stock}
                            </Text>
                            <Text className="text-xs text-gray-500 ml-1">
                              Openings
                            </Text>
                          </View>
                        </View>

                        {/* Action Buttons */}
                        <View className="flex-row" style={{ gap: 8 }}>
                          <View className="flex-1 bg-blue-500 py-3 rounded-xl">
                            <Text className="text-white text-center font-bold text-base">
                              View Details
                            </Text>
                          </View>
                          <TouchableOpacity
                            onPress={e => handleSaveToggle(job, e)}
                            className={`px-4 py-3 rounded-xl border-2 ${
                              isSaved
                                ? 'bg-red-50 border-red-300'
                                : 'bg-blue-50 border-blue-200'
                            }`}
                          >
                            <Ionicons
                              name={isSaved ? 'heart' : 'heart-outline'}
                              size={22}
                              color={isSaved ? '#dc2626' : '#2563eb'}
                            />
                          </TouchableOpacity>
                        </View>
                      </View>
                    </TouchableOpacity>
                  </Link>
                </View>
              );
            })
          )}

          {/* Bottom Spacing */}
          <View style={{ height: 20 }} />
        </ScrollView>
      </Animated.View>
    </View>
  );
}

