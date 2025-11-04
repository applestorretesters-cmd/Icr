import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
const stories = [
  {src: require(''),txt: ''}
]
const InstaUi = () => {
  return (
    <View style={styles.cont}>
      <View style={[styles.rowCont,{margin:15}]}>
        <View>
          <Ionicons name='chevron-back' size={25}/>
        </View>
        <View style={[styles.rowCont,{alignItems: 'center'}]}>
          <Text style={styles.txt}>CodeFive</Text>
          <FontAwesome name='check-circle' size={20} color='#3597F0'/>
        </View>
        <View style={styles.rowCont}>
          <FontAwesome name='bell-o' size={25} />
          <Entypo name='dots-three-horizontal' size={25}/>
        </View>
      </View>
      <View style={[styles.rowCont,{margin:15,alignItems: 'center'}]}>
        <View>
          <Image source={require('../assets/images/inst1.png')} style={styles.img} resizeMode='contain'/>
        </View>
        <View style={styles.rowCont}>
          <View>
            <Text style={styles.txt1}>Posts</Text>
             <Text style={styles.txt1}>100</Text>
          </View>
          <View>
            <Text style={styles.txt1}>Followers</Text>
             <Text style={styles.txt1}>100K</Text>
          </View>
           <View>
            <Text style={styles.txt1}>Following</Text>
             <Text style={styles.txt1}>15</Text>
          </View>

        </View>

      </View>
      <View style={{margin:15}}>
        <Text style={styles.txt1}>Description</Text>
             <Text style={styles.txt1}>Your Bio</Text>
      </View>
      <View style={[styles.rowCont,{margin: 10}]}>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.txt2}>Contact</Text>
        </TouchableOpacity>
         <TouchableOpacity style={styles.btn}>
          <Text style={styles.txt2}>Message</Text>
        </TouchableOpacity>
         <TouchableOpacity style={styles.btn}>
          <Text style={styles.txt2}>Share</Text>
        </TouchableOpacity>
         <TouchableOpacity style={styles.btn}>
          <FontAwesome name='user-plus' size={20} color='white' />
        </TouchableOpacity>
<View>

</View>
      </View>
    </View>
  )
}

export default InstaUi

const styles = StyleSheet.create({
  cont: {flex:1,backgroundColor: 'white'},
  rowCont: {flexDirection: 'row',justifyContent: 'space-between'},
  txt: {fontFamily: 'PlayfairDisplay-Regular',fontSize: 18,marginRight: 5},
  txt1: {fontSize: 18,marginLeft:5},
  img: {height: 86,width: 86},
  btn: {borderRadius: 15,padding:10,backgroundColor: '#3597F0'},
   txt2: {fontSize: 18,color: 'white'},
})