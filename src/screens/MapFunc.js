import { FlatList, Image, StyleSheet, Text, TextInput, TouchableOpacity, View ,ScrollView} from 'react-native'
import React from 'react'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import Entypo from 'react-native-vector-icons/Entypo'

const MapFunc = () => {
  const categories=[
    {
      id:1,
      name: "All"
    },
     {
      id:2,
      name: "Combos"
    },
     {
      id:3,
      name: "Sliders"
    },
     {
      id:3,
      name: "Classes"
    },
     {
      id:4,
      name: "Sections"
    }
  ];

  const burgers=[
    {id:1, img: require('../assets/images/img3.png'),title: "Cheeseburger",restaurant: "Wendy's Burger",reviews: "4.9"},
    {id:2, img: require('../assets/images/img4.png'),title: "Hamburger",restaurant: "Veggie's Burger",reviews: "4.8"},
    {id:3, img: require('../assets/images/img5.png'),title: "Sarachaburger",restaurant: "Chicken Burger",reviews: "4.7"},
    {id:4, img: require('../assets/images/img6.png'),title: "Crunchburger",restaurant: "Fried Burger",reviews: "4.6"},
      {id:5, img: require('../assets/images/img6.png'),title: "Crunchburger",restaurant: "Fried Burger",reviews: "4.6"},
        {id:6, img: require('../assets/images/img6.png'),title: "Crunchburger",restaurant: "Fried Burger",reviews: "4.6"}


  ]
  return (
    <View style={{flex:1,backgroundColor: 'white'}}>
       <View style={{flexDirection: 'row',justifyContent: 'space-between',margin:15,alignItems:'center'}}>
        <View>
            <Image source={require('../assets/images/img1.png')} style={{height:60,width:128}} resizeMode='contain'/>
            <Text style={{fontSize:18,color: '#6A6A6A'}}>Order your favorite food!</Text>
        </View>
        <View>
                <Image source={require('../assets/images/img2.png')} style={{height:72,width:105}} resizeMode='contain'/>
        </View>
       </View>
       <View style={{flexDirection: 'row',alignItems: 'center',justifyContent: 'space-between',margin:15,}}>
        <View style={{flex:0.8,flexDirection: 'row',alignItems:'center',backgroundColor: '#F3F4F6',borderRadius: 20,paddingVertical:5,paddingHorizontal:10}}>
            <FontAwesome name='search' size={20} color='black'/>
            <TextInput 
            placeholder='Search'
            placeholderTextColor={'black'}
            style={{color:'black',fontSize:18,fontWeight: '500',marginLeft:10}}
            />
            
        </View>
        <View style={{flex:0.2,alignItems:'center'}}>
          <TouchableOpacity activeOpacity={0.7} style={{backgroundColor:'#EF2A39',borderRadius:15,paddingVertical:12,paddingHorizontal:15}}>
            <FontAwesome name='sliders' size={28} color='white' />
            </TouchableOpacity>
        </View>
       </View>
       <ScrollView horizontal>
   
       
  {
   categories.length>0? categories.map((item)=>(
     <View style={{height: 70}}>   
          <View style={{ backgroundColor: '#F3F4F6', paddingVertical:10,paddingHorizontal:15, marginHorizontal: 5, borderRadius: 20, }}>
                <Text style={{ fontSize: 18, color: 'grey' }}>{item.name}</Text>
              </View>
                </View> 
    )) :
    <View>
        <Text>No List Found</Text>
    </View>

  }
 

 </ScrollView>
 <ScrollView>
     
  {
    burgers.length>0 ? burgers.map((item)=>(
        
        <View style={{ width: '42%', margin: '15', borderRadius: 20 ,backgroundColor: 'white',padding:10, elevation: 5,  }}>
              <Image source={item.img} style={{ height: 100, width: '100%' }} resizeMode="contain" />
              <Text style={{ fontSize: 16, fontWeight: 'bold' }}>{item.title}</Text>
              <Text style={{ fontSize: 16, fontWeight: '400' }}>{item.restaurant}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 5 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center',marginVertical:5 }}>
                  <Entypo name="star" size={20} color="orange" />
                  <Text>{item.reviews}</Text>
                </View>
                <Entypo name="heart-outlined" size={22} color="black" />
              </View>
            </View> 
            
    )) :
     <View>
        <Text>No List Found</Text>
    </View>
  }
 

 </ScrollView>

  

       

    </View>
  )
}

export default MapFunc;

const styles = StyleSheet.create({})