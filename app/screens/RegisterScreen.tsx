import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import {useRouter } from 'expo-router'; 
export default function RegisterScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput placeholder="Name" placeholderTextColor="black" style={styles.input} />
      <TextInput placeholder="Email" placeholderTextColor="black" style={styles.input} />
      <TextInput placeholder="Password" placeholderTextColor="black" secureTextEntry style={styles.input} />

      <Button title="Create Account" onPress={() => { 
        router.replace('/screens/ServicesScreen');
        alert('Registered');
      }} />


      <Text
        style={styles.link}
        onPress={() => router.push('/screens/LoginScreen')}
      >
        Already have an account? Login
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20,  backgroundColor: 'white', },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center', color:'blue', },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
    color: 'black',
  },
  link: { marginTop: 15, textAlign: 'center', color: 'blue' }
});