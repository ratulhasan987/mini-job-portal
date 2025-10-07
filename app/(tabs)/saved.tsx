import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { getSavedJobs, removeJob } from '../../utils/db';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function Saved() {
  const [list, setList] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const load = async () => {
    console.log('Loading saved jobs...');
    const jobs = await getSavedJobs();
    console.log('Loaded jobs:', jobs.length);
    setList(jobs);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  };

  useEffect(() => {
    load();

    // Reload when screen comes into focus
    const unsubscribe = router.addListener?.('focus', () => {
      console.log('Saved screen focused, reloading...');
      load();
    });

    return () => unsubscribe?.remove?.();
  }, []);

  const handleRemove = async (id: number, title: string) => {
    Alert.alert('Remove Job', `Remove "${title}" from saved jobs?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: async () => {
          await removeJob(id);
          await load();
        },
      },
    ]);
  };

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16, flexGrow: 1 }}
      className="bg-gray-50"
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {list.length === 0 ? (
        <View className="flex-1 justify-center items-center py-20">
          <View className="bg-gray-100 p-6 rounded-full mb-4">
            <Ionicons name="heart-outline" size={64} color="#9ca3af" />
          </View>
          <Text className="text-xl font-semibold text-gray-700 mb-2">
            No Saved Jobs
          </Text>
          <Text className="text-gray-500 text-center mb-6">
            Jobs you save will appear here{'\n'}Start browsing to save your
            favorites!
          </Text>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/home')}
            className="bg-blue-600 px-6 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold">Browse Jobs</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View className="mb-4">
            <Text className="text-2xl font-bold text-gray-800 mb-1">
              Saved Jobs
            </Text>
            <Text className="text-gray-600">
              {list.length} {list.length === 1 ? 'job' : 'jobs'} saved
            </Text>
          </View>

          {list.map(j => (
            <View
              key={j.id}
              className="bg-white p-4 rounded-xl mb-4 shadow-sm border border-gray-300"
            >
              <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1 mr-3">
                  <Text className="font-bold text-lg text-gray-800 mb-1">
                    {j.title}
                  </Text>
                  <View className="flex-row items-center mb-2">
                    <Ionicons
                      name="business-outline"
                      size={14}
                      color="#6b7280"
                    />
                    <Text className="text-sm text-gray-600 ml-1">
                      {j.brand}
                    </Text>
                  </View>
                  {j.category && (
                    <View className="flex-row items-center">
                      <Ionicons
                        name="location-outline"
                        size={14}
                        color="#6b7280"
                      />
                      <Text className="text-sm text-gray-500 ml-1">
                        {j.category}
                      </Text>
                    </View>
                  )}
                </View>
                <View className="bg-blue-100 px-3 py-1 rounded-full">
                  <Text className="text-blue-700 font-semibold">
                    ${j.price}
                  </Text>
                </View>
              </View>

              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={() => router.push(`/job/${j.id}`)}
                  className="flex-1 bg-blue-500 py-3 rounded-lg"
                >
                  <Text className="text-white text-center font-semibold">
                    View Details
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleRemove(j.id, j.title)}
                  className="bg-red-50 px-4 py-3 rounded-lg border border-red-200"
                >
                  <Ionicons name="trash-outline" size={20} color="#dc2626" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}
