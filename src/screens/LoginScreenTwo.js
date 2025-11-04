import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

const LoginScreenTwo = () => {
  return (
    <View>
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
  )
}

export default LoginScreenTwo

const styles = StyleSheet.create({})

