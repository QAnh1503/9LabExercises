// import React, { useRef, useState } from 'react';
// import {
//   Alert,
//   Pressable,
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import { MaterialIcons } from '@expo/vector-icons';
// import { QuizBrain } from '../logic/quizBrain';

// export default function Lab6Quizzler() {
//   const quizBrain = useRef(new QuizBrain()).current;
//   const [questionText, setQuestionText] = useState(quizBrain.getQuestionText());
//   const [scoreKeeper, setScoreKeeper] = useState<boolean[]>([]);

//   const handleAnswer = (userPickedAnswer: boolean) => {
//     const isCorrect = userPickedAnswer === quizBrain.getCorrectAnswer();
//     const updatedScores = [...scoreKeeper, isCorrect];

//     if (quizBrain.isFinished()) {
//       const correctCount = updatedScores.filter(Boolean).length;
//       Alert.alert(
//         'Hoàn thành!',
//         `Bạn trả lời đúng ${correctCount}/${quizBrain.getTotalQuestions()} câu.`,
//         [
//           {
//             text: 'Làm lại',
//             onPress: () => {
//               quizBrain.reset();
//               setScoreKeeper([]);
//               setQuestionText(quizBrain.getQuestionText());
//             },
//           },
//         ]
//       );
//       setScoreKeeper(updatedScores);
//       return;
//     }

//     quizBrain.nextQuestion();
//     setScoreKeeper(updatedScores);
//     setQuestionText(quizBrain.getQuestionText());
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={styles.questionArea}>
//         <Text style={styles.progressText}>
//           Câu {quizBrain.getCurrentIndex() + 1} / {quizBrain.getTotalQuestions()}
//         </Text>
//         <Text style={styles.questionText}>{questionText}</Text>
//       </View>

//       <View style={styles.buttonsArea}>
//         <Pressable
//           style={({ pressed }) => [
//             styles.btn,
//             styles.trueBtn,
//             pressed && styles.pressed,
//           ]}
//           onPress={() => handleAnswer(true)}
//         >
//           <Text style={styles.btnText}>Đúng</Text>
//         </Pressable>

//         <Pressable
//           style={({ pressed }) => [
//             styles.btn,
//             styles.falseBtn,
//             pressed && styles.pressed,
//           ]}
//           onPress={() => handleAnswer(false)}
//         >
//           <Text style={styles.btnText}>Sai</Text>
//         </Pressable>

//         <View style={styles.scoreRow}>
//           {scoreKeeper.map((correct, index) => (
//             <MaterialIcons
//               key={index}
//               name={correct ? 'check' : 'close'}
//               size={22}
//               color={correct ? '#4CAF50' : '#F44336'}
//             />
//           ))}
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0B1E3D',
//     padding: 20,
//   },
//   questionArea: {
//     flex: 5,
//     justifyContent: 'center',
//     alignItems: 'center',
//     paddingHorizontal: 10,
//   },
//   progressText: {
//     fontSize: 14,
//     color: '#B9CBE8',
//     marginBottom: 16,
//   },
//   questionText: {
//     fontSize: 24,
//     color: '#FFFFFF',
//     textAlign: 'center',
//     lineHeight: 34,
//   },
//   buttonsArea: {
//     flex: 2,
//     justifyContent: 'flex-end',
//     gap: 14,
//   },
//   btn: {
//     paddingVertical: 18,
//     borderRadius: 10,
//     alignItems: 'center',
//   },
//   trueBtn: {
//     backgroundColor: '#21805A',
//   },
//   falseBtn: {
//     backgroundColor: '#B9384A',
//   },
//   pressed: {
//     opacity: 0.8,
//   },
//   btnText: {
//     color: '#FFFFFF',
//     fontSize: 20,
//     fontWeight: '700',
//   },
//   scoreRow: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     minHeight: 28,
//     gap: 4,
//     marginTop: 4,
//   },
// });

import React, { useRef, useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { QuizBrain } from '../logic/quizBrain';

export default function Lab6Quizzler() {
  const quizBrain = useRef(new QuizBrain()).current;
  const [questionText, setQuestionText] = useState(quizBrain.getQuestionText());
  const [scoreKeeper, setScoreKeeper] = useState<boolean[]>([]);

  const handleAnswer = (userPickedAnswer: boolean) => {
    const isCorrect = userPickedAnswer === quizBrain.getCorrectAnswer();
    const updatedScores = [...scoreKeeper, isCorrect];

    if (quizBrain.isFinished()) {
      const correctCount = updatedScores.filter(Boolean).length;
      Alert.alert(
        'Hoàn thành!',
        `Bạn trả lời đúng ${correctCount}/${quizBrain.getTotalQuestions()} câu.`,
        [
          {
            text: 'Làm lại',
            onPress: () => {
              quizBrain.reset();
              setScoreKeeper([]);
              setQuestionText(quizBrain.getQuestionText());
            },
          },
        ]
      );
      setScoreKeeper(updatedScores);
      return;
    }

    quizBrain.nextQuestion();
    setScoreKeeper(updatedScores);
    setQuestionText(quizBrain.getQuestionText());
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.questionArea}>
        <Text style={styles.progressText}>
          Câu {quizBrain.getCurrentIndex() + 1} / {quizBrain.getTotalQuestions()}
        </Text>

        <Text style={styles.questionText}>{questionText}</Text>
      </View>

      <View style={styles.buttonsArea}>
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            styles.trueBtn,
            pressed && styles.pressed,
          ]}
          onPress={() => handleAnswer(true)}
        >
          <Text style={styles.btnText}>Đúng</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.btn,
            styles.falseBtn,
            pressed && styles.pressed,
          ]}
          onPress={() => handleAnswer(false)}
        >
          <Text style={styles.btnText}>Sai</Text>
        </Pressable>

        <View style={styles.scoreRow}>
          {scoreKeeper.map((correct, index) => (
            <MaterialIcons
              key={index}
              name={correct ? 'check' : 'close'}
              size={22}
              color={correct ? '#388E5B' : '#B85C69'}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBD4D6',
    padding: 20,
  },
  questionArea: {
    flex: 5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  progressText: {
    fontSize: 14,
    color: '#A65F69',
    marginBottom: 16,
    fontWeight: '600',
  },
  questionText: {
    fontSize: 24,
    color: '#713C45',
    textAlign: 'center',
    lineHeight: 34,
    fontWeight: '600',
  },
  buttonsArea: {
    flex: 2,
    justifyContent: 'flex-end',
    gap: 14,
  },
  btn: {
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
  },
  trueBtn: {
    backgroundColor: '#D97985',
  },
  falseBtn: {
    backgroundColor: '#B85C69',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  scoreRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    minHeight: 28,
    gap: 4,
    marginTop: 4,
  },
});
