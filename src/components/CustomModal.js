import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Modal from 'react-native-modal';
const CustomModal = (props) => {
  return (
    <Modal isVisible={props.modalVisible} onBackdropPress={props.bkprs} animationIn={'bounce'} >
                  <View style={styles.cont2}>
                      <View style={styles.modalCont}>
                          <Text style={styles.txt}>{props.message}</Text>
                      </View>
                  </View>
              </Modal>
  )
}

export default CustomModal

const styles = StyleSheet.create({
     cont2: { flex: 1, justifyContent: 'center' },
    txt: { textAlign: 'center', fontSize: 20, fontWeight: 'bold', color: 'black' },
    modalCont: { flex: 0.4, margin: 10, borderRadius: 20, elevation: 10, backgroundColor: 'white', justifyContent: 'center' }
})