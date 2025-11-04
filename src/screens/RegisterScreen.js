import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'

const RegisterScreen = () => {
  return (
    <View style={{flex:1 , backgroundColor: 'white'}}>
    
   <View style={{flex: 0.2,justifyContent: 'center'}}>
      <Text style={{fontSize: 22,fontWeight: 'bold', textAlign: 'center',marginTop:10}}>Lets Get Started!</Text>
        <Text style={{fontSize: 14,marginTop:10, textAlign: 'center'}}>Create an account to get all features</Text>
        </View>
        <View style={{flex:0.8,justifyContent: 'center'}}>

        <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',marginVertical:10,marginHorizontal:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 20,width: 20,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/people.png')} />
        <TextInput 
        placeholder='First Name'
        placeholderTextColor={'black'}
        style={{fontSize: 16,paddingHorizontal: 10}}
        keyboardType='email-address'
        />
        </View>
         <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',marginVertical:10,marginHorizontal:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 22,width: 22,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/lock.png')} />
        <TextInput 
        placeholder='Last Name'
        placeholderTextColor={'black'}
        style={{fontSize: 16,paddingHorizontal: 10}}
        keyboardType='default'
        />
        </View>
        <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',marginVertical:10,marginHorizontal:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 20,width: 20,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/people.png')} />
        <TextInput 
        placeholder='Username'
        placeholderTextColor={'black'}
        style={{fontSize: 16,paddingHorizontal: 10}}
        keyboardType='email-address'
        />
        </View>
         <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',marginVertical:10,marginHorizontal:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 22,width: 22,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/lock.png')} />
        <TextInput 
        placeholder='Email'
        placeholderTextColor={'black'}
        style={{fontSize: 16,paddingHorizontal: 10}}
        keyboardType='email-address'
        />
        </View>
        <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',marginVertical:10,marginHorizontal:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 20,width: 20,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/people.png')} />
        <TextInput 
        placeholder='Password'
        placeholderTextColor={'black'}
        style={{fontSize: 16,paddingHorizontal: 10}}
        keyboardType='default'
         secureTextEntry={true}
        />
        </View>
         <View  style={{flexDirection:'row',backgroundColor:'#F2F2F2',margin:15,borderRadius: 5,paddingVertical:5,paddingHorizontal:15,alignItems: 'center',}}>
            <Image style={{height: 22,width: 22,paddingHorizontal:10}} resizeMode='contain' source={require('../assets/images/lock.png')} />
        <TextInput 
        placeholder='Confirm Password'
        placeholderTextColor={'black'}
        style={{fontSize: 16,paddingHorizontal: 10}}
        keyboardType='default'
         secureTextEntry={true}
        />
        </View>

        <View style={{alignItems: 'center'}}>
        <TouchableOpacity style={{padding:10,width:'50%',backgroundColor: '#769DAD',borderRadius:5,margin: 10}}>
           <Text style={{fontSize: 16,fontWeight:'bold',marginVertical:5, textAlign: 'center',color: 'white'}}>Create</Text>
        </TouchableOpacity>
        </View>
       
       
        <TouchableOpacity >
          <View style={{flexDirection: 'row',justifyContent: 'center',margin: 15}}>
            <Text style={{fontSize: 14,textAlign: 'center'}} >Already have an account? </Text>
            <Text style={{fontSize: 15,fontWeight: 'bold',textAlign: 'center'}} >Log In </Text>
            </View>
        </TouchableOpacity>
    </View>
      
    </View>
  )
}

export default RegisterScreen

const styles = StyleSheet.create({})