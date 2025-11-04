import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Falt = () => {
    const dataList = ["Tomato","Onion","Spices","Garlic","Ketchup"]   

    const ShowList = (item) => {
      return(
        <View style={{backgroundColor: 'pink'}}>
            <Text>{item}</Text>
        </View>
      )  
    }
  return (
    <View style={{flex:1}}>
     <Text style={{fontSize:18,color: 'red'}}>My SuperMarket List of items to buy</Text>
     <FlatList  data={dataList} renderItem={({item})=>ShowList(item)} />
    </View>
  )
}

export default Falt

const styles = StyleSheet.create({})