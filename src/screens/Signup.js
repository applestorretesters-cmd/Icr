import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import CustomInput from '../components/CustomInput'

const Signup = () => {
  return (
    <View style={{flex:1}}>
        <CustomInput plc="Enter Name"/>
         <CustomInput plc="Enter PAssword" />
          <CustomInput plc="Enter Emnail" brClr='red'/>
           <CustomInput plc="Enter Name"/>
      
    </View>
  )
}

export default Signup

const styles = StyleSheet.create({})