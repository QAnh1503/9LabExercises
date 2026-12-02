// import React, { useState } from 'react';
// import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import Slider from '@react-native-community/slider';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { RootStackParamList } from '../../types/navigation';
// import { calculateBmi } from '../../logic/calculatorBrain';
// import {
//   BMI_COLORS,
//   IconContent,
//   ReusableCard,
//   RoundIconButton,
// } from './components';

// type Props = NativeStackScreenProps<RootStackParamList, 'Lab8Input'>;

// type Gender = 'male' | 'female' | null;

// export default function InputScreen({ navigation }: Props) {
//   const [selectedGender, setSelectedGender] = useState<Gender>(null);
//   const [height, setHeight] = useState(170);
//   const [weight, setWeight] = useState(60);
//   const [age, setAge] = useState(20);

//   const handleCalculate = () => {
//     const result = calculateBmi(height, weight);
//     navigation.navigate('Lab8Result', result);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.row}>
//         <ReusableCard
//           color={
//             selectedGender === 'male'
//               ? BMI_COLORS.activeCard
//               : BMI_COLORS.inactiveCard
//           }
//           onPress={() => setSelectedGender('male')}
//         >
//           <IconContent iconName="mars" label="MALE" />
//         </ReusableCard>

//         <ReusableCard
//           color={
//             selectedGender === 'female'
//               ? BMI_COLORS.activeCard
//               : BMI_COLORS.inactiveCard
//           }
//           onPress={() => setSelectedGender('female')}
//         >
//           <IconContent iconName="venus" label="FEMALE" />
//         </ReusableCard>
//       </View>

//       <View style={styles.row}>
//         <ReusableCard color={BMI_COLORS.activeCard}>
//           <Text style={styles.label}>HEIGHT</Text>
//           <View style={styles.valueRow}>
//             <Text style={styles.numberText}>{height}</Text>
//             <Text style={styles.unitText}>cm</Text>
//           </View>
//           <Slider
//             style={styles.slider}
//             minimumValue={120}
//             maximumValue={220}
//             step={1}
//             value={height}
//             onValueChange={setHeight}
//             minimumTrackTintColor={BMI_COLORS.accent}
//             maximumTrackTintColor="#7892B8"
//             thumbTintColor={BMI_COLORS.accent}
//           />
//         </ReusableCard>
//       </View>

//       <View style={styles.row}>
//         <ReusableCard color={BMI_COLORS.activeCard}>
//           <Text style={styles.label}>WEIGHT</Text>
//           <Text style={styles.numberText}>{weight}</Text>
//           <View style={styles.btnRow}>
//             <RoundIconButton
//               iconName="minus"
//               onPress={() => setWeight((w) => Math.max(20, w - 1))}
//             />
//             <RoundIconButton
//               iconName="plus"
//               onPress={() => setWeight((w) => Math.min(200, w + 1))}
//             />
//           </View>
//         </ReusableCard>

//         <ReusableCard color={BMI_COLORS.activeCard}>
//           <Text style={styles.label}>AGE</Text>
//           <Text style={styles.numberText}>{age}</Text>
//           <View style={styles.btnRow}>
//             <RoundIconButton
//               iconName="minus"
//               onPress={() => setAge((a) => Math.max(1, a - 1))}
//             />
//             <RoundIconButton
//               iconName="plus"
//               onPress={() => setAge((a) => Math.min(120, a + 1))}
//             />
//           </View>
//         </ReusableCard>
//       </View>

//       <Pressable
//         onPress={handleCalculate}
//         style={({ pressed }) => [
//           styles.bottomBtn,
//           pressed && { opacity: 0.85 },
//         ]}
//       >
//         <Text style={styles.bottomBtnText}>CALCULATE</Text>
//       </Pressable>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: BMI_COLORS.background,
//     paddingTop: 8,
//   },
//   row: {
//     flex: 1,
//     flexDirection: 'row',
//     paddingHorizontal: 8,
//   },
//   label: {
//     fontSize: 16,
//     color: BMI_COLORS.labelText,
//     fontWeight: '600',
//   },
//   valueRow: {
//     flexDirection: 'row',
//     alignItems: 'baseline',
//     marginTop: 4,
//   },
//   numberText: {
//     fontSize: 44,
//     fontWeight: '900',
//     color: '#FFFFFF',
//   },
//   unitText: {
//     fontSize: 16,
//     color: BMI_COLORS.labelText,
//     marginLeft: 4,
//   },
//   slider: {
//     width: '100%',
//     height: 40,
//     marginTop: 4,
//   },
//   btnRow: {
//     flexDirection: 'row',
//     gap: 14,
//     marginTop: 8,
//   },
//   bottomBtn: {
//     backgroundColor: BMI_COLORS.accent,
//     height: 64,
//     marginTop: 8,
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

