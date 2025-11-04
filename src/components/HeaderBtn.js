import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons'
import { useNavigation } from '@react-navigation/native'
const HeaderBtn = (props) => {
    const navigation = useNavigation();
  return (
    <View style={{alignSelf: 'flex-start',marginHorizontal:10,margin:5,backgroundColor: '#FFDFDF',borderRadius:7,padding:5}}>
    <TouchableOpacity onPress={()=>navigation.goBack()} style={{}}>
      <Ionicons name={props.nme} size={25} color='red'/>
    </TouchableOpacity>
    </View>
  )
}

export default HeaderBtn

const styles = StyleSheet.create({})