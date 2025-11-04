import { StyleSheet, Text, View, TextInput } from 'react-native'
import React from 'react'

const CustomInput = (props) => {
 
const styles = StyleSheet.create({
   input: {borderWidth: 1,borderColor: '#F6F6F6',marginVertical: 10,padding:10,fontSize: 16,color: 'black'},
   
})
  return (
    <TextInput
      placeholder={props.plc}
      style={styles.input}
      placeholderTextColor={'black'} 
      onChangeText={props.setVal}
      keyboardType={props.kbtyp}
      secureTextEntry={props.sctxt}
      />
  )
}

export default CustomInput

