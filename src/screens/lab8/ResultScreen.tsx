// import React from 'react';
// import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { RootStackParamList } from '../../types/navigation';
// import { BMI_COLORS, ReusableCard } from './components';

// type Props = NativeStackScreenProps<RootStackParamList, 'Lab8Result'>;

// export default function ResultScreen({ route, navigation }: Props) {
//   const { bmiResult, resultText, interpretation } = route.params;

//   const resultColor =
//     resultText === 'NORMAL'
//       ? '#24D876'
//       : resultText === 'OVERWEIGHT'
//       ? '#FF5252'
//       : '#FFD740';

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.headerWrap}>
//         <Text style={styles.titleText}>Your Result</Text>
//       </View>

//       <View style={styles.cardWrap}>
//         <ReusableCard color={BMI_COLORS.activeCard}>
//           <Text style={[styles.statusText, { color: resultColor }]}>
//             {resultText}
//           </Text>
//           <Text style={styles.bmiText}>{bmiResult}</Text>
//           <Text style={styles.descText}>{interpretation}</Text>
//         </ReusableCard>
//       </View>

//       <Pressable
//         onPress={() => navigation.goBack()}
//         style={({ pressed }) => [
//           styles.bottomBtn,
//           pressed && { opacity: 0.85 },
//         ]}
//       >
//         <Text style={styles.bottomBtnText}>RE-CALCULATE</Text>
//       </Pressable>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: BMI_COLORS.background,
//   },
//   headerWrap: {
//     paddingHorizontal: 20,
//     paddingTop: 16,
//     paddingBottom: 8,
//   },
//   titleText: {
//     fontSize: 36,
//     fontWeight: '700',
//     color: '#FFFFFF',
//   },
//   cardWrap: {
//     flex: 1,
//     padding: 8,
//   },
//   statusText: {
//     fontSize: 22,
//     fontWeight: '700',
//     letterSpacing: 1.5,
//   },
//   bmiText: {
//     fontSize: 80,
//     fontWeight: '900',
//     color: '#FFFFFF',
//     marginVertical: 24,
//   },
//   descText: {
//     fontSize: 18,
//     color: '#E5E7EB',
//     textAlign: 'center',
//     paddingHorizontal: 16,
//     lineHeight: 26,
//   },
//   bottomBtn: {
//     backgroundColor: BMI_COLORS.accent,
//     height: 64,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   bottomBtnText: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: '700',
//     letterSpacing: 1.5,
//   },
// });

import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { BMI_COLORS, ReusableCard } from './components';

type Props = NativeStackScreenProps<RootStackParamList, 'Lab8Result'>;

export default function ResultScreen({ route, navigation }: Props) {
  const { bmiResult, resultText, interpretation } = route.params;

  const resultColor =
    resultText === 'NORMAL'
      ? '#D97985'
      : resultText === 'OVERWEIGHT'
      ? '#B85C69'
      : '#A65F69';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerWrap}>
        <Text style={styles.titleText}>Your Result</Text>
      </View>

      <View style={styles.cardWrap}>
        <ReusableCard color={BMI_COLORS.activeCard}>
          <Text style={[styles.statusText, { color: resultColor }]}>
            {resultText}
          </Text>

          <Text style={styles.bmiText}>{bmiResult}</Text>

          <Text style={styles.descText}>{interpretation}</Text>
        </ReusableCard>
      </View>

      <Pressable
        onPress={() => navigation.goBack()}
        style={({ pressed }) => [
          styles.bottomBtn,
          pressed && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.bottomBtnText}>RE-CALCULATE</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BMI_COLORS.background,
  },
  headerWrap: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  titleText: {
    fontSize: 36,
    fontWeight: '700',
    color: '#713C45',
  },
  cardWrap: {
    flex: 1,
    padding: 8,
  },
  statusText: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  bmiText: {
    fontSize: 80,
    fontWeight: '900',
    color: '#713C45',
    marginVertical: 24,
  },
  descText: {
    fontSize: 18,
    color: '#A65F69',
    textAlign: 'center',
    paddingHorizontal: 16,
    lineHeight: 26,
  },
  bottomBtn: {
    backgroundColor: BMI_COLORS.accent,
    height: 64,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});
