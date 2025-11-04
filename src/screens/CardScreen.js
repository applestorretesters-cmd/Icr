import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AntDesign from 'react-native-vector-icons/AntDesign'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Entypo from 'react-native-vector-icons/Entypo';
import CustomButton from '../components/CustomButton';
const CardScreen = () => {
  return (
    <View style={{flex:1,backgroundColor: 'white'}}>
      <View style={{flex:0.4,backgroundColor: '#F2F3F2',borderBottomLeftRadius:25,borderBottomRightRadius:25,justifyContent:'center',alignItems: 'center'}}>
        <Image source={require('../assets/images/fru.png')} style={{height: 220,width: 220}} resizeMode='contain'/>

      </View>
      <View style={{flex:0.6}}>
      <View style={{flexDirection: 'row',justifyContent: 'space-between',margin: 15}}>
        <View>
        <Text style={{fontSize: 18,fontWeight: 'bold'}}>Natural Red Apple</Text>
        <Text style={{fontSize: 14,fontWeight: '200'}}>1Kg,Price</Text>
        </View>
        <Image source={require('../assets/images/hrt.png')} style={{height: 20,width: 20}} resizeMode='contain'/>

      </View>
      <View style={{flexDirection: 'row',justifyContent: 'space-between',margin: 15,}}>

        <View style={{flexDirection: 'row',justifyContent: 'space-evenly',flex:0.2,alignItems: 'center'}}>
          <AntDesign name='minus' size={16} color='black'/>
          <View style={{borderWidth: 1,paddingVertical:4,paddingHorizontal:10,borderRadius: 5}}>
            <Text style={{fontSize: 16}}>1</Text>
          </View>
            <AntDesign name='plus' size={16} color='black'/>
        </View>
        <View>
          <Text style={{fontSize: 18, fontWeight: 'bold'}}>$4.99</Text>
        </View>
      </View>
      <View style={{flexDirection: 'row',marginHorizontal:15,marginVertical:5, justifyContent: 'space-between'}}>
        <Text style={{fontSize: 16, fontWeight: 'bold'}}>Product Detail</Text>
      <MaterialIcons name='keyboard-arrow-down' size={27} color='black' />
      </View>
      <View style={{margin:15,}}>
      <Text style={{fontSize: 14,textAlign: 'justify'}}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, </Text>
    </View>
      <View style={{flexDirection: 'row',marginHorizontal:15,marginVertical:10, justifyContent: 'space-between'}}>
        <Text style={{fontSize: 16, fontWeight: 'bold'}}>Nutritions</Text>
        <View style={{flexDirection:'row'}}>
         <Text style={{fontSize: 16, fontWeight: '200'}}>100gr</Text>
        
      <MaterialIcons name='keyboard-arrow-right' size={27} color='black' />
       </View>
      </View>
       <View style={{flexDirection: 'row',marginHorizontal:15,marginVertical:10, justifyContent: 'space-between'}}>
        <Text style={{fontSize: 16, fontWeight: 'bold'}}>Review</Text>
        <View style={{flexDirection:'row'}}>
         <Entypo name='star' size={18} color='orange' />
         <Entypo name='star' size={18} color='orange' />
         <Entypo name='star' size={18} color='orange' />
         <Entypo name='star' size={18} color='orange' />
         <Entypo name='star' size={18} color='orange' />
        
      <MaterialIcons name='keyboard-arrow-right' size={27} color='black' />
       </View>
      </View>
      <CustomButton title='Add to Basket'/>
      </View>
    </View>
  )
}

export default CardScreen

const styles = StyleSheet.create({})