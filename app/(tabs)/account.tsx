import React, { useState } from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import { Text, Card, Avatar, Button, Chip, Appbar } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const [activeTab, setActiveTab] = useState('activity');

  // Mock user data
  const userProfile = {
    name: "Alex Chen",
    bio: "Food enthusiast and software developer. Love trying new cuisines and meeting people who share the same passion for food!",
    location: "Downtown, Seattle",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
    memberSince: "March 2023",
    rating: 4.8,
    totalRatings: 47,
    tablesHosted: 23,
    tablesJoined: 34,
    hostRating: 4.9,
    memberRating: 4.7,
    interests: ["Japanese", "Italian", "Korean", "Vietnamese"]
  };

  const recentTables = [
    {
      id: "1",
      restaurantName: "Sakura Sushi House",
      type: "hosted",
      status: "completed",
      date: "Dec 15, 2024",
      rating: 5,
    },
    {
      id: "2",
      restaurantName: "Marco's Italian Kitchen",
      type: "joined",
      status: "completed",
      date: "Dec 12, 2024",
      rating: 4,
    },
    {
      id: "3",
      restaurantName: "Green Bowl Bistro",
      type: "hosted",
      status: "in-progress",
      date: "Dec 20, 2024",
    }
  ];

  const reviews = [
    {
      id: "1",
      reviewerName: "Sarah Kim",
      reviewerAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b1dc?w=150",
      rating: 5,
      comment: "Alex was an amazing host! Great restaurant choice and very welcoming.",
      date: "Dec 15, 2024",
      tableType: "host"
    },
    {
      id: "2",
      reviewerName: "Mike Rodriguez",
      reviewerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      rating: 5,
      comment: "Fun dining companion, great conversation and very punctual!",
      date: "Dec 12, 2024",
      tableType: "member"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return { bg: '#dcfce7', text: '#166534' };
      case "in-progress": return { bg: '#dbeafe', text: '#1d4ed8' };
      case "cancelled": return { bg: '#fee2e2', text: '#dc2626' };
      default: return { bg: '#f3f4f6', text: '#374151' };
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <Appbar.Header style={styles.header}>
        <Appbar.Content title="Profile" titleStyle={styles.headerTitle} />
        <Appbar.Action icon="cog" onPress={() => {}} />
      </Appbar.Header>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <Card.Content style={styles.profileContent}>
            <View style={styles.profileTop}>
              <Avatar.Image
                size={80}
                source={{ uri: userProfile.avatar }}
              />
              <View style={styles.profileInfo}>
                <View style={styles.nameRating}>
                  <Text style={styles.userName}>{userProfile.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#fbbf24" />
                    <Text style={styles.rating}>{userProfile.rating}</Text>
                    <Text style={styles.ratingCount}>({userProfile.totalRatings})</Text>
                  </View>
                </View>
                <Text style={styles.bio}>{userProfile.bio}</Text>
                <View style={styles.locationContainer}>
                  <Ionicons name="location-outline" size={14} color="#6b7280" />
                  <Text style={styles.location}>{userProfile.location}</Text>
                </View>
                <View style={styles.memberSince}>
                  <Ionicons name="calendar-outline" size={14} color="#6b7280" />
                  <Text style={styles.memberText}>Member since {userProfile.memberSince}</Text>
                </View>
              </View>
              <Button mode="outlined" compact onPress={() => {}}>
                Edit
              </Button>
            </View>

            {/* Interests */}
            <View style={styles.interests}>
              <Text style={styles.interestsTitle}>Favorite Cuisines</Text>
              <View style={styles.interestsContainer}>
                {userProfile.interests.map((interest) => (
                  <Chip key={interest} style={styles.interestChip} textStyle={styles.interestText}>
                    {interest}
                  </Chip>
                ))}
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <View style={styles.statHeader}>
                <Ionicons name="trophy" size={20} color="#f59e0b" />
                <Text style={styles.statTitle}>Host Rating</Text>
              </View>
              <Text style={styles.statValue}>{userProfile.hostRating}</Text>
              <Text style={styles.statSubtext}>{userProfile.tablesHosted} tables hosted</Text>
            </Card.Content>
          </Card>

          <Card style={styles.statCard}>
            <Card.Content style={styles.statContent}>
              <View style={styles.statHeader}>
                <Ionicons name="people" size={20} color="#3b82f6" />
                <Text style={styles.statTitle}>Member Rating</Text>
              </View>
              <Text style={styles.statValue}>{userProfile.memberRating}</Text>
              <Text style={styles.statSubtext}>{userProfile.tablesJoined} tables joined</Text>
            </Card.Content>
          </Card>
        </View>

        {/* Achievements */}
        <Card style={styles.achievementsCard}>
          <Card.Content>
            <View style={styles.sectionHeader}>
              <Ionicons name="medal" size={20} color="#f59e0b" />
              <Text style={styles.sectionTitle}>Achievements</Text>
            </View>
            <View style={styles.achievementsContainer}>
              <View style={styles.achievement}>
                <View style={[styles.achievementIcon, { backgroundColor: '#fef3c7' }]}>
                  <Ionicons name="star" size={24} color="#f59e0b" />
                </View>
                <Text style={styles.achievementTitle}>5-Star Host</Text>
                <Text style={styles.achievementDesc}>10+ perfect ratings</Text>
              </View>
              <View style={styles.achievement}>
                <View style={[styles.achievementIcon, { backgroundColor: '#dbeafe' }]}>
                  <Ionicons name="people" size={24} color="#3b82f6" />
                </View>
                <Text style={styles.achievementTitle}>Social Butterfly</Text>
                <Text style={styles.achievementDesc}>50+ table joins</Text>
              </View>
              <View style={styles.achievement}>
                <View style={[styles.achievementIcon, { backgroundColor: '#dcfce7' }]}>
                  <Ionicons name="shield-checkmark" size={24} color="#10b981" />
                </View>
                <Text style={styles.achievementTitle}>Reliable Member</Text>
                <Text style={styles.achievementDesc}>0 no-shows</Text>
              </View>
            </View>
          </Card.Content>
        </Card>

        {/* Tabs */}
        <View style={styles.tabsContainer}>
          <View style={styles.tabButtons}>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'activity' && styles.activeTab]}
              onPress={() => setActiveTab('activity')}
            >
              <Text style={[styles.tabText, activeTab === 'activity' && styles.activeTabText]}>
                Recent Tables
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tabButton, activeTab === 'reviews' && styles.activeTab]}
              onPress={() => setActiveTab('reviews')}
            >
              <Text style={[styles.tabText, activeTab === 'reviews' && styles.activeTabText]}>
                Reviews
              </Text>
            </TouchableOpacity>
          </View>

          {/* Tab Content */}
          {activeTab === 'activity' ? (
            <View style={styles.tabContent}>
              {recentTables.map((table) => {
                const statusColors = getStatusColor(table.status);
                return (
                  <Card key={table.id} style={styles.activityCard}>
                    <Card.Content style={styles.activityContent}>
                      <View style={styles.activityHeader}>
                        <Text style={styles.activityTitle}>{table.restaurantName}</Text>
                        <Chip
                          style={[styles.statusChip, { backgroundColor: statusColors.bg }]}
                          textStyle={[styles.statusText, { color: statusColors.text }]}
                          compact
                        >
                          {table.status}
                        </Chip>
                      </View>
                      <View style={styles.activityDetails}>
                        <Text style={styles.activityDate}>{table.date}</Text>
                        <View style={styles.activityMeta}>
                          <Chip
                            style={[
                              styles.typeChip,
                              table.type === 'hosted' ? styles.hostedChip : styles.joinedChip
                            ]}
                            textStyle={styles.typeText}
                            compact
                          >
                            {table.type}
                          </Chip>
                          {table.rating && (
                            <View style={styles.activityRating}>
                              <Ionicons name="star" size={14} color="#fbbf24" />
                              <Text style={styles.ratingText}>{table.rating}</Text>
                            </View>
                          )}
                        </View>
                      </View>
                    </Card.Content>
                  </Card>
                );
              })}
            </View>
          ) : (
            <View style={styles.tabContent}>
              {reviews.map((review) => (
                <Card key={review.id} style={styles.reviewCard}>
                  <Card.Content style={styles.reviewContent}>
                    <View style={styles.reviewHeader}>
                      <Avatar.Image
                        size={32}
                        source={{ uri: review.reviewerAvatar }}
                      />
                      <View style={styles.reviewInfo}>
                        <Text style={styles.reviewerName}>{review.reviewerName}</Text>
                        <View style={styles.reviewRating}>
                          {[...Array(5)].map((_, i) => (
                            <Ionicons
                              key={i}
                              name="star"
                              size={12}
                              color={i < review.rating ? "#fbbf24" : "#d1d5db"}
                            />
                          ))}
                        </View>
                      </View>
                    </View>
                    <Text style={styles.reviewComment}>{review.comment}</Text>
                    <View style={styles.reviewMeta}>
                      <Text style={styles.reviewDate}>{review.date}</Text>
                      <Chip
                        style={styles.reviewTypeChip}
                        textStyle={styles.reviewTypeText}
                        compact
                      >
                        {review.tableType === 'host' ? 'As Host' : 'As Member'}
                      </Chip>
                    </View>
                  </Card.Content>
                </Card>
              ))}
            </View>
          )}
        </View>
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
  },
  headerTitle: {
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  profileCard: {
    marginBottom: 16,
  },
  profileContent: {
    padding: 20,
  },
  profileTop: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  profileInfo: {
    flex: 1,
  },
  nameRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  userName: {
    fontSize: 18,
    fontWeight: '600',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
  },
  ratingCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  bio: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
    lineHeight: 20,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  location: {
    fontSize: 14,
    color: '#6b7280',
  },
  memberSince: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  memberText: {
    fontSize: 14,
    color: '#6b7280',
  },
  interests: {
    marginTop: 16,
  },
  interestsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestChip: {
    backgroundColor: '#f3f4f6',
  },
  interestText: {
    fontSize: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
  },
  statContent: {
    alignItems: 'center',
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  statTitle: {
    fontSize: 14,
    fontWeight: '500',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 4,
  },
  statSubtext: {
    fontSize: 12,
    color: '#6b7280',
    textAlign: 'center',
  },
  achievementsCard: {
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  achievementsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  achievement: {
    alignItems: 'center',
    flex: 1,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  achievementTitle: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
  achievementDesc: {
    fontSize: 10,
    color: '#6b7280',
    textAlign: 'center',
  },
  tabsContainer: {
    marginBottom: 20,
  },
  tabButtons: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 4,
    marginBottom: 16,
  },
  tabButton: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: '#6366f1',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
  },
  activeTabText: {
    color: 'white',
  },
  tabContent: {
    gap: 12,
  },
  activityCard: {
    backgroundColor: 'white',
  },
  activityContent: {
    padding: 16,
  },
  activityHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  statusChip: {
    height: 24,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
  activityDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityDate: {
    fontSize: 14,
    color: '#6b7280',
  },
  activityMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  typeChip: {
    height: 24,
  },
  hostedChip: {
    backgroundColor: '#6366f1',
  },
  joinedChip: {
    backgroundColor: '#e5e7eb',
  },
  typeText: {
    fontSize: 11,
    fontWeight: '500',
    color: 'white',
  },
  activityRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '500',
  },
  reviewCard: {
    backgroundColor: 'white',
  },
  reviewContent: {
    padding: 16,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  reviewInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 4,
  },
  reviewRating: {
    flexDirection: 'row',
    gap: 2,
  },
  reviewComment: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
    lineHeight: 20,
  },
  reviewMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reviewDate: {
    fontSize: 12,
    color: '#6b7280',
  },
  reviewTypeChip: {
    backgroundColor: '#f3f4f6',
    height: 24,
  },
  reviewTypeText: {
    fontSize: 11,
    color: '#6b7280',
  },
});
