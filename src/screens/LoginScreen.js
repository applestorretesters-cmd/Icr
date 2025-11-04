import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'

const LoginScreen = () => {
  return (
    <View style={styles.container}>
    <View style={styles.imgcont}>
        <Image source={require('../assets/images/logo.png')} resizeMode='contain' style={{height: 61,width: 209,marginTop:15}}/>
      
    </View>
    <View style={{flex:0.8 }}>
      <Text style={styles.txt1}>Welcome Back!</Text>
        <Text style={styles.txt2}>Login to existing account</Text>
        <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',margin:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 20,width: 20,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/people.png')} />
        <TextInput 
        placeholder='Username'
        placeholderTextColor={'black'}
        style={styles.input}
        keyboardType='email-address'
        />
        </View>
         <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',margin:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 22,width: 22,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/lock.png')} />
        <TextInput 
        placeholder='Password'
        placeholderTextColor={'black'}
        style={styles.input}
        keyboardType='default'
        secureTextEntry={true}
        />
        </View>
        <TouchableOpacity>
           <Text style={{fontSize: 15,marginHorizontal: 15,marginVertical:5, textAlign: 'right'}}>Forgot Password?</Text>
        </TouchableOpacity>
        <View style={{alignItems: 'center'}}>
        <TouchableOpacity style={{padding:10,width:'50%',backgroundColor: '#769DAD',borderRadius:5,margin: 10}}>
           <Text style={{fontSize: 16,fontWeight:'bold',marginVertical:5, textAlign: 'center',color: 'white'}}>Log In</Text>
        </TouchableOpacity>
        </View>
        <View style={{margin:10}}>
         <Text style={{fontSize: 14,marginVertical:5, textAlign: 'center',}}>Or Sign Up using</Text>
        </View>
        <View style={{flexDirection: 'row',justifyContent:'center',justifyContent:'space-evenly',margin:10}}>
          <TouchableOpacity>
            <Image style={{height: 40,width: 40,}} resizeMode='contain' source={require('../assets/images/fb.png')} />
        </TouchableOpacity>
         <TouchableOpacity>
            <Image style={{height: 40,width: 40,}} resizeMode='contain' source={require('../assets/images/google.png')} />
        </TouchableOpacity>
         <TouchableOpacity>
            <Image style={{height: 40,width: 40,}} resizeMode='contain' source={require('../assets/images/apple.png')} />
        </TouchableOpacity>

        </View>
        <TouchableOpacity >
          <View style={{flexDirection: 'row',justifyContent: 'center',margin: 15}}>
            <Text style={{fontSize: 14,textAlign: 'center'}} >Don't have an account? </Text>
            <Text style={{fontSize: 15,fontWeight: 'bold',textAlign: 'center'}} >Sign Up</Text>
            </View>
        </TouchableOpacity>
    
        </View>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
  container: {flex:1 , backgroundColor: 'white'},
  imgcont: {flex:0.2,alignItems: 'center',justifyContent: 'center'},
  txt1: {fontSize: 22,fontWeight: 'bold', textAlign: 'center'},
  txt2: {fontSize: 16,margin: 15 , textAlign: 'center'},
  input: {fontSize: 16,paddingHorizontal: 10,color: 'black'}
  
})