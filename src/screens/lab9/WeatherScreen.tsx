import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../types/navigation';
import {
  fetchWeatherByCity,
  fetchWeatherByLocation,
  getWeatherIcon,
  getWeatherMessage,
  WeatherData,
} from '../../services/weatherService';

type Props = NativeStackScreenProps<RootStackParamList, 'Lab9'>;

export default function WeatherScreen({ navigation, route }: Props) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadByLocation = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByLocation();
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải thời tiết.');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadByCity = useCallback(async (cityName: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeatherByCity(cityName);
      setWeather(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tải thời tiết.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const selectedCity = route.params?.cityName;
    if (selectedCity) {
      loadByCity(selectedCity);
    } else {
      loadByLocation();
    }
  }, [route.params?.cityName, loadByCity, loadByLocation]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <Pressable
          onPress={loadByLocation}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
        >
          <MaterialIcons name="near-me" size={26} color="#B85C69" />
        </Pressable>

        {weather && !loading && !error && (
          <View style={styles.cityPill}>
            <MaterialIcons name="location-on" size={16} color="#B85C69" />
            <Text style={styles.cityPillText}>{weather.cityName}</Text>
          </View>
        )}

        <Pressable
          onPress={() => navigation.navigate('Lab9City')}
          style={({ pressed }) => [styles.iconBtn, pressed && styles.pressed]}
        >
          <MaterialIcons name="location-city" size={26} color="#B85C69" />
        </Pressable>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#D97985" />
          <Text style={styles.statusText}>Đang tải dữ liệu thời tiết...</Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <MaterialIcons name="error-outline" size={56} color="#B85C69" />
          <Text style={styles.errorText}>{error}</Text>
          <Pressable
            onPress={() => navigation.navigate('Lab9City')}
            style={styles.retryBtn}
          >
            <Text style={styles.retryBtnText}>Tìm theo tên thành phố</Text>
          </Pressable>
        </View>
      ) : weather ? (
        <View style={styles.weatherWrap}>
          <View style={styles.heroCard}>
            <Text style={styles.weatherEmoji}>
              {getWeatherIcon(weather.condition)}
            </Text>
            <Text style={styles.tempText}>{weather.temperature}°C</Text>
            <Text style={styles.descText}>{weather.description}</Text>
          </View>

          <View style={styles.adviceCard}>
            <Text style={styles.adviceLabel}>GỢI Ý HÔM NAY</Text>
            <Text style={styles.messageText}>
              {getWeatherMessage(weather.temperature)}
            </Text>
          </View>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBD4D6',
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FCE9EA',
    borderWidth: 1,
    borderColor: '#DFA0A6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  cityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#FCE9EA',
    borderWidth: 1,
    borderColor: '#DFA0A6',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  cityPillText: {
    color: '#713C45',
    fontSize: 15,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  statusText: {
    marginTop: 14,
    color: '#A65F69',
    fontSize: 16,
  },
  errorText: {
    marginTop: 14,
    color: '#713C45',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  retryBtn: {
    marginTop: 20,
    backgroundColor: '#D97985',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  weatherWrap: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  heroCard: {
    backgroundColor: '#FCE9EA',
    borderRadius: 24,
    paddingVertical: 36,
    paddingHorizontal: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DFA0A6',
  },
  weatherEmoji: {
    fontSize: 76,
    marginBottom: 8,
  },
  tempText: {
    fontSize: 72,
    fontWeight: '800',
    color: '#713C45',
  },
  descText: {
    marginTop: 6,
    fontSize: 18,
    color: '#A65F69',
    textTransform: 'capitalize',
    textAlign: 'center',
  },
  adviceCard: {
    backgroundColor: '#FCE9EA',
    borderRadius: 18,
    paddingVertical: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#DFA0A6',
  },
  adviceLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B85C69',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  messageText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#713C45',
    textAlign: 'center',
    lineHeight: 28,
  },
});
