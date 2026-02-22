import { Text, View, StyleSheet, TouchableOpacity } from 'react-native';
import {useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
    <Text style={styles.title}>SkyB Beauty</Text>
    <Text style={styles.subtitle}>Book beauty services with ease</Text>
  <View style={styles.buttonContainer}>
<TouchableOpacity
  style={styles.primaryButton}
  onPress={() =>router.push('/screens/LoginScreen')}>
    <Text style={styles.primaryText}>Login</Text>
  </TouchableOpacity>

<TouchableOpacity
style ={styles.secondaryButton}
onPress ={() =>router.push('/screens/RegisterScreen')}>
  <Text style = {styles.secondaryText}>Register</Text>
</TouchableOpacity>

  </View>
</View>
  );
  }
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      justifyContent:'center',
      alignItems:'center',
      paddingHorizontal: 24,
      backgroundColor:'white',
    },

    title: {
      fontSize: 28, 
      fontWeight: 'bold',
      marginBottom: 8,
    },
    subtitle:{
      fontSize: 16,
      color: '#667',
      marginBottom: 40,
      textAlign: 'center',
    },
    buttonContainer: {
      width: '100%',
    },

    primaryButton: {
      backgroundColor: 'white',
      padding: 14, 
      borderRadius: 8,
      marginBottom: 12,
    },
    primaryText:{
      color:'#898989', 
      textAlign: 'center',
      fontSize:16,
      fontWeight:'600',
    },
    secondaryButton:{
      borderWidth: 1,
      borderColor:'#000',
      padding: 14,
      borderRadius: 8,
    },
    secondaryText:{
      textAlign:'center',
      fontSize:16,
      fontWeight: '600',
    },

  })