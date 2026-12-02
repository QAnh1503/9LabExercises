// import React, { useState } from 'react';
// import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import Svg, { Circle, Polygon } from 'react-native-svg';

// const ANSWERS = [
//   'CHẮC CHẮN\nCÓ',
//   'KHÔNG\nĐÂU',
//   'HỎI LẠI\nSAU NHÉ',
//   'CÓ THỂ\nLÀ VẬY',
//   'MÌNH CŨNG\nKHÔNG BIẾT',
// ];

// export default function Lab4Magic8Ball() {
//   const [answerIndex, setAnswerIndex] = useState<number | null>(null);

//   const shakeBall = () => {
//     const next = Math.floor(Math.random() * ANSWERS.length);
//     setAnswerIndex(next);
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Text style={styles.title}>Hãy hỏi tôi bất cứ điều gì...</Text>
//         <Pressable
//           onPress={shakeBall}
//           style={({ pressed }) => [styles.ballWrap, pressed && styles.pressed]}
//         >
//           <Svg width={270} height={270} viewBox="0 0 270 270">
//             <Circle cx={135} cy={135} r={128} fill="#0B1E3D" />
//             <Circle cx={135} cy={135} r={74} fill="#183153" stroke="#31517C" strokeWidth={4} />
//             {answerIndex !== null && (
//               <Polygon points="135,78 78,175 192,175" fill="#3B82F6" />
//             )}
//           </Svg>
//           <View style={styles.textOverlay} pointerEvents="none">
//             {answerIndex === null ? (
//               <Text style={styles.eightText}>8</Text>
//             ) : (
//               <Text style={styles.answerText}>{ANSWERS[answerIndex]}</Text>
//             )}
//           </View>
//         </Pressable>
//         <Text style={styles.hint}>Chạm vào quả cầu để nhận câu trả lời</Text>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#17417D',
//   },
//   content: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: '700',
//     color: '#FFFFFF',
//     marginBottom: 28,
//   },
//   ballWrap: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   pressed: {
//     transform: [{ scale: 0.96 }],
//   },
//   textOverlay: {
//     position: 'absolute',
//     alignItems: 'center',
//     justifyContent: 'center',
//     width: 120,
//     height: 120,
//   },
//   eightText: {
//     fontSize: 64,
//     fontWeight: '800',
//     color: '#FFFFFF',
//   },
//   answerText: {
//     marginTop: 18,
//     fontSize: 13,
//     fontWeight: '700',
//     color: '#FFFFFF',
//     textAlign: 'center',
//   },
//   hint: {
//     marginTop: 28,
//     fontSize: 15,
//     color: '#C8DBF8',
//   },
// });

import React, { useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Polygon } from 'react-native-svg';

const ANSWERS = [
  'CHẮC CHẮN\nCÓ',
  'KHÔNG\nĐÂU',
  'HỎI LẠI\nSAU NHÉ',
  'CÓ THỂ\nLÀ VẬY',
  'MÌNH CŨNG\nKHÔNG BIẾT',
];

export default function Lab4Magic8Ball() {
  const [answerIndex, setAnswerIndex] = useState<number | null>(null);

  const shakeBall = () => {
    const next = Math.floor(Math.random() * ANSWERS.length);
    setAnswerIndex(next);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>
          Hãy hỏi tôi bất cứ điều gì...
        </Text>

        <Pressable
          onPress={shakeBall}
          style={({ pressed }) => [
            styles.ballWrap,
            pressed && styles.pressed,
          ]}
        >
          <Svg width={270} height={270} viewBox="0 0 270 270">
            {/* Outer ball */}
            <Circle cx={135} cy={135} r={128} fill="#D97985" />

            {/* Inner circle */}
            <Circle
              cx={135}
              cy={135}
              r={74}
              fill="#B85C69"
              stroke="#FCE9EA"
              strokeWidth={4}
            />

            {/* Answer triangle */}
            {answerIndex !== null && (
              <Polygon
                points="135,78 78,175 192,175"
                fill="#FBD4D6"
              />
            )}
          </Svg>

          <View style={styles.textOverlay} pointerEvents="none">
            {answerIndex === null ? (
              <Text style={styles.eightText}>8</Text>
            ) : (
              <Text style={styles.answerText}>
                {ANSWERS[answerIndex]}
              </Text>
            )}
          </View>
        </Pressable>

        <Text style={styles.hint}>
          Chạm vào quả cầu để nhận câu trả lời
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
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#713C45',
    marginBottom: 28,
  },
  ballWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  textOverlay: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: 120,
    height: 120,
  },
  eightText: {
    fontSize: 64,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  answerText: {
    marginTop: 18,
    fontSize: 13,
    fontWeight: '700',
    color: '#713C45',
    textAlign: 'center',
  },
  hint: {
    marginTop: 28,
    fontSize: 15,
    color: '#A65F69',
  },
});
