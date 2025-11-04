import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import CustomInput from '../components/CustomInput'
import CustomModal from '../components/CustomModal';


const ValidationForm = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [contact, setContact] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('');
    const [modalVisible, setModalVisible] = useState(false);

    const SaveData = () => {
        if (!name || !email || !contact || !password) {
            setModalVisible(true);
            setMessage('Please Fill All Empty Fields!')
        } else if (!email.endsWith('@gmail.com')) {
            setModalVisible(true);
            setMessage('Invalid email.Enter Correct Email')
        }
        else if (!contact.startsWith('92')) {
            setModalVisible(true);
            setMessage('Contact must start with 92')
        }
        else if (contact.length != 13) {
            setModalVisible(true);
            setMessage('Contact length should be 13')
        }
        else if (password.length < 8) {
            setModalVisible(true);
            setMessage('Password must be atleast 8 characters or long!')
        }
        else {
            setModalVisible(true);
            setMessage('Data Saved Successfuly!')
        }
    }

    return (
        <View style={styles.container}>
            <View style={{ flex: 1, justifyContent: 'center' }}>
                <CustomInput plc='Enter Name' stl={styles.input} setVal={setName} kbtyp='default' sctxt={false} />
                <CustomInput plc='Enter Email' stl={styles.input} setVal={setEmail} kbtyp='email-address' sctxt={false} />
                <CustomInput plc='Enter Contact' stl={styles.input} setVal={setContact} kbtyp='number-pad' sctxt={false} />
                <CustomInput plc='Enter Password' stl={styles.input} setVal={setPassword} kbtyp='default' sctxt={true} />
                <View style={{ margin: 20 }}>
                    <Button title='Save Data' onPress={SaveData} />
                </View>
            </View>
          <CustomModal modalVisible={modalVisible} bkprs={() => setModalVisible(false)} message={message}/>
          
        </View>
    )
}

export default ValidationForm

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    cont2: { flex: 1, justifyContent: 'center' },
    input: { borderRadius: 20, borderWidth: 1, padding: 15, margin: 10, color: 'black' },
    txt: { textAlign: 'center', fontSize: 20, fontWeight: 'bold', color: 'black' },
    modalCont: { flex: 0.4, margin: 10, borderRadius: 20, elevation: 10, backgroundColor: 'white', justifyContent: 'center' }
})