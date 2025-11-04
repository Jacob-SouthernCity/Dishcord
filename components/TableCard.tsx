import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Card, Avatar, Button, Chip } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';

interface TableData {
  id: string;
  restaurantName: string;
  restaurantImage: string;
  cuisine: string;
  location: string;
  distance: string;
  availableTime: string;
  groupSize: string;
  budget: string;
  status: 'available' | 'almost-full' | 'filling-up';
  hostAvatar: string;
  hostName: string;
  description: string;
  tags: string[];
  likes: number;
  comments: number;
}

interface TableCardProps {
  table: TableData;
  onPress?: () => void;
}

export function TableCard({ table, onPress }: TableCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return '#10b981';
      case 'almost-full': return '#f59e0b';
      case 'filling-up': return '#f97316';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available': return 'Available';
      case 'almost-full': return 'Almost Full';
      case 'filling-up': return 'Filling Up';
      default: return status;
    }
  };

  return (
    <Card style={styles.card} mode="outlined">
      {/* Header with host info */}
      <View style={styles.header}>
        <View style={styles.hostInfo}>
          <Avatar.Image
            size={32}
            source={{ uri: table.hostAvatar }}
          />
          <View style={styles.hostDetails}>
            <Text style={styles.hostName}>{table.hostName}</Text>
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={12} color="#6b7280" />
              <Text style={styles.locationText}>
                {table.location} • {table.distance}
              </Text>
            </View>
          </View>
        </View>
        <Chip
          style={[styles.statusChip, { backgroundColor: getStatusColor(table.status) + '20' }]}
          textStyle={[styles.statusText, { color: getStatusColor(table.status) }]}
        >
          {getStatusText(table.status)}
        </Chip>
      </View>

      {/* Restaurant image */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: table.restaurantImage }}
          style={styles.restaurantImage}
          resizeMode="cover"
        />
        <View style={styles.cuisineBadge}>
          <Text style={styles.cuisineText}>{table.cuisine}</Text>
        </View>
      </View>

      {/* Content */}
      <Card.Content style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.restaurantName}>{table.restaurantName}</Text>
          <View style={styles.budgetRow}>
            <Ionicons name="cash-outline" size={16} color="#6b7280" />
            <Text style={styles.budgetText}>{table.budget}</Text>
          </View>
        </View>

        <Text style={styles.description}>{table.description}</Text>

        {/* Info row */}
        <View style={styles.infoRow}>
          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={16} color="#6b7280" />
            <Text style={styles.infoText}>{table.availableTime}</Text>
          </View>
          <View style={styles.infoItem}>
            <Ionicons name="people-outline" size={16} color="#6b7280" />
            <Text style={styles.infoText}>{table.groupSize}</Text>
          </View>
        </View>

        {/* Tags */}
        <View style={styles.tagsContainer}>
          {table.tags.map((tag) => (
            <Chip key={tag} style={styles.tag} textStyle={styles.tagText} compact>
              {tag}
            </Chip>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actionsRow}>
          <View style={styles.socialActions}>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="heart-outline" size={20} color="#6b7280" />
              <Text style={styles.socialText}>{table.likes}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton}>
              <Ionicons name="chatbubble-outline" size={20} color="#6b7280" />
              <Text style={styles.socialText}>{table.comments}</Text>
            </TouchableOpacity>
          </View>
          <Button
            mode="contained"
            onPress={onPress}
            style={styles.viewButton}
            contentStyle={styles.viewButtonContent}
          >
            View Details
          </Button>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingBottom: 8,
  },
  hostInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hostDetails: {
    flex: 1,
  },
  hostName: {
    fontWeight: '500',
    fontSize: 14,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  locationText: {
    fontSize: 12,
    color: '#6b7280',
  },
  statusChip: {
    height: 24,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '500',
  },
  imageContainer: {
    position: 'relative',
    height: 200,
  },
  restaurantImage: {
    width: '100%',
    height: '100%',
  },
  cuisineBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  cuisineText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '500',
  },
  content: {
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  budgetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  budgetText: {
    fontSize: 14,
    color: '#6b7280',
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 12,
    lineHeight: 20,
  },
  infoRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  infoText: {
    fontSize: 14,
    color: '#6b7280',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    height: 28,
    backgroundColor: '#f3f4f6',
  },
  tagText: {
    fontSize: 12,
    color: '#374151',
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  socialActions: {
    flexDirection: 'row',
    gap: 16,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  socialText: {
    fontSize: 14,
    color: '#6b7280',
  },
  viewButton: {
    borderRadius: 8,
  },
  viewButtonContent: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
});