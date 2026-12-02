// import React from 'react';
// import {
//   FlatList,
//   Pressable,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { RootStackParamList } from '../types/navigation';

// type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

// interface LabItem {
//   id: string;
//   title: string;
//   subtitle: string;
//   badge: string;
//   route: keyof RootStackParamList;
//   color: string;
// }

// const LABS: LabItem[] = [
//   {
//     id: '1',
//     title: 'Lab 1: I Am Rich',
//     subtitle: 'Tạo app cơ bản, hiển thị hình ảnh & AppBar',
//     badge: 'UI Cơ bản',
//     route: 'Lab1',
//     color: '#1D4ED8',
//   },
//   {
//     id: '2',
//     title: 'Lab 2: MiCard',
//     subtitle: 'Danh thiếp cá nhân với Flexbox, Card & Icons',
//     badge: 'Layout',
//     route: 'Lab2',
//     color: '#2563EB',
//   },
//   {
//     id: '3',
//     title: 'Lab 3: Dicee',
//     subtitle: 'Tung 2 viên xúc xắc ngẫu nhiên với useState',
//     badge: 'State',
//     route: 'Lab3',
//     color: '#1E40AF',
//   },
//   {
//     id: '4',
//     title: 'Lab 4: Magic 8 Ball',
//     subtitle: 'Quả cầu tiên tri trả lời ngẫu nhiên khi chạm',
//     badge: 'Challenge',
//     route: 'Lab4',
//     color: '#3B82F6',
//   },
//   {
//     id: '5',
//     title: 'Lab 5: Xylophone',
//     subtitle: 'Đàn 7 phím màu sắc phát âm thanh với expo-audio',
//     badge: 'Audio',
//     route: 'Lab5',
//     color: '#1D4ED8',
//   },
//   {
//     id: '6',
//     title: 'Lab 6: Quizzler',
//     subtitle: 'Trắc nghiệm Đúng/Sai với module OOP QuizBrain',
//     badge: 'OOP',
//     route: 'Lab6',
//     color: '#2563EB',
//   },
//   {
//     id: '7',
//     title: 'Lab 7: Destini',
//     subtitle: 'Game chọn cốt truyện rẽ nhánh (StoryBrain)',
//     badge: 'Challenge 2',
//     route: 'Lab7',
//     color: '#1E40AF',
//   },
//   {
//     id: '8',
//     title: 'Lab 8: BMI Calculator',
//     subtitle: 'Tính chỉ số BMI với Slider & chuyển màn hình',
//     badge: 'Multi-screen',
//     route: 'Lab8Input',
//     color: '#3B82F6',
//   },
//   {
//     id: '9',
//     title: 'Lab 9: Clima',
//     subtitle: 'Dự báo thời tiết GPS & OpenWeatherMap API',
//     badge: 'API / GPS',
//     route: 'Lab9',
//     color: '#1D4ED8',
//   },
// ];

// export default function HomeScreen({ navigation }: Props) {
//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.header}>
//         <Text style={styles.headerTitle}>React Native Labs (1–9)</Text>
//         <Text style={styles.headerSubtitle}>
//           Chọn một bài Lab bên dưới để trải nghiệm
//         </Text>
//       </View>

//       <FlatList
//         data={LABS}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={styles.listContent}
//         renderItem={({ item }) => (
//           <Pressable
//             style={({ pressed }) => [
//               styles.card,
//               { borderLeftColor: item.color },
//               pressed && styles.cardPressed,
//             ]}
//             onPress={() => navigation.navigate(item.route as never)}
//           >
//             <View style={styles.cardTop}>
//               <Text style={styles.cardTitle}>{item.title}</Text>
//               {/* <View style={[styles.badge, { backgroundColor: item.color }]}> */}
//                 {/* <Text style={styles.badgeText}>{item.badge}</Text> */}
//               {/* </View> */}
//             </View>
//             <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
//           </Pressable>
//         )}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#EAF2FF',
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 16,
//     paddingBottom: 12,
//     backgroundColor: '#10264A',
//     borderBottomWidth: 1,
//     borderBottomColor: '#24436B',
//   },
//   headerTitle: {
//     fontSize: 22,
//     fontWeight: '700',
//     color: '#F5F8FF',
//   },
//   headerSubtitle: {
//     fontSize: 14,
//     color: '#B9CBE8',
//     marginTop: 4,
//   },
//   listContent: {
//     padding: 16,
//     gap: 12,
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 16,
//     padding: 16,
//     borderLeftWidth: 5,
//     borderColor: '#D5E4FA',
//     borderWidth: 1,
//     shadowColor: '#17335C',
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 5,
//     elevation: 3,
//   },
//   cardPressed: {
//     opacity: 0.8,
//     transform: [{ scale: 0.99 }],
//   },
//   cardTop: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     gap: 8,
//   },
//   cardTitle: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: '#183153',
//     flex: 1,
//   },
//   badge: {
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     borderRadius: 6,
//   },
//   badgeText: {
//     color: '#FFFFFF',
//     fontSize: 11,
//     fontWeight: '600',
//   },
//   cardSubtitle: {
//     fontSize: 13,
//     color: '#526581',
//     marginTop: 6,
//   },
// });

