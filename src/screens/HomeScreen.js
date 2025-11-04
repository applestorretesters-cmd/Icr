import { Dimensions, Image, StyleSheet, Text, TextInput, TouchableOpacity, View, FlatList, ScrollView } from 'react-native'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import EvilIcons from 'react-native-vector-icons/EvilIcons';
import Carousel from 'react-native-reanimated-carousel';
import { useAnimatedScrollHandler, useSharedValue } from 'react-native-reanimated';
import LinearGradient from 'react-native-linear-gradient';
import Entypo from 'react-native-vector-icons/Entypo'
import { useNavigation } from '@react-navigation/native';
import CustomButton from '../components/CustomButton';

const { width, height } = Dimensions.get('window')
const HomeScreen = () => {
  const navigation = useNavigation();
  const slides = [
    { id: 1, title: "Special Offer for March", description: "We are here with best burgers in town", image: require('../assets/images/burgs.png'), },
    { id: 2, title: "Food Lovers", description: "You will fell in love with food, Order Your food", image: require('../assets/images/burgs.png'), },
    { id: 3, title: "Burger Lovers", description: "Order your favorite burgers with taste", image: require('../assets/images/burgs.png'), }
  ]
  const data = [
    { id: 1, title: "Burger", image: require('../assets/images/dt1.png'), },
    { id: 2, title: "Pizza", image: require('../assets/images/dt2.png'), },
    { id: 3, title: "Sandwich", image: require('../assets/images/dt3.png'), },
    { id: 4, title: "Fries", image: require('../assets/images/dt1.png'), },
  ]
  const lis = [
    { id: 1, title: "3.4", prc: '$20.00', name: 'Chicken Burger', desc: '100gm Burger + Cheese \n + letuce', image: require('../assets/images/bgvg.png'), },
    { id: 2, title: "4.5", prc: '$18.00', name: 'Cheese Burger', desc: '50gm Burger + Cheese\n + letuce', image: require('../assets/images/bgvg.png'), },
    { id: 3, title: "5", prc: '$22.00', name: 'Fajita Burger', desc: '80gm Burger + Cheese\n + letuce', image: require('../assets/images/bgvg.png'), },
    { id: 4, title: "2.8", prc: '$15.00', name: 'Crispy Burger', desc: '200gm Burger + Cheese\n+ letuce', image: require('../assets/images/bgvg.png'), },
  ]
  const progress = useSharedValue(0);
  const SliderView = ({ item, index }) => {
    return (
      <View style={styles.itemContainer}>
        <LinearGradient colors={['#FF0000', '#FFE1B4',]}

          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}>
          <View style={{ flexDirection: 'row', }}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.desc}>{item.description}</Text>
              <TouchableOpacity style={{ backgroundColor: 'white', borderRadius: 7, marginVertical: 10 }}>
                <Text style={[styles.title, { color: '#FF0000', fontSize: 16, textAlign: 'center' }]}>Buy Now</Text>
              </TouchableOpacity>
            </View>
            <View style={{ flex: 0.6, }}>
              <Image source={item.image} style={styles.image} resizeMode='contain' />
            </View>
          </View>
        </LinearGradient>
      </View>
    );
  };
  return (
    <View style={styles.main}>

      <View style={styles.first}>
        <Ionicons name='menu' size={25} color='black' />
        <View style={styles.first1}>
          <FontAwesome name='map-marker' size={25} color='red' />
          <Text style={styles.txt}>Freedom way,Lekki phase</Text>
        </View>
        <Image style={styles.img} source={require('../assets/images/pfl.png')} />
      </View>
      <ScrollView>
        <View style={styles.input}>
          <EvilIcons name='search' color='#00000080' size={28} />
          <TextInput placeholder='Search' placeholderTextColor={'#00000080'} keyboardType='default' />
        </View>
        <Carousel
          width={width}
          height={190}
          data={slides}
          scrollAnimationDuration={1000}
          renderItem={SliderView}
          mode='parallax'
          loop
          autoPlay
          onProgressChange={progress}
          modeConfig={{
            parallaxScrollingScale: 0.9,
            parallaxScrollingOffset: 50,
            parallaxAdjacentItemScale: 0.75
          }}

        />

        <View style={{ height: 60 }}>
          <FlatList
            data={data}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 15 }}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => (
              <View style={{ justifyContent: 'center', marginHorizontal: 5 }}>
                <TouchableOpacity
                  style={{
                    borderColor: '#D61355',
                    borderRadius: 7,
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderWidth: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <Image
                    source={item.image}
                    style={{ width: 20, height: 20, marginRight: 6 }}
                    resizeMode='contain'
                  />
                  <Text style={[styles.title, { color: 'black', fontSize: 14 }]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>

        <View style={{ height: 200 }}>
          <FlatList
            data={lis}
            horizontal
            contentContainerStyle={{ alignItems: 'center', paddingHorizontal: 10 }}
            renderItem={({ item }) => (
              <View style={{ justifyContent: 'center', marginHorizontal: 10, }}>
                <TouchableOpacity style={{ borderRadius: 7, paddingHorizontal: 10, paddingVertical: 4, backgroundColor: 'white', elevation: 5 }} onPress={() => navigation.navigate('BurgerDetail')}>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Entypo name='star' size={17} color='orange' />
                    <Text style={[styles.txt]}>{item.title}</Text>
                  </View>
                  <View>
                    <Image source={item.image} style={{ width: 60, height: 60, resizeMode: 'contain' }} />
                    <Text style={styles.txt}>{item.name}</Text>
                    <Text style={styles.txt}>{item.desc}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', margin: 4 }}>
                    <Text style={[styles.txt, { color: '#D61355' }]}>{item.prc}</Text>
                    <FontAwesome6 name='circle-plus' size={22} color='#D61355' />

                  </View>
                </TouchableOpacity>
              </View>
            )}
          />
        </View>
        <View style={styles.first}>
          <Text style={[styles.title, { color: 'black', fontSize: 18 }]}>Popular Meal Menu</Text>
          <TouchableOpacity>
            <Text style={styles.txt}>See All</Text>
          </TouchableOpacity>
        </View>
        <View style={[styles.first1, { borderRadius: 10, padding: 10, margin: 10, backgroundColor: 'white', elevation: 5 }]}>
          <Image source={require('../assets/images/pz.png')} style={{ height: 100, width: 100 }} />
          <View>
            <Text style={[styles.title, { color: 'black', fontSize: 15 }]}>Pepper Pizza</Text>
            <Text style={styles.txt}>5kg box of Pizza</Text>
          </View>
          <Text style={[styles.title, { color: '#D61355', fontFamily: 'Poppins-Bold' }]}>$15</Text>
        </View>
        <CustomButton prs={()=>navigation.navigate('Contacts')} title='Contacts'/>
      </ScrollView>
    </View>

  )
}

export default HomeScreen

const styles = StyleSheet.create({
  main: { flex: 1, backgroundColor: 'white' },
  first: { flexDirection: 'row', margin: 15, alignItems: 'center', justifyContent: 'space-between' },
  first1: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', },
  txt: { fontSize: 14, fontFamily: 'Poppins-Regular', color: '#4B5563', marginLeft: 5 },
  img: { height: 32, width: 32 },
  input: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-start', backgroundColor: '#FFF0F0', borderRadius: 7, paddingHorizontal: 15, paddingVertical: 5, margin: 15 },
  container: { paddingTop: 50, backgroundColor: "#fff", },
  itemContainer: { width: width * 0.9, alignSelf: "center", borderRadius: 16, overflow: "hidden", backgroundColor: "#eee", elevation: 4, },
  image: { width: "100%", height: 170, },
  textContainer: { flex: 0.4, padding: 16, },
  title: { fontSize: 20, fontFamily: 'Poppins-SeimBold', marginBottom: 4, color: 'white' },
  desc: { fontSize: 14, color: "white", },
})