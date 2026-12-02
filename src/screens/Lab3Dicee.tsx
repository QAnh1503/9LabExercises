// import React, { useState } from 'react';
// import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import Svg, { Circle, Rect } from 'react-native-svg';

// const PIP_POSITIONS: Record<number, [number, number][]> = {
//   1: [[50, 50]],
//   2: [
//     [28, 28],
//     [72, 72],
//   ],
//   3: [
//     [28, 28],
//     [50, 50],
//     [72, 72],
//   ],
//   4: [
//     [28, 28],
//     [72, 28],
//     [28, 72],
//     [72, 72],
//   ],
//   5: [
//     [28, 28],
//     [72, 28],
//     [50, 50],
//     [28, 72],
//     [72, 72],
//   ],
//   6: [
//     [28, 25],
//     [72, 25],
//     [28, 50],
//     [72, 50],
//     [28, 75],
//     [72, 75],
//   ],
// };

// function DiceFace({ value }: { value: number }) {
//   const pips = PIP_POSITIONS[value] || PIP_POSITIONS[1];
//   return (
//     <Svg width={130} height={130} viewBox="0 0 100 100">
//       <Rect
//         x={4}
//         y={4}
//         width={92}
//         height={92}
//         rx={16}
//         fill="none"
//         stroke="#FFFFFF"
//         strokeWidth={5}
//       />
//       {pips.map(([cx, cy], idx) => (
//         <Circle key={idx} cx={cx} cy={cy} r={8.5} fill="#FFFFFF" />
//       ))}
//     </Svg>
//   );
// }

// export default function Lab3Dicee() {
//   const [leftDice, setLeftDice] = useState(1);
//   const [rightDice, setRightDice] = useState(1);

//   const rollDice = () => {
//     setLeftDice(Math.floor(Math.random() * 6) + 1);
//     setRightDice(Math.floor(Math.random() * 6) + 1);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.hint}>Chạm vào xúc xắc để tung ngẫu nhiên</Text>
//         <View style={styles.diceRow}>
//           <Pressable
//             onPress={rollDice}
//             style={({ pressed }) => [styles.dieBtn, pressed && styles.pressed]}
//           >
//             <DiceFace value={leftDice} />
//           </Pressable>
//           <Pressable
//             onPress={rollDice}
//             style={({ pressed }) => [styles.dieBtn, pressed && styles.pressed]}
//           >
//             <DiceFace value={rightDice} />
//           </Pressable>
//         </View>
//         <Text style={styles.totalText}>Tổng: {leftDice + rightDice}</Text>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#12336B',
//   },
//   content: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   hint: {
//     color: '#C8DBF8',
//     fontSize: 15,
//     marginBottom: 32,
//   },
//   diceRow: {
//     flexDirection: 'row',
//     gap: 24,
//   },
//   dieBtn: {
//     padding: 8,
//   },
//   pressed: {
//     opacity: 0.7,
//     transform: [{ scale: 0.95 }],
//   },
//   totalText: {
//     marginTop: 36,
//     fontSize: 24,
//     fontWeight: '700',
//     color: '#FFFFFF',
//   },
// });

import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Rect } from 'react-native-svg';

const PIP_POSITIONS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[28, 28], [72, 72]],
  3: [[28, 28], [50, 50], [72, 72]],
  4: [[28, 28], [72, 28], [28, 72], [72, 72]],
  5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]],
  6: [[28, 25], [72, 25], [28, 50], [72, 50], [28, 75], [72, 75]],
};

function DiceFace({ value }: { value: number }) {
  const pips = PIP_POSITIONS[value] || PIP_POSITIONS[1];

  return (
    <Svg width={130} height={130} viewBox="0 0 100 100">
      <Rect
        x={4}
        y={4}
        width={92}
        height={92}
        rx={16}
        fill="#E9969F"
        stroke="#B85C69"
        strokeWidth={3}
      />
      {pips.map(([cx, cy], idx) => (
        <Circle
          key={idx}
          cx={cx}
          cy={cy}
          r={8.5}
          fill="#FFFFFF"
        />
      ))}
    </Svg>
  );
}

export default function Lab3Dicee() {
  const [leftDice, setLeftDice] = useState(1);
  const [rightDice, setRightDice] = useState(1);

  const rollDice = () => {
    setLeftDice(Math.floor(Math.random() * 6) + 1);
    setRightDice(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.hint}>
          Chạm vào xúc xắc để tung ngẫu nhiên
        </Text>

        <View style={styles.diceRow}>
          <Pressable
            onPress={rollDice}
            style={({ pressed }) => [
              styles.dieBtn,
              pressed && styles.pressed,
            ]}
          >
            <DiceFace value={leftDice} />
          </Pressable>

          <Pressable
            onPress={rollDice}
            style={({ pressed }) => [
              styles.dieBtn,
              pressed && styles.pressed,
            ]}
          >
            <DiceFace value={rightDice} />
          </Pressable>
        </View>

        <Text style={styles.totalText}>
          Tổng: {leftDice + rightDice}
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBD4D6',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  hint: {
    color: '#A65F69',
    fontSize: 15,
    marginBottom: 32,
  },
  diceRow: {
    flexDirection: 'row',
    gap: 24,
  },
  dieBtn: {
    padding: 8,
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  totalText: {
    marginTop: 36,
    fontSize: 24,
    fontWeight: '700',
    color: '#713C45',
  },
});
