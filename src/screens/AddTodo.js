import { ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddTodo = () => {
      const navigation = useNavigation();
    const route = useRoute();
    const {updatedData} = route.params || {};
    const [title,setTitle] = useState('');
    const [date,setDate] = useState('');
    const [time,setTime] = useState('');
    const [notes,setNotes] =  useState('');
    const [tasks,setTasks] = useState(updatedData || []);
    
    const {editeddata} = route.params || {};
    useEffect(()=>{
     if(editeddata){
      setTitle(editeddata.title)
      setDate(editeddata.date)
      setTime(editeddata.time)
      setNotes(editeddata.notes)
     }
    },[editeddata])
   const SaveTask = async (title, date, time, notes) => {
  if (!title || !date || !time || !notes) {
    Alert.alert('Fill All Fields');
    return;
  }

  try {
    const stored = await AsyncStorage.getItem('@Tasks');
    const parsedOld = JSON.parse(stored) || [];
    let updatedList;

    if (editeddata) {
      // Update the existing task
      updatedList = parsedOld.map(item =>
        item.id === editeddata.id
          ? { ...item, title, date, time, notes }
          : item
      );
    } else {
      // Add a new task
      const newTask = {
        id: Date.now(), // Better than length + 1
        title,
        date,
        time,
        notes,
      };
      updatedList = [...parsedOld, newTask];
    }

    // Save to AsyncStorage
    await AsyncStorage.setItem('@Tasks', JSON.stringify(updatedList));

    // Update state and go back to TodoList
    setTasks(updatedList);
    navigation.replace('TodoList', { data: updatedList });

  } catch (error) {
    console.log('Error Setting Data', error);
  }
};


    

  return (
    <View style={styles.main}>
        <ImageBackground style={{flex:1}} source={require('../assets/images/mybg.jpg')} resizeMode='cover'>
       <View style={styles.row}>
        <TouchableOpacity style={styles.tched} onPress={()=>navigation.replace('TodoList', {data: tasks})}>
            <AntDesign name='close' size={25} color='black' />
        </TouchableOpacity>
      <Text style={styles.txt}>{editeddata ? 'Edit Task' : 'Add Your Task'}</Text>
      </View>
      <View style={{flex:1}}>
        <Text style={[styles.txt2,{marginHorizontal:15,}]}>Task Title</Text>
        <TextInput style={[styles.input,{marginTop:10,marginHorizontal:15,}]} keyboardType='default' placeholder='Task Title' placeholderTextColor='grey' onChangeText={setTitle} value={title}/>
        <View style={{flexDirection: 'row',justifyContent: 'space-between',margin:15}}>
            <View style={{flex: 0.5,}}>
             <Text style={styles.txt2}>Date</Text>
        <TextInput style={styles.input} placeholder='Date' keyboardType='number-pad' placeholderTextColor='grey' onChangeText={setDate}  value={date}/>
          </View>  
            <View style={{flex:0.5,marginLeft:10}}>
             <Text style={styles.txt2}>Time</Text>
        <TextInput style={styles.input} placeholder='Time' keyboardType='default' placeholderTextColor='grey' onChangeText={setTime}  value={time}/>
          </View>  
        </View>
        <Text style={[styles.txt2,{marginHorizontal:15,}]}>Notes</Text>
        <TextInput style={[styles.input,{marginTop:10,marginHorizontal:15,height:150,textAlignVertical: 'top'}]} keyboardType='default' placeholder='Notes' numberOfLines={10} multiline={true} placeholderTextColor='grey' onChangeText={setNotes} value={notes}/>
      </View>
      <View style={{marginBottom:15}}>
      <TouchableOpacity style={styles.tchd} onPress={()=>SaveTask(title,date,time,notes)}>
        <Text style={[styles.txt,{color: 'white',fontSize:20,margin:0,fontFamily: 'Poppins-Regular'}]}>Save</Text>
      </TouchableOpacity>
      </View>
      </ImageBackground>
    </View>
  )
}

export default AddTodo

const styles = StyleSheet.create({
    main: {flex:1},
    tched: {backgroundColor: 'white',padding:8,borderRadius:20,elevation:5},
    row: {flexDirection: 'row',margin:15,alignItems: 'center'},
    txt: {fontSize: 20,fontFamily: 'Poppins-Bold',textAlign: 'center',margin:15,color: 'purple'},
    txt2: {fontSize: 16,fontFamily: 'Poppins-Regular',textAlign: 'left',color: 'black',marginVertical:5,},
    tchd: {backgroundColor: 'purple',padding: 5,margin:18,borderRadius: 20,},
    input: {backgroundColor: 'white',padding:10,borderRadius:5,fontSize:16,elevation:5}
})