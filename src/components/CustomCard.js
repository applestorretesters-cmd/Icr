import { StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'


const CustomCard = (props) => {
  return (
     
           <View style={{backgroundColor: props.bgColor,borderColor:props.bordColor,paddingHorizontal:5,paddingVertical:15,borderWidth:1,borderRadius:20,alignItems: 'center',width:'45%'}}>
     <Image source={props.source} style={{height: 100,width:100}} resizeMode='contain'/>
     <Text style={{fontSize: 18,fontWeight: 'bold',textAlign:'center'}}>{props.title}</Text>
    </View>
 

  )
  
}

export default CustomCard

const styles = StyleSheet.create({})