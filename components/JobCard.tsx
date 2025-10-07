import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

interface JobCardProps {
  job: any;
  className?: string;
}

export default function JobCard({ job, className = '' }: JobCardProps) {
  return (
    <View className={className}>
      <View className="flex-row justify-between items-start mb-3">
        <View className="flex-1">
          <Text className="font-bold text-lg text-gray-800 mb-1">
            {job.title}
          </Text>
          <Text className="text-sm text-gray-600">{job.brand}</Text>
        </View>
        <View className="bg-blue-100 px-3 py-1 rounded-full">
          <Text className="text-blue-700 font-semibold text-sm">
            ${job.price}
          </Text>
        </View>
      </View>

      <Text className="text-sm text-gray-500 mb-3">{job.category}</Text>

      <View className="bg-blue-600 py-2 rounded-lg">
        <Text className="text-white text-center font-semibold">
          View Details
        </Text>
      </View>
    </View>
  );
}
