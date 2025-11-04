import { Button,  StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5'
import  Modal  from 'react-native-modal'
import LottieView from 'lottie-react-native'
const EffectModal = () => {
   
    const [modalVisible,setModalVisible] = useState(false);
   //i want when initially App loads after 3 seconds a popup modal will appear give some info and then disappear
//    useEffect(()=>{
//     if(modalVisible){
//         CloseModal();
//     }
//     setTimeout(()=>{
//         setModalVisible(true)
//     },2000)
//    },[modalVisible])
//    const CloseModal = () => {
//     if(modalVisible == true){
//       setTimeout(()=>{
//         setModalVisible(false)
//       },3000)
//     }
//    }
      // useEffect(() => {
      //   if(modalVisible){
      //     closeModal()
      //   }
      //   setTimeout(() => {
      //     setModalVisible(true)
    
      //   }, 1000);
      // }, [modalVisible])
      // const closeModal = ()=>{
      //   if(modalVisible == true){
      //     setTimeout(() => {
      //       setModalVisible(false)
      //     }, 2000);
      //   }
      // }

   return (
        <View style={styles.container}>
    
         
                <View style={{margin:15}}>
                <Button title='Open Modal' onPress={() => setModalVisible(true)} />
                  <LottieView source={require('../assets/animations/anim.json')} style={{height: 200,width: 200}} autoPlay loop />
                    </View>
             {/* <Modal visible={modalVisible} animationType='slide' transparent={true} >
                <View style={{flex:1,justifyContent: 'center'}}>
                <View style={styles.container2}>
                    <View style={{margin: 15}}>
                    <FontAwesome5 name='check-circle' size={70} color='green' />
                    </View>
                    <Text style={styles.txt}>Registeration Successful</Text>
                  <View style={{margin: 15}}>
                    <Button title='Close' onPress={()=>setModalVisible(false)}/>
                    </View>
                </View>
                  
                </View>
             </Modal> */}
              <Modal isVisible={modalVisible} animationIn={'bounce'} hasBackdrop={true} backdropOpacity={0.7} onBackdropPress={()=>setModalVisible(false)}>
                <View style={{flex:1,justifyContent: 'center'}}>
                <View style={styles.container2}>
                    <View style={{margin: 15}}>
                    <FontAwesome5 name='check-circle' size={70} color='green' />
                    </View>
                    <Text style={styles.txt}>Registeration Successful</Text>
                  <View style={{margin: 15}}>
                    <Button title='Close' onPress={()=>setModalVisible(false)}/>
                    </View>
                </View>
                  
                </View>
             </Modal>
        </View>



    )
}

export default EffectModal

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    txt: { fontSize: 25, fontWeight: 'bold', color: 'black', textAlign: 'center', margin: 10 },
    container2: {flex: 0.4,backgroundColor: 'white',margin: 15,borderRadius: 20,elevation: 5,alignItems: 'center'}
})