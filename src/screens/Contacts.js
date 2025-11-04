import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import CustomInput from '../components/CustomInput'
import CustomButton from '../components/CustomButton'
import AsyncStorage from '@react-native-async-storage/async-storage'
const Contacts = () => {
    //allContacts will override this array , so we dont need to initialize with array,but we are using flatlist so we have to initialize with array,oterwise it gives array
    const [contacts,setContacts] =  useState([])
    const [name,setName] = useState('')
    const [number,setNumber] = useState('')
     //stringify converts array data into string
     const StoreContacts = async () => {
     try {
        await AsyncStorage.setItem(
            'contacts',
            JSON.stringify(contacts)
        )
        
     } catch (error) {
        console.log('Error',error)
     }
     }
  const GetContacts = async () => {
    //parse converts string data into array
    try {
      const data =  await AsyncStorage.getItem('contacts')
      console.log('Data from local storage',data);
      
        setContacts(JSON.parse(contacts))

    } catch (error) {
        
    }
  }
  //delete functionality we have to delete contact through its id
      const SaveContact = (name,number) => {
        //to store an object in array bcz array accepts objects,we will make object,we add object in array in allContacts we havejust single object but when we will add multiple contacts it will store only one object so we add in array, and also it override setContacts array,in override t5he data in previous array disappears , so if you dont want to disappear data , just add spread operator it will get previous data and holds it in itself,and then merge with new array of contacts
        const allContacts = [{id: (contacts.length+1),contactName:name,phone:number}]
        //then set allContacts
        setContacts(allContacts)
        //if we dont store data in local storage , one time it will show but when app reloads it will disappear 
        StoreContacts()
    }
  return (
    <View style={{flex:1,backgroundColor: 'white'}}>
        <View style={{flex: 0.4,justifyContent: 'center',alignItems: 'center'}}>
            <Image source={require('../assets/images/logo1.png')} style={{height:300,width: 300}} resizeMode='contain' />
             </View>
             <View style={{margin:15,flex:0.2}}>
        <CustomInput plc='Enter Name' setVal={setName} kbtyp='default' sctxt={false}/>
        <CustomInput plc='Enter Phone' setVal={setNumber} kbtyp='number-pad' sctxt={false}/>
       
        <CustomButton title='Save Contact' prs={()=>SaveContact(name,number)} />
             </View>
            <View style={{flex:0.4}}>
          <FlatList data={contacts} renderItem={({item})=>(
            <View style={{backgroundColor: 'white',borderRadius: 12,elevation:5}}>
            <Text style={styles.txt}>{item.contactName}</Text>
            <Text style={styles.txt}>{item.phone}</Text>
            </View>
          )} />
          </View>
    
    </View>
  )
}

export default Contacts

const styles = StyleSheet.create({
    txt: {fontSize: 18,fontFamily: 'Poppins-SemiBold',color: 'black'}
})