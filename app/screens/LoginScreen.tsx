import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import {useRouter } from 'expo-router'; 

export default function LoginScreen() {
 const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput placeholder="Email" placeholderTextColor="black"  style={styles.input} />
      <TextInput placeholder="Password" placeholderTextColor="black" secureTextEntry style={styles.input} />

      <Button 
      title="Login" 
      onPress={() => { 
        router.replace('/screens/ServicesScreen');
      }} 
      />
      
      <Text
        style={styles.link}
        onPress={() => router.push('/screens/RegisterScreen')}
      >
        Don’t have an account? Register
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'white', },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
   
  },
  
  link: { marginTop: 15, textAlign: 'center', color: 'blue' }
});