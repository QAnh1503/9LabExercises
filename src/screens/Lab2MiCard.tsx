// import React from 'react';
// import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import { MaterialIcons } from '@expo/vector-icons';

// export default function Lab2MiCard() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <View style={styles.avatar}>
//           <MaterialIcons name="person" size={64} color="#2563EB" />
//         </View>

//         <Text style={styles.name}>Nguyễn Hữu Quỳnh Anh</Text>
//         <Text style={styles.role}>FULL STACK DEVELOPER</Text>

//         <View style={styles.divider} />

//         <View style={styles.card}>
//           <MaterialIcons name="phone" size={24} color="#2563EB" />
//           <Text style={styles.cardText}>+84 399 589 895</Text>
//         </View>

//         <View style={styles.card}>
//           <MaterialIcons name="email" size={24} color="#2563EB" />
//           <Text style={styles.cardText}>anhnhq.23it@vku.udn.vn</Text>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0B1E3D',
//   },
//   content: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 24,
//   },
//   avatar: {
//     width: 110,
//     height: 110,
//     borderRadius: 55,
//     backgroundColor: '#DBEAFE',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 3,
//     borderColor: '#FFFFFF',
//   },
//   name: {
//     marginTop: 16,
//     fontSize: 32,
//     fontWeight: '700',
//     color: '#FFFFFF',
//   },
//   role: {
//     marginTop: 4,
//     fontSize: 15,
//     fontWeight: '600',
//     color: '#B9CBE8',
//     letterSpacing: 2.5,
//   },
//   divider: {
//     width: 150,
//     height: 1,
//     backgroundColor: '#31517C',
//     marginVertical: 20,
//   },
//   card: {
//     width: '100%',
//     backgroundColor: '#FFFFFF',
//     borderRadius: 14,
//     paddingVertical: 14,
//     paddingHorizontal: 18,
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: 14,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   cardText: {
//     marginLeft: 18,
//     fontSize: 16,
//     color: '#183153',
//     fontWeight: '500',
//   },
// });

import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export default function Lab2MiCard() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.avatar}>
          <MaterialIcons name="person" size={64} color="#D97985" />
        </View>

        <Text style={styles.name}>Nguyễn Hữu Quỳnh Anh</Text>
        <Text style={styles.role}>FULL STACK DEVELOPER</Text>

        <View style={styles.divider} />

        <View style={styles.card}>
          <MaterialIcons name="phone" size={24} color="#D97985" />
          <Text style={styles.cardText}>+84 399 589 895</Text>
        </View>

        <View style={styles.card}>
          <MaterialIcons name="email" size={24} color="#D97985" />
          <Text style={styles.cardText}>anhnhq.23it@vku.udn.vn</Text>
        </View>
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
    paddingHorizontal: 24,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: '#FCE9EA',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  name: {
    marginTop: 16,
    fontSize: 32,
    fontWeight: '700',
    color: '#713C45',
  },
  role: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: '600',
    color: '#A65F69',
    letterSpacing: 2.5,
  },
  divider: {
    width: 150,
    height: 1,
    backgroundColor: '#DFA0A6',
    marginVertical: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
    shadowColor: '#713C45',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  cardText: {
    marginLeft: 18,
    fontSize: 16,
    color: '#713C45',
    fontWeight: '500',
  },
});
