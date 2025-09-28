import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, Alert } from 'react-native';
import { Text, Button, Chip, SegmentedButtons, Appbar, FAB } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { TableCard } from '@/components/TableCard';

// Mock data for available tables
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
  {
    id: "4",
    restaurantName: "Green Bowl Bistro",
    restaurantImage: "https://images.unsplash.com/photo-1685040235380-a42a129ade4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXN0YXVyYW50JTIwaW50ZXJpb3IlMjBkaW5pbmd8ZW58MXx8fHwxNzU3MDM0ODk0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    cuisine: "Healthy",
    location: "Campus Area",
    distance: "0.5km",
    availableTime: "5:45 PM",
    groupSize: "2-3 people",
    budget: "$18-28",
    status: "available" as const,
    hostAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
    hostName: "Emma Wilson",
    description: "Health-conscious dining! Looking for people who love fresh, organic food.",
    tags: ["Organic", "Vegan Friendly", "Gluten-Free"],
    likes: 18,
    comments: 3
  }
];

export default function DashboardScreen() {
  const [activeView, setActiveView] = useState('feed');

  const handleTablePress = (table: any) => {
    Alert.alert('Table Details', `View details for ${table.restaurantName}`);
  };

  const handleHostTable = () => {
    Alert.alert('Host Table', 'Navigate to host table form');
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <Appbar.Header style={styles.header}>
        <View style={styles.headerContent}>
          {/* Address Section */}
          <View style={styles.addressSection}>
            <View style={styles.addressRow}>
              <Ionicons name="location-outline" size={16} color="#6b7280" />
              <Text style={styles.addressText}>University District, Seattle</Text>
              <Ionicons name="chevron-down" size={16} color="#6b7280" />
            </View>
            <Button
              mode="outlined"
              icon="notifications-outline"
              compact
              style={styles.notificationButton}
            >
            </Button>
          </View>

          {/* Filter and View Toggle */}
          <View style={styles.controlsRow}>
            <View style={styles.leftControls}>
              <Button mode="outlined" icon="filter" compact style={styles.filterButton}>
                Filter
              </Button>
              <Chip compact>{mockTables.length} tables nearby</Chip>
            </View>

            <SegmentedButtons
              value={activeView}
              onValueChange={setActiveView}
              buttons={[
                {
                  value: 'feed',
                  icon: 'grid',
                },
                {
                  value: 'map',
                  icon: 'map',
                },
              ]}
              style={styles.viewToggle}
            />
          </View>
        </View>
      </Appbar.Header>

      {/* Content */}
      {activeView === 'feed' ? (
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {mockTables.map((table) => (
            <TableCard
              key={table.id}
              table={table}
              onPress={() => handleTablePress(table)}
            />
          ))}
        </ScrollView>
      ) : (
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map" size={64} color="#d1d5db" />
          <Text style={styles.mapPlaceholderText}>Map View Coming Soon</Text>
        </View>
      )}

      {/* Floating Action Button */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={handleHostTable}
      />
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
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  headerContent: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  addressSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  addressText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  notificationButton: {
    width: 40,
    height: 40,
  },
  controlsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterButton: {
    borderRadius: 8,
  },
  viewToggle: {
    width: 80,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  mapPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  mapPlaceholderText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 16,
    backgroundColor: '#6366f1',
  },
});
