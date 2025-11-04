import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import HeaderBtn from '../components/HeaderBtn'
import Feather from 'react-native-vector-icons/Feather'
const ProfileScreen = () => {
  return (
    <View style={styles.main}>
      {/* <View style={{flex:0.3}}>
      <Image source={require('../assets/images/ptrn2.png')} style={styles.img} />
      </View> */}
      <View style={styles.rowV}>
       <HeaderBtn nme='chevron-back'/>
       <HeaderBtn nme='notifications'/>
      </View>
      <Text style={styles.txt}>Profile</Text>
      <View style={{alignItems: 'center'}}>
        <TouchableOpacity style={styles.tchd}>
        <Image source={require('../assets/images/pfl.png')} style={{height: 80,width:80}} resizeMode='contain' />
       <View style={{backgroundColor: 'red',borderRadius: 15,padding:5,alignSelf: 'baseline',position: 'absolute',bottom:5,right:5}}>
        <Feather name='edit-2' size={18} color='white' />
        </View>
     </TouchableOpacity>
     
      </View>
      <Text style={[styles.txt,{fontSize:18}]}>Personal Info</Text>
      <View style={styles.myV}>
        <View style={styles.rowV}>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-Regular'}]} >Your name</Text>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-SemiBold'}]}>Joyce Johnson</Text>
        </View>
         <View style={styles.rowV}>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-Regular'}]} >Occupation</Text>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-SemiBold'}]}>Manager</Text>
        </View>
         <View style={styles.rowV}>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-Regular'}]} >Employer</Text>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-SemiBold'}]}>Food Couriers</Text>
        </View>
        <View style={styles.rowV}>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-Regular'}]} >Nigeria</Text>
          <Text style={[styles.txt,{fontSize:14,fontFamily: 'Poppins-SemiBold'}]}>Food Couriers</Text>
        </View>
      </View>
    
        
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({
  main: {flex: 1,backgroundColor: 'white'},
  txt: {fontSize:25,fontFamily: 'Poppins-Bold',margin: 15},
  img: {height: '100%',width: '100%',resizeMode: 'contain',opacity: 0.3},
  rowV: {flexDirection: 'row',justifyContent: 'space-between',},
  tchd: {backgroundColor: '#FFDFDF',borderRadius:50,padding:10},
  myV: {borderRadius:10,backgroundColor: 'white',borderColor: '#F6F6F6',borderWidth:1,margin:15,padding:10}
})