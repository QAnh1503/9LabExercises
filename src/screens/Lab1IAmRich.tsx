// import React from 'react';
// import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
// import Svg, { Polygon } from 'react-native-svg';

// export default function Lab1IAmRich() {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.content}>
//         <Svg width={200} height={180} viewBox="0 0 200 180">
//           {/* Top facets */}
//           <Polygon points="45,25 155,25 185,65 15,65" fill="#60A5FA" />
//           <Polygon points="45,25 100,25 75,65 15,65" fill="#BFDBFE" />
//           <Polygon points="100,25 155,25 185,65 125,65" fill="#3B82F6" />
//           <Polygon points="100,25 125,65 75,65" fill="#DBEAFE" />
//           {/* Bottom facets */}
//           <Polygon points="15,65 75,65 100,165" fill="#2563EB" />
//           <Polygon points="75,65 125,65 100,165" fill="#1D4ED8" />
//           <Polygon points="125,65 185,65 100,165" fill="#1E40AF" />
//         </Svg>
//         <Text style={styles.title}>I Am Rich</Text>
//         <Text style={styles.subtitle}>Lab 1 — Basic UI & Assets / SVG</Text>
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
//     padding: 24,
//   },
//   title: {
//     marginTop: 24,
//     fontSize: 32,
//     fontWeight: '700',
//     color: '#FFFFFF',
//     letterSpacing: 1.5,
//   },
//   subtitle: {
//     marginTop: 8,
//     fontSize: 14,
//     color: '#B9CBE8',
//   },
// });

import React from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';

export default function Lab1IAmRich() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Svg width={200} height={180} viewBox="0 0 200 180">
          {/* Top facets */}
          <Polygon points="45,25 155,25 185,65 15,65" fill="#E9969F" />
          <Polygon points="45,25 100,25 75,65 15,65" fill="#FCE9EA" />
          <Polygon points="100,25 155,25 185,65 125,65" fill="#D97985" />
          <Polygon points="100,25 125,65 75,65" fill="#FBD4D6" />

          {/* Bottom facets */}
          <Polygon points="15,65 75,65 100,165" fill="#E9969F" />
          <Polygon points="75,65 125,65 100,165" fill="#D97985" />
          <Polygon points="125,65 185,65 100,165" fill="#B85C69" />
        </Svg>

        <Text style={styles.title}>I Am Rich</Text>

        <Text style={styles.subtitle}>
          Lab 1 — Basic UI & Assets / SVG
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
    padding: 24,
  },
  title: {
    marginTop: 24,
    fontSize: 32,
    fontWeight: '700',
    color: '#713C45',
    letterSpacing: 1.5,
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: '#A65F69',
  },
});
