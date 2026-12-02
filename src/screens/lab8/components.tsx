import React, { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export const BMI_COLORS = {
  background: '#FBD4D6',

  // Màu card HEIGHT, WEIGHT, AGE
  activeCard: '#FCE9EA',

  // Màu riêng cho MALE và FEMALE
  genderActiveCard: '#EFB0B7',   
  genderInactiveCard: '#FCE9EA', 

  accent: '#D97985',
  labelText: '#A65F69',
  buttonBg: '#B85C69',
};

interface ReusableCardProps {
  color: string;
  children: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export function ReusableCard({
  color,
  children,
  onPress,
  style,
}: ReusableCardProps) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={[styles.card, { backgroundColor: color }, style]}
      >
        {children}
      </Pressable>
    );
  }

  return (
    <View style={[styles.card, { backgroundColor: color }, style]}>
      {children}
    </View>
  );
}

export function IconContent({
  iconName,
  label,
}: {
  iconName: 'mars' | 'venus';
  label: string;
}) {
  return (
    <View style={styles.iconContent}>
      <FontAwesome5 name={iconName} size={56} color="#B85C69" />
      <Text style={styles.labelText}>{label}</Text>
    </View>
  );
}

export function RoundIconButton({
  iconName,
  onPress,
}: {
  iconName: 'minus' | 'plus';
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.roundBtn, pressed && styles.pressed]}
    >
      <FontAwesome5 name={iconName} size={18} color="#FFFFFF" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 18,
    margin: 8,
    padding: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DFA0A6',
  },
  iconContent: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  labelText: {
    fontSize: 16,
    color: BMI_COLORS.labelText,
    fontWeight: '600',
  },
  roundBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: BMI_COLORS.buttonBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.75,
  },
});
