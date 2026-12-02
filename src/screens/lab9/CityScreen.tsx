import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';

type Props = NativeStackScreenProps<RootStackParamList, 'Lab9City'>;

export default function CityScreen({ navigation }: Props) {
  const [cityName, setCityName] = useState('');

  const handleSubmit = () => {
    if (!cityName.trim()) return;
    navigation.navigate('Lab9', { cityName: cityName.trim() });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Tìm thời tiết theo thành phố</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tên thành phố (vd: Hanoi, London, Tokyo)"
          placeholderTextColor="#A65F69"
          value={cityName}
          onChangeText={setCityName}
          returnKeyType="search"
          onSubmitEditing={handleSubmit}
          autoFocus
        />

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
        >
          <Text style={styles.btnText}>Get Weather</Text>
        </Pressable>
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
    padding: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#713C45',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FCE9EA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#DFA0A6',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#713C45',
  },
  btn: {
    marginTop: 20,
    backgroundColor: '#D97985',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
