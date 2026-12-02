import React, { useRef, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { StoryBrain } from '../logic/storyBrain';

export default function Lab7Destini() {
  const storyBrain = useRef(new StoryBrain()).current;
  const [, setTick] = useState(0);

  const handleChoice = (choice: 1 | 2) => {
    storyBrain.nextStory(choice);
    setTick((t) => t + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.storyContainer}>
        <Text style={styles.storyText}>{storyBrain.getStory()}</Text>
      </View>

      <View style={styles.choicesContainer}>
        <Pressable
          style={({ pressed }) => [
            styles.choiceBtn,
            styles.choice1Btn,
            pressed && styles.pressed,
          ]}
          onPress={() => handleChoice(1)}
        >
          <Text style={styles.choiceText}>{storyBrain.getChoice1()}</Text>
        </Pressable>

        {storyBrain.buttonShouldBeVisible() && (
          <Pressable
            style={({ pressed }) => [
              styles.choiceBtn,
              styles.choice2Btn,
              pressed && styles.pressed,
            ]}
            onPress={() => handleChoice(2)}
          >
            <Text style={styles.choiceText}>{storyBrain.getChoice2()}</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBD4D6',
    padding: 28,
    paddingHorizontal: 28,
    paddingVertical: 20,
  },
  storyContainer: {
    flex: 5,
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 20,
  },
  storyText: {
    fontSize: 22,
    lineHeight: 32,
    color: '#713C45',
    textAlign: 'left',
  },
  choicesContainer: {
    flex: 2,
    justifyContent: 'flex-end',
    gap: 14,
    paddingHorizontal: 25,
    paddingVertical: 20,
  },
  choiceBtn: {
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  choice1Btn: {
    backgroundColor: '#D97985',
  },
  choice2Btn: {
    backgroundColor: '#B85C69',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  choiceText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
