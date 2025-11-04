import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from './HomeScreen';
import Cart from './Cart';
import ProfileScreen from './ProfileScreen';
import Entypo from 'react-native-vector-icons/Entypo'
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
const BottomTabs = () => {
    const Bottom = createBottomTabNavigator();
  return (
    <Bottom.Navigator screenOptions={{headerShown: false,tabBarShowLabel:true,tabBarLabelPosition:'beside-icon',tabBarLabelStyle:{fontSize:12,color: 'black',fontFamily: 'Poppins-Medium',borderRadius:20},tabBarActiveTintColor: '#D61355',tabBarInactiveTintColor: 'pink',tabBarActiveBackgroundColor: '#FFDFDF',}}>
        <Bottom.Screen name='Home' component={HomeScreen} options={{
            tabBarIcon: ()=>(
             <Entypo name='home' size={25} color='red'/>
            )
        }}/>
        <Bottom.Screen name='Cart' component={Cart} options={{
            tabBarIcon: ()=>(
             <FontAwesome6 name='cart-plus' size={25} color='red'/>
            )
        }} />
         <Bottom.Screen name='Profile' component={ProfileScreen} options={{
            tabBarIcon: ()=>(
             <FontAwesome name='user' size={25} color='red'/>
            )
        }} />

    </Bottom.Navigator>
  )
}

export default BottomTabs

const styles = StyleSheet.create({})