import React from 'react';
import {
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

interface LabItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  route: keyof RootStackParamList;
  color: string;
}

const LABS: LabItem[] = [
  {
    id: '1',
    title: 'Lab 1: I Am Rich',
    subtitle: 'Tạo app cơ bản, hiển thị hình ảnh & AppBar',
    badge: 'UI Cơ bản',
    route: 'Lab1',
    color: '#D97985',
  },
  {
    id: '2',
    title: 'Lab 2: MiCard',
    subtitle: 'Danh thiếp cá nhân với Flexbox, Card & Icons',
    badge: 'Layout',
    route: 'Lab2',
    color: '#D97985',
  },
  {
    id: '3',
    title: 'Lab 3: Dicee',
    subtitle: 'Tung 2 viên xúc xắc ngẫu nhiên với useState',
    badge: 'State',
    route: 'Lab3',
    color: '#D97985',
  },
  {
    id: '4',
    title: 'Lab 4: Magic 8 Ball',
    subtitle: 'Quả cầu tiên tri trả lời ngẫu nhiên khi chạm',
    badge: 'Challenge',
    route: 'Lab4',
    color: '#D97985',
  },
  {
    id: '5',
    title: 'Lab 5: Xylophone',
    subtitle: 'Đàn 7 phím màu sắc phát âm thanh với expo-audio',
    badge: 'Audio',
    route: 'Lab5',
    color: '#D97985',
  },
  {
    id: '6',
    title: 'Lab 6: Quizzler',
    subtitle: 'Trắc nghiệm Đúng/Sai với module OOP QuizBrain',
    badge: 'OOP',
    route: 'Lab6',
    color: '#D97985',
  },
  {
    id: '7',
    title: 'Lab 7: Destini',
    subtitle: 'Game chọn cốt truyện rẽ nhánh (StoryBrain)',
    badge: 'Challenge 2',
    route: 'Lab7',
    color: '#D97985',
  },
  {
    id: '8',
    title: 'Lab 8: BMI Calculator',
    subtitle: 'Tính chỉ số BMI với Slider & chuyển màn hình',
    badge: 'Multi-screen',
    route: 'Lab8Input',
    color: '#D97985',
  },
  {
    id: '9',
    title: 'Lab 9: Clima',
    subtitle: 'Dự báo thời tiết GPS & OpenWeatherMap API',
    badge: 'API / GPS',
    route: 'Lab9',
    color: '#D97985',
  },
];

export default function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>React Native Labs (1–9)</Text>
        <Text style={styles.headerSubtitle}>
          Chọn một bài Lab bên dưới để trải nghiệm
        </Text>
      </View>

      <FlatList
        data={LABS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [
              styles.card,
              { borderLeftColor: item.color },
              pressed && styles.cardPressed,
            ]}
            onPress={() => navigation.navigate(item.route as never)}
          >
            <View style={styles.cardTop}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              {/* <View style={[styles.badge, { backgroundColor: item.color }]}> */}
                {/* <Text style={styles.badgeText}>{item.badge}</Text> */}
              {/* </View> */}
            </View>
            <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBD4D6',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#E9969F',
    borderBottomWidth: 1,
    borderBottomColor: '#DFA0A6',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#713C45',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#713C45',
    marginTop: 4,
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#FCE9EA',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 5,
    borderColor: '#DFA0A6',
    borderWidth: 1,
    shadowColor: '#713C45',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.99 }],
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#713C45',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#A65F69',
    marginTop: 6,
  },
});
