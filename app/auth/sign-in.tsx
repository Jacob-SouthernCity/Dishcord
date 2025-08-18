import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

export default function SignInScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Welcome to Dishcord
      </Text>

      <View style={styles.buttonContainer}>
        <Button mode="contained" style={styles.button} onPress={() => {}}>
          Sign in with Email Magic Link
        </Button>

        <Button mode="outlined" style={styles.button} onPress={() => {}}>
          Sign in with Google
        </Button>

        <Button mode="outlined" style={styles.button} onPress={() => {}}>
          Sign in with Apple
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    textAlign: 'center',
    marginBottom: 40,
  },
  buttonContainer: {
    gap: 16,
  },
  button: {
    marginVertical: 4,
  },
});
