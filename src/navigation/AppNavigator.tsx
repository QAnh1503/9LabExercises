// import React from 'react';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { RootStackParamList } from '../types/navigation';
// import HomeScreen from '../screens/HomeScreen';
// import Lab1IAmRich from '../screens/Lab1IAmRich';
// import Lab2MiCard from '../screens/Lab2MiCard';
// import Lab3Dicee from '../screens/Lab3Dicee';
// import Lab4Magic8Ball from '../screens/Lab4Magic8Ball';
// import Lab5Xylophone from '../screens/Lab5Xylophone';
// import Lab6Quizzler from '../screens/Lab6Quizzler';
// import Lab7Destini from '../screens/Lab7Destini';
// import InputScreen from '../screens/lab8/InputScreen';
// import ResultScreen from '../screens/lab8/ResultScreen';
// import WeatherScreen from '../screens/lab9/WeatherScreen';
// import CityScreen from '../screens/lab9/CityScreen';

// const Stack = createNativeStackNavigator<RootStackParamList>();

// export default function AppNavigator() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator
//         initialRouteName="Home"
//         screenOptions={{
//           headerStyle: { backgroundColor: '#10264A' },
//           headerTintColor: '#FFFFFF',
//           headerTitleStyle: { fontWeight: '700' },
//         }}
//       >
//         <Stack.Screen
//           name="Home"
//           component={HomeScreen}
//           options={{ headerShown: false }}
//         />
//         <Stack.Screen
//           name="Lab1"
//           component={Lab1IAmRich}
//           options={{ title: 'Lab 1: I Am Rich' }}
//         />
//         <Stack.Screen
//           name="Lab2"
//           component={Lab2MiCard}
//           options={{ title: 'Lab 2: MiCard' }}
//         />
//         <Stack.Screen
//           name="Lab3"
//           component={Lab3Dicee}
//           options={{ title: 'Lab 3: Dicee' }}
//         />
//         <Stack.Screen
//           name="Lab4"
//           component={Lab4Magic8Ball}
//           options={{ title: 'Lab 4: Magic 8 Ball' }}
//         />
//         <Stack.Screen
//           name="Lab5"
//           component={Lab5Xylophone}
//           options={{ title: 'Lab 5: Xylophone' }}
//         />
//         <Stack.Screen
//           name="Lab6"
//           component={Lab6Quizzler}
//           options={{ title: 'Lab 6: Quizzler' }}
//         />
//         <Stack.Screen
//           name="Lab7"
//           component={Lab7Destini}
//           options={{ title: 'Lab 7: Destini' }}
//         />
//         <Stack.Screen
//           name="Lab8Input"
//           component={InputScreen}
//           options={{
//             title: 'Lab 8: BMI Calculator',
//             headerStyle: { backgroundColor: '#10264A' },
//             headerTintColor: '#FFFFFF',
//           }}
//         />
//         <Stack.Screen
//           name="Lab8Result"
//           component={ResultScreen}
//           options={{
//             title: 'BMI Result',
//             headerStyle: { backgroundColor: '#10264A' },
//             headerTintColor: '#FFFFFF',
//           }}
//         />
//         <Stack.Screen
//           name="Lab9"
//           component={WeatherScreen}
//           options={{
//             title: 'Lab 9: Clima',
//             headerStyle: { backgroundColor: '#10264A' },
//             headerTintColor: '#FFFFFF',
//           }}
//         />
//         <Stack.Screen
//           name="Lab9City"
//           component={CityScreen}
//           options={{
//             title: 'Chọn thành phố',
//             headerStyle: { backgroundColor: '#10264A' },
//             headerTintColor: '#FFFFFF',
//           }}
//         />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import HomeScreen from '../screens/HomeScreen';
import Lab1IAmRich from '../screens/Lab1IAmRich';
import Lab2MiCard from '../screens/Lab2MiCard';
import Lab3Dicee from '../screens/Lab3Dicee';
import Lab4Magic8Ball from '../screens/Lab4Magic8Ball';
import Lab5Xylophone from '../screens/Lab5Xylophone';
import Lab6Quizzler from '../screens/Lab6Quizzler';
import Lab7Destini from '../screens/Lab7Destini';
import InputScreen from '../screens/lab8/InputScreen';
import ResultScreen from '../screens/lab8/ResultScreen';
import WeatherScreen from '../screens/lab9/WeatherScreen';
import CityScreen from '../screens/lab9/CityScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: { backgroundColor: '#E9969F' },
          headerTintColor: '#713C45',
          headerTitleStyle: { fontWeight: '700' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Lab1"
          component={Lab1IAmRich}
          options={{ title: 'Lab 1: I Am Rich' }}
        />
        <Stack.Screen
          name="Lab2"
          component={Lab2MiCard}
          options={{ title: 'Lab 2: MiCard' }}
        />
        <Stack.Screen
          name="Lab3"
          component={Lab3Dicee}
          options={{ title: 'Lab 3: Dicee' }}
        />
        <Stack.Screen
          name="Lab4"
          component={Lab4Magic8Ball}
          options={{ title: 'Lab 4: Magic 8 Ball' }}
        />
        <Stack.Screen
          name="Lab5"
          component={Lab5Xylophone}
          options={{ title: 'Lab 5: Xylophone' }}
        />
        <Stack.Screen
          name="Lab6"
          component={Lab6Quizzler}
          options={{ title: 'Lab 6: Quizzler' }}
        />
        <Stack.Screen
          name="Lab7"
          component={Lab7Destini}
          options={{ title: 'Lab 7: Destini' }}
        />
        <Stack.Screen
          name="Lab8Input"
          component={InputScreen}
          options={{ title: 'Lab 8: BMI Calculator' }}
        />
        <Stack.Screen
          name="Lab8Result"
          component={ResultScreen}
          options={{ title: 'BMI Result' }}
        />
        <Stack.Screen
          name="Lab9"
          component={WeatherScreen}
          options={{ title: 'Lab 9: Clima' }}
        />
        <Stack.Screen
          name="Lab9City"
          component={CityScreen}
          options={{ title: 'Chọn thành phố' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
