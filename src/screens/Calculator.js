import { StyleSheet, Text, TextInput, View ,Button, TouchableOpacity} from 'react-native'
import React, { useState } from 'react'

const Calculator = () => {
    const [num1,setNum1] = useState(0);
    const [num2,setNum2] = useState(0);
    const [result,setResult] = useState(0);

    const Add = () => {
        setResult(num1+num2);
    }
    const Subtract = () => {
        setResult(num1-num2);
    }
    const Multiply = () => {
        setResult(num1*num2);
    }
    const Divide = () => {
        setResult(num1/num2);
    }

  return (
    <View style={styles.container1}>
        <View style={styles.container2}>
            <Text style={{fontSize: 20,fontWeight: 'bold'}}>Calculator</Text>
        </View>
        <TextInput 
        placeholder='Enter First Number'
        keyboardType='number-pad'
        onChangeText={(input1)=>setNum1(Number(input1))}
        style={styles.input}
        placeholderTextColor={'black'}
        />
        <TextInput 
        placeholder='Enter Second Number'
        placeholderTextColor={'black'}
        keyboardType='number-pad'
        onChangeText={(input2)=>setNum2(Number(input2))}
        style={styles.input}
        />
        <View style={styles.rowCon}>
     <TouchableOpacity style={styles.btn} onPress={Add}>
        <Text style={styles.txt}>Add</Text>
     </TouchableOpacity>
     <TouchableOpacity style={styles.btn} onPress={Subtract}>
        <Text style={styles.txt}>Subtract</Text>
     </TouchableOpacity>
     <TouchableOpacity style={styles.btn} onPress={Multiply}>
        <Text style={styles.txt}>Multiply</Text>
     </TouchableOpacity>
     <TouchableOpacity style={styles.btn} onPress={Divide}>
        <Text style={styles.txt}>Divide</Text>
     </TouchableOpacity>
     </View>
     <View style={{justifyContent: 'center',alignItems: 'center'}}>
      <Text style={styles.txt2}>Result: {result}</Text>
      </View>
    </View>
  )
}

export default Calculator

const styles = StyleSheet.create({
    container1: {flex:1,backgroundColor: 'white'},
    container2: {flex:0.4,justifyContent: 'center',alignItems: 'center'},
    input: {color: 'black',fontSize: 16,borderRadius: 20,borderColor: 'black',borderWidth: 1,padding: 10,margin: 15},
    btn: {borderRadius: 20,borderColor: 'black',borderWidth: 1,padding: 10,backgroundColor: 'green'},
    txt: {color: 'white',fontSize: 18,textAlign: 'center'},
    txt2: {color: 'black',fontSize: 20,fontWeight: 'bold'},
    rowCon: {flexDirection: 'row',justifyContent: 'space-between',margin:10}
})