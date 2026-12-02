// import React from 'react';
// import { Pressable, SafeAreaView, StyleSheet, Text } from 'react-native';
// import { useAudioPlayer } from 'expo-audio';

// interface XylophoneKey {
//   note: string;
//   color: string;
//   sound: number;
// }

// const KEYS: XylophoneKey[] = [
//   { note: 'C (Đô)', color: '#E53935', sound: require('../../assets/sounds/note1.wav') },
//   { note: 'D (Rê)', color: '#FB8C00', sound: require('../../assets/sounds/note2.wav') },
//   { note: 'E (Mi)', color: '#FDD835', sound: require('../../assets/sounds/note3.wav') },
//   { note: 'F (Fa)', color: '#43A047', sound: require('../../assets/sounds/note4.wav') },
//   { note: 'G (Son)', color: '#00897B', sound: require('../../assets/sounds/note5.wav') },
//   { note: 'A (La)', color: '#1E88E5', sound: require('../../assets/sounds/note6.wav') },
//   { note: 'B (Si)', color: '#8E24AA', sound: require('../../assets/sounds/note7.wav') },
// ];

// function XylophoneKeyButton({ item }: { item: XylophoneKey }) {
//   const player = useAudioPlayer(item.sound);

//   const handlePress = () => {
//     player.seekTo(0);
//     player.play();
//   };

//   return (
//     <Pressable
//       onPress={handlePress}
//       style={({ pressed }) => [
//         styles.keyButton,
//         { backgroundColor: item.color },
//         pressed && styles.keyPressed,
//       ]}
//     >
//       <Text style={styles.keyText}>{item.note}</Text>
//     </Pressable>
//   );
// }

// export default function Lab5Xylophone() {
//   return (
//     <SafeAreaView style={styles.container}>
//       {KEYS.map((item) => (
//         <XylophoneKeyButton key={item.note} item={item} />
//       ))}
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0B1E3D',
//   },
//   keyButton: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   keyPressed: {
//     opacity: 0.75,
//   },
//   keyText: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: '#FFFFFF',
//     textShadowColor: 'rgba(0,0,0,0.3)',
//     textShadowOffset: { width: 1, height: 1 },
//     textShadowRadius: 2,
//   },
// });

import React from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text } from 'react-native';
import { useAudioPlayer } from 'expo-audio';

interface XylophoneKey {
  note: string;
  color: string;
  sound: number;
}

const KEYS: XylophoneKey[] = [
  { note: 'C (Đô)', color: '#F4A6AC', sound: require('../../assets/sounds/note1.wav') },
  { note: 'D (Rê)', color: '#F2A0A8', sound: require('../../assets/sounds/note2.wav') },
  { note: 'E (Mi)', color: '#E9969F', sound: require('../../assets/sounds/note3.wav') },
  { note: 'F (Fa)', color: '#E58B96', sound: require('../../assets/sounds/note4.wav') },
  { note: 'G (Son)', color: '#D97985', sound: require('../../assets/sounds/note5.wav') },
  { note: 'A (La)', color: '#CC6D7B', sound: require('../../assets/sounds/note6.wav') },
  { note: 'B (Si)', color: '#B85C69', sound: require('../../assets/sounds/note7.wav') },
];

function XylophoneKeyButton({ item }: { item: XylophoneKey }) {
  const player = useAudioPlayer(item.sound);

  const handlePress = () => {
    player.seekTo(0);
    player.play();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.keyButton,
        { backgroundColor: item.color },
        pressed && styles.keyPressed,
      ]}
    >
      <Text style={styles.keyText}>{item.note}</Text>
    </Pressable>
  );
}

export default function Lab5Xylophone() {
  return (
    <SafeAreaView style={styles.container}>
      {KEYS.map((item) => (
        <XylophoneKeyButton key={item.note} item={item} />
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBD4D6',
  },
  keyButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  keyPressed: {
    opacity: 0.75,
  },
  keyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    textShadowColor: 'rgba(113,60,69,0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
