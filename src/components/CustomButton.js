import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient'
const CustomButton = (props) => {
  return (
    <View>
      <TouchableOpacity style={{margin:15}} activeOpacity={0.7} onPress={props.prs}>
        <LinearGradient
      colors={['#D61355', '#FF0000']}
      style={{borderRadius: 7,padding: 15,}}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={{color: 'white',fontWeight: 'bold',fontSize:18,textAlign: 'center',}}>{props.title}</Text>
    </LinearGradient>
        
      </TouchableOpacity>
    </View>
  )
}

export default CustomButton

const styles = StyleSheet.create({})