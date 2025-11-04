import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Searchbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TableCard } from '@/components/TableCard';

// Mock data - same as dashboard for now
const mockTables = [
  {
    id: "1",
    restaurantName: "Sakura Sushi House",
    restaurantImage: "https://images.unsplash.com/photo-1639506394494-bd45abfe3f91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHJlc3RhdXJhbnQlMjBmb29kJTIwdGFibGV8ZW58MXx8fHwxNzU3MTIyMDg4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    cuisine: "Japanese",
    location: "Downtown",
    distance: "0.8km",
    availableTime: "6:30 PM",
    groupSize: "2-4 people",
    budget: "$25-35",
    status: "available" as const,
    hostAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    hostName: "Alex Chen",
    description: "Looking for fellow foodies to share amazing sushi! Student-friendly prices and great atmosphere.",
    tags: ["Student Discount", "Fresh Sushi", "Quiet Study Spot"],
    likes: 24,
    comments: 5
  },
  {
    id: "2",
    restaurantName: "The Study Cafe",
    restaurantImage: "https://images.unsplash.com/photo-1725075250159-489a0d17403e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMHN0dWRlbnRzJTIwZWF0aW5nfGVufDF8fHx8MTc1NzEyMjA4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    cuisine: "Cafe",
    location: "University District",
    distance: "1.2km",
    availableTime: "4:00 PM",
    groupSize: "3-6 people",
    budget: "$15-25",
    status: "filling-up" as const,
    hostAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1dc?w=150",
    hostName: "Sarah Kim",
    description: "Study group meetup over coffee and light bites. Perfect for exam prep!",
    tags: ["WiFi", "Study-Friendly", "Vegetarian Options"],
    likes: 31,
    comments: 8
  },
  {
    id: "3",
    restaurantName: "Marco's Italian Kitchen",
    restaurantImage: "https://images.unsplash.com/photo-1566843972142-a7fcb70de55a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpdGFsaWFuJTIwcGl6emElMjByZXN0YXVyYW50fGVufDF8fHx8MTc1NzA1MDU1N3ww&ixlib=rb-4.1.0&q=80&w=1080",
    cuisine: "Italian",
    location: "Little Italy",
    distance: "1.5km",
    availableTime: "7:15 PM",
    groupSize: "4-8 people",
    budget: "$20-30",
    status: "almost-full" as const,
    hostAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
    hostName: "Mike Rodriguez",
    description: "Pizza party for international students! Come make new friends over authentic Italian food.",
    tags: ["Large Groups", "Authentic Italian", "Social"],
    likes: 45,
    comments: 12
  },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTables = mockTables.filter(table => {
    if (!searchQuery) return false;

    const query = searchQuery.toLowerCase();
    return (
      table.restaurantName.toLowerCase().includes(query) ||
      table.cuisine.toLowerCase().includes(query) ||
      table.location.toLowerCase().includes(query) ||
      table.description.toLowerCase().includes(query) ||
      table.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Header */}
      <View style={styles.header}>
        <Searchbar
          placeholder="Search restaurants, cuisines..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          inputStyle={styles.searchInput}
          iconColor="#6b7280"
          autoFocus
        />
      </View>

      {/* Search Results */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {searchQuery ? (
          filteredTables.length > 0 ? (
            filteredTables.map((table) => (
              <TableCard
                key={table.id}
                table={table}
                onPress={() => console.log('Table pressed:', table.restaurantName)}
              />
            ))
          ) : (
            <View style={styles.noResults}>
              <Text style={styles.noResultsText}>
                No results found for "{searchQuery}"
              </Text>
            </View>
          )
        ) : (
          <View style={styles.searchPrompt}>
            <Ionicons name="search" size={64} color="#d1d5db" />
            <Text style={styles.searchPromptText}>
              Search for restaurants and cuisines
            </Text>
            <Text style={styles.searchHint}>
              Try searching for "sushi", "italian", or "downtown"
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  searchBar: {
    elevation: 0,
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
  },
  searchInput: {
    fontSize: 16,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  searchPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  searchPromptText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
    textAlign: 'center',
  },
  searchHint: {
    fontSize: 14,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 8,
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  noResultsText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});