import React from 'react';
import { StyleSheet, View, Text, Image, TextInput, Button, TouchableOpacity } from 'react-native';


const LoginScreenOne = () => {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={require('../assets/images/prof.png')} style={styles.image} resizeMode='contain' />
      </View>
      <View style={{ alignItems: 'center', }}>
        <Text style={styles.text}>Welcome Back!</Text>
        <Text style={[styles.text, { fontWeight: '200', color: 'black' }]}>Please Login to your existing account</Text>
      </View>
      <TextInput
        placeholder='Your Email'
        placeholderTextColor={'white'}
        keyboardType='email-address'
        style={styles.input}
      />
      <TextInput
        placeholder='Your Password'
        placeholderTextColor={'white'}
        keyboardType='number-pad'
        style={styles.input}
        secureTextEntry={true}
      />
      <TouchableOpacity style={styles.button} activeOpacity={0.7}>
        <Text style={[styles.text, { textAlign: 'center' }]}>Login</Text>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 10 , zIndex:9}}>
        <TouchableOpacity style={{ backgroundColor: 'rgba(255,255,255,0.2)', flexDirection: 'row', alignItems: 'center', borderRadius: 10, }}>
          <Image source={require('../assets/images/prof.png')} style={{ height: 50, width: 50 }} />
          <Text style={{ fontSize: 16, color: 'white' }}>Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#2BC990', flexDirection: 'row', alignItems: 'center', borderRadius: 10 }}>
          <Image source={require('../assets/images/prof.png')} style={{ height: 50, width: 50 }} />
          <Text style={{ fontSize: 16, color: 'white' }}>Apple</Text>
        </TouchableOpacity>
        <TouchableOpacity style={{ backgroundColor: '#2BC990', flexDirection: 'row', alignItems: 'center', borderRadius: 10 }}>
          <Image source={require('../assets/images/prof.png')} style={{ height: 50, width: 50 }} />
          <Text style={{ fontSize: 16, color: 'white' }}>Twitter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
export default LoginScreenOne;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0171', justifyContent: 'flex-start' },
  imageContainer: { flex: 0.5, justifyContent: 'center', alignItems: 'center' },
  image: { height: 158, width: 177, },
  text: { color: '#FFFFFF', fontSize: 20, fontWeight: 'bold', padding: 10, },
  button: { backgroundColor: '#2BC990', borderRadius: 20, marginTop: 20, margin: 10, padding: 10 },
  input: { color: 'white', fontSize: 16, borderWidth: 1, borderColor: 'white', padding: 15, margin: 10, borderRadius: 20, marginTop: 20, marginBottom: 15 }
})