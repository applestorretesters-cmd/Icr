import { Image, StyleSheet, Text, View,ImageBackground } from 'react-native'
import React from 'react'
import LottieView from 'lottie-react-native'


const SplashScreen = () => {
  return (
    <View style={styles.cont}>
     
     <Image source={require('../assets/images/logo1.png')} style={styles.img} resizeMode='contain'/>
     <Text style={styles.txt}>Food Couriers</Text>
     
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    cont: {flex:1,backgroundColor: 'white',alignItems: 'center',justifyContent: 'center'},
    img: {height: 220,width: 330,margin:5},
    txt: {color: '#D61355',fontFamily: 'Poppins-ExtraBold',fontSize: 35},
 
})