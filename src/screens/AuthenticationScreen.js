import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import AntDesign from 'react-native-vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native';
const AuthenticationScreen = () => {
  const navigation = useNavigation();
const [activeTab,setActiveTab] = useState('signup')
  return (
    <View style={styles.main}>
     <View style={[styles.firstV,activeTab === 'login' && {flex:0.3}]}>
      <ImageBackground source={require('../assets/images/illus.png')} style={styles.main} resizeMode='cover'/>
     </View>
      <View style={styles.scndV}>
        <View style={styles.row}>
          <TouchableOpacity style={[styles.tch,activeTab === 'signup' && styles.tched]} onPress={()=>setActiveTab('signup')}>
               <Text style={[styles.txt,activeTab === 'signup' && {color: '#040101ff'}]}> Create Account</Text>
          </TouchableOpacity>
            <TouchableOpacity style={[styles.tch,activeTab === 'login' && styles.tched]} onPress={()=>setActiveTab('login')}>
               <Text style={[styles.txt,activeTab === 'login' && {color: '#FF0000'}]}>Login</Text>
          </TouchableOpacity>
          
        </View>
        { activeTab === 'signup' ?
         <View style={{margin:15}}>
        <Text style={styles.txt}>Full Name</Text>
        <CustomInput plc='Your Name' stl={styles.input} kbtyp='default' sctxt={false}/>
     <Text style={[styles.txt,{fontSize: 14}]}>Email Address</Text>
        <CustomInput plc='Your Email' stl={styles.input} kbtyp='email-address' sctxt={false}/>
        <Text style={[styles.txt,{fontSize: 14}]}>Password</Text>
        <CustomInput plc='Your Password' stl={styles.input} kbtyp='default' sctxt={true}/>
      <CustomButton title='Sign Up'/>
      </View> : 
      <View style={{margin:15}}>
     <Text style={[styles.txt,{fontSize: 14}]}>Email Address</Text>
        <CustomInput plc='Your Email' stl={styles.input} kbtyp='email-address' sctxt={false}/>
        <Text style={[styles.txt,{fontSize: 14}]}>Password</Text>
        <CustomInput plc='Your Password' stl={styles.input} kbtyp='default' sctxt={true}/>
        <View style={{alignItems: 'flex-end',margin:5}}>
        <TouchableOpacity >
          <Text style={styles.txt2}>Forget Password</Text>
        </TouchableOpacity>
        </View>
      <CustomButton title='Login'  prs={()=>navigation.replace('BottomTabs')}/>
      <TouchableOpacity>
      <View style={styles.ggl}>
        <AntDesign name='google' size={25} color='#3C79E6' />
          <Text style={styles.txted}>Login with Google</Text>      
      </View>
       </TouchableOpacity>
      </View> }
      
      </View>
     
    </View>
  )
}

export default AuthenticationScreen

const styles = StyleSheet.create({
  main: {flex:1,backgroundColor: 'white'},
  firstV: {flex:0.4,backgroundColor: 'yellow'},
  scndV: {flex:0.6},
  row: {flexDirection: 'row',justifyContent: 'space-evenly',margin: 10},
  txt: {fontSize: 16,fontFamily: 'Poppins-SemiBold'},
  tch: {borderBottomColor: 'black',borderBottomWidth:1},
  tched: {borderBottomColor: '#D61355',borderBottomWidth:1,borderBottomColor: '#FF0000'},
  txt2: {fontSize: 14,color: '#FF0000',fontFamily:'Poppins-Regular'},
  txted: {fontSize: 16,fontWeight: 'bold',marginHorizontal:10},
  ggl: {flexDirection: 'row',borderRadius:7,justifyContent:'center',backgroundColor: '#F4F4F4' ,padding: 14,alignItems: 'center',marginVertical:5,marginHorizontal:14}
})