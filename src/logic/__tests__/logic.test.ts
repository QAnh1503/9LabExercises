// @ts-nocheck
import test from 'node:test';
import assert from 'node:assert/strict';
import { QuizBrain } from '../quizBrain.ts';
import { StoryBrain } from '../storyBrain.ts';
import { calculateBmi } from '../calculatorBrain.ts';

test('QuizBrain advances, detects end, and resets', () => {
  const quiz = new QuizBrain();
  assert.equal(quiz.getCurrentIndex(), 0);
  assert.equal(quiz.getCorrectAnswer(), true);
  assert.equal(quiz.isFinished(), false);

  for (let i = 0; i < quiz.getTotalQuestions() - 1; i++) {
    quiz.nextQuestion();
  }
  assert.equal(quiz.isFinished(), true);

  quiz.reset();
  assert.equal(quiz.getCurrentIndex(), 0);
  assert.equal(quiz.isFinished(), false);
});

test('StoryBrain branches correctly and hides second button at endings', () => {
  const story = new StoryBrain();
  assert.equal(story.getStoryNumber(), 0);
  assert.equal(story.buttonShouldBeVisible(), true);

  story.nextStory(2);
  assert.equal(story.getStoryNumber(), 1);
  story.nextStory(2);
  assert.equal(story.getStoryNumber(), 3);
  assert.equal(story.buttonShouldBeVisible(), false);

  story.nextStory(1);
  assert.equal(story.getStoryNumber(), 0);
  assert.equal(story.buttonShouldBeVisible(), true);
});

test('calculateBmi classifies underweight, normal, and overweight', () => {
  const under = calculateBmi(180, 50);
  assert.equal(under.resultText, 'UNDERWEIGHT');

  const normal = calculateBmi(170, 65);
  assert.equal(normal.resultText, 'NORMAL');

  const over = calculateBmi(170, 85);
  assert.equal(over.resultText, 'OVERWEIGHT');
});
