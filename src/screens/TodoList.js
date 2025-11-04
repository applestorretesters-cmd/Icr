import { StyleSheet, Text, View,TextInput, FlatList, TouchableOpacity, ImageBackground } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import AsyncStorage from '@react-native-async-storage/async-storage'
const TodoList = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const {data} = route.params || {};
    const [search,setSearch] = useState('')
    const [updated,setUpdated] =  useState([])
    useEffect(()=>{
     GetStoredData();
    },[])
    const GetStoredData = async () => {
      try {
         const getData = await AsyncStorage.getItem('@Tasks')
         const parsedData =  JSON.parse(getData)
         setUpdated(parsedData || [])
      } catch (error) {
        console.log('Error',error);
        
      }
    }
     const DeleteItem = async (item) => {
     const deletedItem = updated.filter((pressedItem) => pressedItem.id !== item)
   try {
    AsyncStorage.setItem('@Tasks',JSON.stringify(deletedItem))
   } catch (error) {
    console.log('Error Setting Deleted Data',error);
    
   }
     setUpdated(deletedItem)
    }


    const ShowList = ({item}) => (
        <View style={styles.row1}>
            <View style={{flex:0.8}}>
            <Text style={styles.txt1}>Task: {item.title}</Text>
             <Text style={styles.txt1}>Date: {item.date}</Text>
             <Text style={styles.txt1}>Time: {item.time}</Text>
             </View>
             <View style={{flex:0.2}}>
               <TouchableOpacity onPress={()=>DeleteItem(item.id)}>
                <MaterialIcons name='delete-outline' size={27} color= 'red' />
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>navigation.navigate('AddTodo',{editeddata: item})}>
                <MaterialIcons name='edit' size={27} color= 'green' />
              </TouchableOpacity>
              </View>
        </View>
    )
  return (
    <View style={styles.main}>
        <ImageBackground style={{flex:1}} source={require('../assets/images/mybg.jpg')} resizeMode='cover'>
     <Text style={[styles.txt,{color: 'purple'}]}>Your Tasks</Text>
     <View style={styles.row}>
        <View style={{flex:0.1}}>
        <EvilIcons name='search' size={27} color='grey' />
        </View>
        <View style={{flex:0.9}}>
     <TextInput style={styles.input} placeholder='Search' value={search} placeholderTextColor={'rgba(40, 40, 40, 1)'} onChangeText={setSearch}/>
    </View>
     </View>
     <FlatList data={updated.filter(item => item.title.toLowerCase().includes(search.toLowerCase()))} renderItem={(item)=>ShowList(item)} />
        <TouchableOpacity style={{backgroundColor: 'purple',borderRadius:20,margin:15}} onPress={()=>navigation.navigate('AddTodo',{updatedData: updated})}>
            <Text style={[styles.txt,{color: 'white',fontSize:18}]}>Add New Task</Text>
        </TouchableOpacity>
        </ImageBackground>
    </View>
  )
}

export default TodoList;

const styles = StyleSheet.create({
    main: {flex:1},
     txt: {fontSize: 20,fontFamily: 'Poppins-SemiBold',textAlign: 'center',margin:15,color: 'black'},
        txt1: {fontSize: 16,fontFamily: 'Poppins-SemiBold',color: 'black',margin:5},
     input: {fontSize:16,color: 'black',fontFamily: 'Poppins-Regular'},
      row: {flexDirection: 'row',justifyContent: 'space-between',alignItems:'center', margin: 15,borderRadius: 10,backgroundColor: 'rgba(253, 248, 248, 1)',padding:5},
      row1: {flexDirection: 'row',justifyContent: 'space-between',alignItems:'center', margin: 15,backgroundColor: 'white',padding:5,borderRadius:7,elevation:5},
    })