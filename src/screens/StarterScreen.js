import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const StarterScreen = () => {
  return (
    <View style={{flex:1,backgroundColor: 'white',alignItems: 'center'}}>
    <Image source={require('../assets/images/start.png')} style={{height: '65%',width: '100%',margin:10}} resizeMode='contain'/>
    <Text style={{fontSize:24,fontWeight: 'bold',margin: 10}}>Lorem Ipsum</Text>
    <Text style={{fontSize:18,margin: 10,textAlign: 'center'}}>Lorem Ipsum is a dummy text {'\n'} used as placeholder</Text>
    </View>
  )
}

export default StarterScreen

const styles = StyleSheet.create({})