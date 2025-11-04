import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Entypo from 'react-native-vector-icons/Entypo'
import EvilIcons from 'react-native-vector-icons/EvilIcons'
import Feather from 'react-native-vector-icons/Feather'
import CustomButton from '../components/CustomButton'
import { useNavigation } from '@react-navigation/native'
import HeaderBtn from '../components/HeaderBtn'
const BurgerDetail = () => {
  const navigation = useNavigation();
  return (
    <View style={{flex:1,backgroundColor: 'white'}}>
      <View style={{ position: 'absolute',  zIndex: 5 }}>
    <HeaderBtn nme='chevron-back'/>
</View>
  
      <View style={{flex:0.4,}}>
        <Image source={require('../assets/images/det.png')} style={{width: '100%',height: '100%'}} resizeMode='cover'/>
        <Image source={require('../assets/images/det.png')} />
      </View>
      <View style={{flex: 0.6,borderTopRightRadius:20,borderTopLeftRadius:20,backgroundColor: 'white',marginTop:-20}}>
      <View style={{flexDirection: 'row',justifyContent: 'space-between',margin:15}}>
        <View>
       <TouchableOpacity style={styles.bgp}>
       <Text style={{ fontSize: 16, fontFamily: 'Poppins-SemiBold', color:'#D61355' }}> Popular </Text>
       </TouchableOpacity>
</View>
<View style={{flexDirection: 'row',justifyContent: 'space-between'}}>
   <TouchableOpacity style={[styles.bgp,{borderRadius:50}]}>
       <Entypo name='location-pin' size={24} color='#D61355'/>
       </TouchableOpacity>
        <TouchableOpacity style={styles.bgp}>
      <Entypo name='heart' size={24} color='black'/>
       </TouchableOpacity>
</View>
      </View>
      <Text style={{ fontSize: 22, fontFamily: 'Poppins-SemiBold', textAlign: 'left',margin: 15 }}>Chicken Burger{'\n'} Promo Pack </Text>
      <View style={{flexDirection: 'row',alignItems: 'center',marginHorizontal: 15}}>
      <EvilIcons name='star' size={22} color='orange'/>
       <Text style={ styles.txtt}>4,8 Rating </Text>
     <Feather name='clipboard' size={22} color='red'/>
       <Text style={styles.txtt}>7000+ Orders</Text>
      </View>
      <View style={{margin:10,marginHorizontal:10,}}>
      <Text style={[styles.txtt,{color: 'black',textAlign: 'left'}]}>In a medium bowl, add ground chicken, breadcrumbs, mayonnaise, onions, parsley, garlic, paprika, salt and pepper. Use your hands to combine
Preheat grill to medium-high heat and oil the grates. Form the mixture into 4-6 equal patties </Text>
     </View>
     <CustomButton title='Add to Cart' prs={()=>navigation.navigate('Cart')}/>
      </View>
    </View>
  )
}

export default BurgerDetail

const styles = StyleSheet.create({
  txtt: { fontSize: 14, fontFamily: 'Poppins-Regular',color: 'grey', textAlign: 'center',marginHorizontal:5},
  bgp: {borderRadius:9,backgroundColor: '#FFF5EE',padding:10,justifyContent: 'center',marginHorizontal:5}
})