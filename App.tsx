
import React, { useEffect, useState } from 'react'

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native'
import SplashScreen from './src/screens/SplashScreen';
import AuthenticationScreen from './src/screens/AuthenticationScreen';
import Intro from './src/screens/Intro';
import HomeScreen from './src/screens/HomeScreen';
import BurgerDetail from './src/screens/BurgerDetail';
import Cart from './src/screens/Cart';
import BottomTabs from './src/screens/BottomTabs';
import Contacts from './src/screens/Contacts';
import AddContacts from './src/screens/AddContacts';
import ContactList from './src/screens/ContactList';
import TodoList from './src/screens/TodoList';
import AddTodo from './src/screens/AddTodo';
const App = () => {
  const Stack = createNativeStackNavigator();
  // const [showSplash,setShowSplash] = useState(true);
  // useEffect(()=> {
  //  setTimeout(()=>{
  //   setShowSplash(false);
  //  },4000)
  // },[])
  return (
  
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        {/* {showSplash ?
        <Stack.Screen name='Splash' component={SplashScreen} />
        :
        <>
         <Stack.Screen name='Intro' component={Intro}  />
        <Stack.Screen name='Auth' component={AuthenticationScreen}  />
        <Stack.Screen name='BottomTabs' component={BottomTabs} />
        <Stack.Screen name='BurgerDetail'component={BurgerDetail}/>
        <Stack.Screen name='Contacts' component={Contacts} />
        
           </>
} */}
<>
  {/* <Stack.Screen name='ContactList' component={ContactList} options={{gestureEnabled: false}}/>
         <Stack.Screen name='AddContacts' component={AddContacts}/> */}
 <Stack.Screen name='TodoList' component={TodoList} options={{gestureEnabled: false}}/>
         <Stack.Screen name='AddTodo' component={AddTodo}/>

         </>
      </Stack.Navigator>
    </NavigationContainer>
  )
}

export default App

