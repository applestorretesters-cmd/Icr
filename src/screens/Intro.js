
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native'
import React, { useRef } from 'react'
import AppIntroSlider from 'react-native-app-intro-slider'
import CustomButton from '../components/CustomButton'
import AntDesign from 'react-native-vector-icons/AntDesign'
import { useNavigation } from '@react-navigation/native'

const Intro = () => {
  const sliderRef = useRef(null)
  const navigation = useNavigation();
  const slides = [
    {
      key: 1,
      title: 'Select the\nFavorite Menus',
      text: 'Now eat well don’t leave\nthe house enjoy your food',
      image: require('../assets/images/ils2.png'),
      backgroundColor: '#fff',
    },
    {
      key: 2,
      title: 'Good Food at a\ncheap price',
      text: 'Now eat well don’t leave\nthe house enjoy your food',
      image: require('../assets/images/illus.png'),
      backgroundColor: '#fff',
    },
  ]

  const onDone = () => {
    navigation.navigate('Auth')
  }
  const onSkip = () => {
    navigation.navigate('Auth')
  }

  const renderNextButton = () => {
    return (
      <View style={styles.circle}>
        <AntDesign name="arrowright" size={25} color="red" />
      </View>
    )
  }

  const renderDoneButton = () => {

    return (
      <View style={styles.circle}>
        <AntDesign name="check" size={25} color="red" />
      </View>
    )
  }
  const renderSkipButton = () => {
    return (
      <View style={styles.circle}>
        <Text style={{ fontSize: 16, fontFamily: 'Poppins-Regular', textAlign: 'center', marginBottom: 20 }}>
          Skip
        </Text>
      </View>
    )
  }
  const renderItem = ({ item, index }) => {
    return (
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        <View style={{ flex: 0.6, justifyContent: 'center' }}>
          <Image source={item.image} style={{ width: '100%', height: 400 }} resizeMode="contain" />
        </View>
        <View style={{ flex: 0.4, paddingHorizontal: 20 }}>
          <Text style={{ fontSize: 22, fontFamily: 'Poppins-Bold', textAlign: 'center' }}>
            {item.title}
          </Text>
          <Text style={{ fontSize: 16, fontFamily: 'Poppins-Regular', textAlign: 'center', marginBottom: 20 }}>
            {item.text}
          </Text>
          <CustomButton title="Next" />

        </View>
      </View>
    )
  }

  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <AppIntroSlider
        ref={sliderRef}
        renderItem={renderItem}
        data={slides}
        onDone={onDone}
        onSkip={onSkip}
        renderDoneButton={renderDoneButton}
        renderNextButton={renderNextButton}
        dotStyle={{ backgroundColor: '#E6E6E6' }}
        activeDotStyle={{ backgroundColor: '#D61355' }}
        renderSkipButton={renderSkipButton}
        showSkipButton={true}
        showNextButton={true}
      />
    </View>
  )
}

export default Intro

const styles = StyleSheet.create({
  circle: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 20,
    marginRight: 10,
  },
})
