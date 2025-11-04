import { StyleSheet, Text, View,TextInput, FlatList, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons'
import AsyncStorage from '@react-native-async-storage/async-storage'
const ContactList = () => {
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
         const getData = await AsyncStorage.getItem('@Contacts')
         const parsedData =  JSON.parse(getData)
         setUpdated(parsedData || [])
      } catch (error) {
        console.log('Error',error);
        
      }
    }
     const DeleteItem = async (item) => {
     const deletedItem = updated.filter((pressedItem) => pressedItem.id !== item)
   try {
    AsyncStorage.setItem('@Contacts',JSON.stringify(deletedItem))
   } catch (error) {
    console.log('Error Setting Deleted Data',error);
    
   }
     setUpdated(deletedItem)
    }


    const ShowList = ({item}) => (
        <View style={styles.row1}>
            <View>
            <Text style={styles.txt1}>{item.firstName}</Text>
             <Text style={styles.txt1}>{item.lastName}</Text>
             </View>
              <Text style={styles.txt1}>{item.phone}</Text>
               <TouchableOpacity onPress={()=>DeleteItem(item.id)}>
                <MaterialIcons name='delete-outline' size={27} color= 'red' />
              </TouchableOpacity>
              <TouchableOpacity onPress={()=>navigation.navigate('AddContacts',{editdata: item})}>
                <MaterialIcons name='edit' size={27} color= 'green' />
              </TouchableOpacity>
        </View>
    )
  return (
    <View style={styles.main}>
     <Text style={styles.txt}>Contacts</Text>
     <View style={styles.row}>
        <View style={{flex:0.1}}>
        <EvilIcons name='search' size={27} color='grey' />
        </View>
        <View style={{flex:0.9}}>
     <TextInput style={styles.input} placeholder='Search' value={search} placeholderTextColor={'rgba(40, 40, 40, 1)'} onChangeText={setSearch}/>
    </View>
     </View>
     <FlatList data={updated.filter(item => item.firstName.toLowerCase().includes(search.toLowerCase()) || item.lastName.toLowerCase().includes(search.toLowerCase()) || item.phone.includes(search))} renderItem={(item)=>ShowList(item)} />
        <TouchableOpacity style={{position: 'absolute',bottom:15,right:15}} onPress={()=>navigation.navigate('AddContacts',{updatedData: updated})}>
            <MaterialIcons name='add-box' size={50} color='rgba(21, 186, 38, 1)' />
        </TouchableOpacity>
    </View>
  )
}

export default ContactList

const styles = StyleSheet.create({
    main: {flex:1,backgroundColor: 'white'},
     txt: {fontSize: 20,fontFamily: 'Poppins-SemiBold',textAlign: 'center',margin:15,color: 'black'},
        txt1: {fontSize: 18,fontFamily: 'Poppins-Regular',textAlign: 'center',color: 'black'},
     input: {fontSize:16,color: 'black',fontFamily: 'Poppins-Regular'},
      row: {flexDirection: 'row',justifyContent: 'space-between',alignItems:'center', margin: 15,borderRadius: 10,backgroundColor: 'rgba(240, 235, 235, 1)',padding:5},
      row1: {flexDirection: 'row',justifyContent: 'space-between',alignItems:'center', margin: 15,},
    })