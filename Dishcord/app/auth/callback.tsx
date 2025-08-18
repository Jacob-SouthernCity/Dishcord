import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useLocalSearchParams } from 'expo-router';

export default function AuthCallbackScreen() {
  const params = useLocalSearchParams();

  useEffect(() => {
    console.log('Auth callback params:', params);
  }, [params]);

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Auth callback
      </Text>
      <Text variant="bodyLarge">Processing authentication...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    marginBottom: 16,
  },
});
