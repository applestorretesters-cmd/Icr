import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign'
import Feather from 'react-native-vector-icons/Feather'
import { useNavigation, useRoute } from '@react-navigation/native'
import AsyncStorage from '@react-native-async-storage/async-storage'
const AddContacts = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const {updatedData} = route.params || {};
    const [isActive,setIsActive] =  useState(false);
    const [firstName,setFirstName] =  useState('');
    const [lastName,setLastName] = useState('');
    const [phone,setPhone] = useState('');
    const [contacts,setContacts] = useState(updatedData || []);
    const {editdata} = route.params || {};
    useEffect(()=>{
     if(editdata){
      setFirstName(editdata.firstName)
      setLastName(editdata.lastName)
      setPhone(editdata.phone)
     }
    },[editdata])
    const SaveContact = async (firstName,lastName,phone) => {
      if (!firstName || !lastName || !phone){
        Alert.alert('Fill All Fields')
      } else if (phone.length < 11){
      Alert.alert('Please add 11 Numbers')
      } 
          try {
            const stored = await AsyncStorage.getItem('@Contacts');
            const parsedOld = JSON.parse(stored) || [];
            let updatedList;
            if(editdata){
              updatedList = parsedOld.map(item => 
                item.id === editdata.id
                ? {...item,firstName,lastName,phone} : item
              );
            }
           
          
          else {
        const newContact = {id: (contacts.length+1),firstName,lastName,phone}
        //...contacts previous contacts , newly added contact 
        const updatedList = [...contacts,newContact] }
      
        await AsyncStorage.setItem('@Contacts',JSON.stringify(updatedList))
         
         setContacts(updatedList);
        
        navigation.replace('ContactList', {data: updatedList})
         }

           catch (error) {
            console.log('Error Setting Data',error);
            
          }
         
      }

    

    
  return (
    <View style={styles.main}>
     <View style={styles.row}>
         <TouchableOpacity onPress={()=>navigation.replace('ContactList', {data: contacts})}>
      <AntDesign name='close' size={27} color= 'black'/>
      </TouchableOpacity>
      <View>
        
        <Text style={styles.txt}>
          {editdata ? 'Edit Contact' :
          'Create New Contact' }</Text>
      </View>
      <TouchableOpacity onPress={()=>SaveContact(firstName,lastName,phone)} >
      <AntDesign name='save' size={27} color='grey' />
      </TouchableOpacity>
     </View>
     <View style={styles.row}>
        <View style={{flex:0.2}}>
        <Feather name='user' size={27} color='grey' />
        </View>
        <View style={{flex:0.8}}>
        <TextInput placeholder='First Name' placeholderTextColor={'grey'} value={firstName} style={[styles.input,isActive === 'first' && {borderBottomColor: 'blue'}]} onChangeText={setFirstName} onFocus={()=>setIsActive('first')} onBlur={()=>setIsActive(false)} keyboardType='default' />
        </View>
     </View>
      <View style={styles.row}>
        <View style={{flex:0.2}}>
        {/* <Feather name='user' size={27} color='grey' /> */}
        </View>
        <View style={{flex:0.8}}>
        <TextInput placeholder='Last Name' value={lastName} placeholderTextColor={'grey'} style={[styles.input,isActive === 'second' && {borderBottomColor: 'blue'}]} onChangeText={setLastName}  onFocus={()=>setIsActive('second')} onBlur={()=>setIsActive(false)} keyboardType='default' />
        </View>
     </View>
      <View style={styles.row}>
        <View style={{flex:0.2}}>
        <Feather name='phone' size={27} color='grey' />
        </View>
        <View style={{flex:0.8}}>
        <TextInput placeholder='Phone' value={phone} onChangeText={setPhone} placeholderTextColor={'grey'} style={[styles.input,isActive === 'third' && {borderBottomColor: 'blue'}]} onFocus={()=>setIsActive('third')} onBlur={()=>setIsActive(false)} keyboardType='number-pad' />
        </View>
     </View>
    </View>
  )
}

export default AddContacts

const styles = StyleSheet.create({
    main: {flex: 1, backgroundColor: 'white'},
    row: {flexDirection: 'row',justifyContent: 'space-between',alignItems:'center', margin: 15,},
    txt: {fontSize: 20,fontFamily: 'Poppins-SemiBold',textAlign: 'left'},
    input: {borderBottomWidth:1,fontSize:16,borderBottomColor: 'grey',color: 'black'}
})