import * as Location from 'expo-location';

export interface WeatherData {
  temperature: number;
  condition: number;
  cityName: string;
  description: string;
}

const API_BASE = 'https://api.openweathermap.org/data/2.5/weather';

function getApiKey(): string {
  return process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY ?? '';
}

export function getWeatherIcon(condition: number): string {
  if (condition < 300) return '🌩';
  if (condition < 400) return '🌧';
  if (condition < 600) return '☔️';
  if (condition < 700) return '☃️';
  if (condition < 800) return '🌫';
  if (condition === 800) return '☀️';
  if (condition <= 804) return '☁️';
  return '🤷‍';
}

export function getWeatherMessage(temp: number): string {
  if (temp > 25) return 'Trời nóng, đi ăn kem thôi 🍦';
  if (temp > 20) return 'Thời tiết mát mẻ, mặc đồ ngắn thoải mái 👕';
  if (temp < 10) return 'Trời rất lạnh, nhớ quàng khăn và đeo găng tay 🧣🧤';
  return 'Trời hơi se lạnh, nhớ mang theo áo khoác 🧥';
}

async function fetchWeather(url: string): Promise<WeatherData> {
  const response = await fetch(url);
  if (response.status === 401) {
    throw new Error(
      'API key chưa được kích hoạt hoặc không hợp lệ (401). Nếu vừa tạo key trên OpenWeatherMap, hãy đợi 10–30 phút rồi thử lại.'
    );
  }
  if (response.status === 404) {
    throw new Error('Không tìm thấy thành phố này.');
  }
  if (!response.ok) {
    throw new Error(`Lỗi máy chủ thời tiết (HTTP ${response.status}).`);
  }

  const data = await response.json();
  return {
    temperature: Math.round(data.main.temp),
    condition: data.weather[0].id,
    cityName: data.name,
    description: data.weather[0].description,
  };
}

export async function fetchWeatherByLocation(): Promise<WeatherData> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('Thiếu EXPO_PUBLIC_OPENWEATHER_API_KEY trong file .env.');
  }

  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error(
      'Chưa được cấp quyền truy cập vị trí (GPS). Bạn vẫn có thể tìm theo tên thành phố.'
    );
  }

  const location = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Balanced,
  });

  const { latitude, longitude } = location.coords;
  const url = `${API_BASE}?lat=${latitude}&lon=${longitude}&appid=${apiKey}&units=metric&lang=vi`;
  const weather = await fetchWeather(url);

  try {
    const places = await Location.reverseGeocodeAsync({ latitude, longitude });
    if (places.length > 0) {
      const place = places[0];
      const city = place.city || place.region || place.subregion;
      if (city) {
        weather.cityName = city;
      }
    }
  } catch {
    // Fallback to OpenWeatherMap city name if reverse geocoding fails
  }

  return weather;
}

export async function fetchWeatherByCity(
  cityName: string
): Promise<WeatherData> {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error('Thiếu EXPO_PUBLIC_OPENWEATHER_API_KEY trong file .env.');
  }

  const trimmed = cityName.trim();
  if (!trimmed) {
    throw new Error('Vui lòng nhập tên thành phố.');
  }

  const url = `${API_BASE}?q=${encodeURIComponent(trimmed)}&appid=${apiKey}&units=metric&lang=vi`;
  return fetchWeather(url);
}
