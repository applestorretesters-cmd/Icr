import { FlatList, Image, ImageBackground, TextInput, StyleSheet, Text, TouchableOpacity, View, ScrollView } from 'react-native'
import React, { useState } from 'react'
import Entypo from 'react-native-vector-icons/Entypo'
import LinearGradient from 'react-native-linear-gradient'
import { useNavigation } from '@react-navigation/native'
import Modal from 'react-native-modal'
import Feather from 'react-native-vector-icons/Feather'
import CustomButton from '../components/CustomButton'
import HeaderBtn from '../components/HeaderBtn'
const Cart = () => {
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false)
  const [counter, setCounter] = useState(0)
  const data = [
    { id: 1, img: require('../assets/images/mn1.png'), title: 'Pizza Slice', desc: 'Burger Factory Ltd', price: '$20', num: counter },
    { id: 2, img: require('../assets/images/mn2.png'), title: 'Kababs', desc: 'Burger Factory Ltd', price: '$15', num: counter },
    { id: 3, img: require('../assets/images/mn3.png'), title: 'Chicken Burger', desc: 'Burger Factory Ltd', price: '$18', num: counter }
  ]
  const Add = () => {
    setCounter(counter + 1)
  }
  const Subtract = () => {
    setCounter(counter - 1)
  }
  return (
    <View style={styles.cont}>
      <HeaderBtn nme='chevron-back' />
      <ScrollView style={{flex:1}}>
      <Text style={styles.txt}>Order Details</Text>
      <View>
        <FlatList
          data={data}
          renderItem={({ item }) => (
            <View style={styles.lst}>
              <Image source={item.img} style={{ width: 62, height: 62 }} />
              <View style={{ flex: 0.6, marginHorizontal: 10 }}>
                <Text style={[styles.txte, { fontFamily: 'Poppins-Bold' }]}>{item.title}</Text>
                <Text style={[styles.txte, { color: 'grey' }]}>{item.desc}</Text>
                <Text style={[styles.txte, { fontFamily: 'Poppins-Bold', color: '#D61355' }]}>{item.price}</Text>
              </View>
              <View style={{ flex: 0.3, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <TouchableOpacity style={styles.bgg} onPress={Subtract}>
                  <Entypo name='minus' size={24} color='red' />
                </TouchableOpacity>
                <Text style={[styles.txte, { fontFamily: 'Poppins-Bold' }]}>{item.num}</Text>
                <TouchableOpacity style={[styles.bgg, { backgroundColor: 'red' }]} onPress={Add}>
                  <Entypo name='plus' size={24} color='white' />
                </TouchableOpacity>

              </View>
            </View>
          )}
        />
      </View>
      <LinearGradient colors={['#D61355', '#FF0000']} style={styles.linearGradient} >
        <Image source={require('../assets/images/grp1.png')} style={{ position: 'absolute', height: '100%', width: '100%', opacity: 0.3 }} resizeMode='cover' />
        <View style={styles.rowV}>
          <Text style={[styles.txte, { color: 'white', fontSize: 16, }]}>Sub-total </Text>
          <Text style={[styles.txte, { color: 'white', fontSize: 16, }]}>$100</Text>
        </View>
        <View style={styles.rowV}>
          <Text style={[styles.txte, { color: 'white', fontSize: 16, }]}>Delivery Charge </Text>
          <Text style={[styles.txte, { color: 'white', fontSize: 16, }]}>$20</Text>
        </View>
        <View style={styles.rowV}>
          <Text style={[styles.txte, { color: 'white', fontSize: 16, }]}>Discount</Text>
          <Text style={[styles.txte, { color: 'white', fontSize: 16, }]}>$50</Text>
        </View>
        <View style={styles.rowV}>
          <Text style={[styles.txtd, { color: 'white', }]}>Total</Text>
          <Text style={[styles.txtd, { color: 'white', }]}>$150</Text>
        </View>
        <TouchableOpacity onPress={() => setModalVisible(true)} style={{ borderRadius: 10, backgroundColor: 'white', marginVertical: 15 }}>
          <Text style={[styles.txtd, { color: 'red', fontFamily: 'Poppins-SemiBold', textAlign: 'center', fontSize: 18 }]}>Place My Order</Text>
        </TouchableOpacity>
      </LinearGradient>
      <Modal isVisible={modalVisible} animationIn={'bounce'} hasBackdrop={true} backdropOpacity={0.7} onBackdropPress={() => setModalVisible(false)}>
        <View style={{ flex: 1, backgroundColor: 'white' }}>
          <View style={{ flex: 0.3 }}>
            <Image source={require('../assets/images/pattern.png')} style={{ height: 300, width: '100%', position: 'absolute', opacity: 0.5 }} resizeMode='cover' />
          </View>
          <View style={{ flex: 0.4, justifyContent: 'center', alignItems: 'center' }}>
            <ImageBackground source={require('../assets/images/sucs1.png')} style={{ height: 100, width: 100, marginTop: 20 }} resizeMode='contain'>
              <Image source={require('../assets/images/sucs.png')} style={{ height: 120, width: 120, marginTop: 20 }} resizeMode='contain' />
            </ImageBackground>
            <Text style={[styles.txt, { textAlign: 'center' }]}>Thank You! Order Completed</Text>
            <Text style={[styles.txte, { textAlign: 'center', color: 'grey' }]}>Please rate your driver</Text>
            <Image source={require('../assets/images/stric.png')} style={{ height: 70, width: 200 }} resizeMode='contain' />
          </View>
          <View style={{ flex: 0.2 }}>
            <View style={styles.input}>
              <Feather name='edit' color='#FF0000' size={25} />
              <TextInput placeholder='Leave Feedback' style={{color: 'black'}} placeholderTextColor={'#00000080'} keyboardType='default' />
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', margin: 10 }}>
              <View style={{ flex: 0.6 }}>
                <CustomButton title='Submit' prs={() => setModalVisible(false)} />
              </View>
              <View style={{ flex: 0.4 }}>
                <TouchableOpacity style={{ borderRadius: 7, backgroundColor: 'white', borderWidth: 1, elevation: 5 }} onPress={() => setModalVisible(false)} >
                  <Text style={[styles.txtd, { textAlign: 'center', color: 'red', fontFamily: 'Poppins-SemiBold', fontSize: 18 }]}>Skip</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </View>

      </Modal>
      </ScrollView>
    </View>
  )
}

export default Cart

const styles = StyleSheet.create({
  cont: { flex: 1, backgroundColor: 'white' },
  input: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', backgroundColor: 'white', elevation: 2, borderRadius: 7, paddingHorizontal: 15, paddingVertical: 5, margin: 15 },
  txt: { fontSize: 22, fontFamily: 'Poppins-Bold', marginHorizontal: 10,marging:5 },
  txtd: { fontSize: 20, fontFamily: 'Poppins-Bold', marginVertical: 10 },
  txte: { fontSize: 14, fontFamily: 'Poppins-Regular', },
  bgg: { borderRadius: 8, backgroundColor: '#FFF5EE' },
  linearGradient: { flex: 1, margin: 15, borderRadius: 7, padding: 18 },
  rowV: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  lst: { backgroundColor: 'white', borderRadius: 10, elevation: 5, flexDirection: 'row', padding: 10, margin: 15 }
})