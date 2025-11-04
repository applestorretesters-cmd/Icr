import { StyleSheet, Text, View ,TextInput, ScrollView} from 'react-native'
import React from 'react'
import Feather from 'react-native-vector-icons/Feather'
import CustomCard from '../components/CustomCard'
import CustomButton from '../components/CustomButton'

const CardScreenTwo = () => {
  return (
    
    <View style={{flex:1,backgroundColor: 'white'}}>
        <ScrollView>
        <View style={{margin:15}}>
        <Text style={{textAlign: 'center',fontSize: 18,fontWeight:'bold'}}>Find Products</Text>
        </View>
        <View style={{flexDirection: 'row' ,margin:15,alignItems: 'center',borderRadius: 20,backgroundColor: '#F2F3F2',paddingHorizontal:15,paddingVertical:5}}>
            <Feather name='search' size={20} color='black' />
            <TextInput 
            placeholder='Search Store'
            placeholderTextColor={'black'}
            style={{marginHorizontal: 10,fontSize: 14}}
            />

        </View>
        <View style={{flexDirection: 'row',margin: 15,justifyContent: 'space-between'}}>
          
            <CustomCard title="Fresh Fruits & Vegetables" source={require('../assets/images/burg.png')} bgColor='rgba(89,166,117,0.3)' bordColor='#53B175'/>
   
            <CustomCard title="Dairy & Eggs" source={require('../assets/images/milk.png')} bgColor="#FFF5E5" bordColor="#FFC670"/>
           
        </View>
         <View style={{flexDirection: 'row',margin: 15,justifyContent: 'space-between'}}>
          
            <CustomCard title="Cooking Oil & Ghee" source={require('../assets/images/veg.png')} bgColor="#FFEEF1" bordColor="#F0A5B2"/>
   
            <CustomCard title="Cold Drinks & Beverages" source={require('../assets/images/fue.png')} bgColor='#F1F1FF' bordColor='#B5B2F0'/>
           
        </View>
         <View style={{flexDirection: 'row',margin: 15,justifyContent: 'space-between'}}>
          
            <CustomCard title="Bakery & Snack" source={require('../assets/images/veeg.png')} bgColor='#E9F6FF' bordColor='#92D5F0'/>
   
            <CustomCard title="Meat & Fish" source={require('../assets/images/vegt.png')} bgColor='rgba(89,166,117,0.5)' bordColor='#53B175'/>
           
        </View>
        <CustomButton title='Select Multiple'/>
    </ScrollView>
    </View>
    
  )
}

export default CardScreenTwo

const styles = StyleSheet.create({})