import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import { calculateBmi } from '../../logic/calculatorBrain';
import {
  BMI_COLORS,
  IconContent,
  ReusableCard,
  RoundIconButton,
} from './components';

type Props = NativeStackScreenProps<RootStackParamList, 'Lab8Input'>;

type Gender = 'male' | 'female' | null;

export default function InputScreen({ navigation }: Props) {
  const [selectedGender, setSelectedGender] = useState<Gender>(null);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(60);
  const [age, setAge] = useState(20);

  const handleCalculate = () => {
    const result = calculateBmi(height, weight);
    navigation.navigate('Lab8Result', result);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.row}>
        <ReusableCard
          color={
            selectedGender === 'male'
              ? BMI_COLORS.genderActiveCard
              : BMI_COLORS.genderInactiveCard
          }
          onPress={() => setSelectedGender('male')}
        >
          <IconContent iconName="mars" label="MALE" />
        </ReusableCard>

        <ReusableCard
          color={
            selectedGender === 'female'
               ? BMI_COLORS.genderActiveCard
                : BMI_COLORS.genderInactiveCard
          }
          onPress={() => setSelectedGender('female')}
        >
          <IconContent iconName="venus" label="FEMALE" />
        </ReusableCard>
      </View>

      <View style={styles.row}>
        <ReusableCard color={BMI_COLORS.activeCard}>
          <Text style={styles.label}>HEIGHT</Text>

          <View style={styles.valueRow}>
            <Text style={styles.numberText}>{height}</Text>
            <Text style={styles.unitText}>cm</Text>
          </View>

          <Slider
            style={styles.slider}
            minimumValue={120}
            maximumValue={220}
            step={1}
            value={height}
            onValueChange={setHeight}
            minimumTrackTintColor={BMI_COLORS.accent}
            maximumTrackTintColor="#DFA0A6"
            thumbTintColor={BMI_COLORS.buttonBg}
          />
        </ReusableCard>
      </View>

      <View style={styles.row}>
        <ReusableCard color={BMI_COLORS.activeCard}>
          <Text style={styles.label}>WEIGHT</Text>
          <Text style={styles.numberText}>{weight}</Text>

          <View style={styles.btnRow}>
            <RoundIconButton
              iconName="minus"
              onPress={() => setWeight((w) => Math.max(20, w - 1))}
            />
            <RoundIconButton
              iconName="plus"
              onPress={() => setWeight((w) => Math.min(200, w + 1))}
            />
          </View>
        </ReusableCard>

        <ReusableCard color={BMI_COLORS.activeCard}>
          <Text style={styles.label}>AGE</Text>
          <Text style={styles.numberText}>{age}</Text>

          <View style={styles.btnRow}>
            <RoundIconButton
              iconName="minus"
              onPress={() => setAge((a) => Math.max(1, a - 1))}
            />
            <RoundIconButton
              iconName="plus"
              onPress={() => setAge((a) => Math.min(120, a + 1))}
            />
          </View>
        </ReusableCard>
      </View>

      <Pressable
        onPress={handleCalculate}
        style={({ pressed }) => [
          styles.bottomBtn,
          pressed && { opacity: 0.85 },
        ]}
      >
        <Text style={styles.bottomBtnText}>CALCULATE</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BMI_COLORS.background,
    paddingTop: 8,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 8,
  },
  label: {
    fontSize: 16,
    color: BMI_COLORS.labelText,
    fontWeight: '600',
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
  },
  numberText: {
    fontSize: 44,
    fontWeight: '900',
    color: '#713C45',
  },
  unitText: {
    fontSize: 16,
    color: BMI_COLORS.labelText,
    marginLeft: 4,
  },
  slider: {
    width: '100%',
    height: 40,
    marginTop: 4,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 8,
  },
  bottomBtn: {
    backgroundColor: BMI_COLORS.accent,
    height: 64,
    marginTop: 8,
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
