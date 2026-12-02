# Kế hoạch triển khai 9 Lab với React Native (Expo + TypeScript)

## Goal Description
Xây dựng trọn bộ **9 bài thực hành (Lab 1 → Lab 9)** chuyển thể từ lộ trình Flutter sang **React Native (Expo Managed Workflow + TypeScript)** trong **1 ứng dụng duy nhất** tại `d:\LearnCode\videcode\BT_lab_dnt`. Ứng dụng có màn hình Menu chính để chọn và trải nghiệm từng Lab, tối ưu để chạy và kiểm thử trực tiếp trên điện thoại thật qua **Expo Go**.

---

## User Review Required

> [!IMPORTANT]
> **Lưu ý về PowerShell trên Windows:** Khi kiểm tra môi trường, hệ thống có Node `v24.22.3` nhưng chính sách PowerShell đang chặn `npm.ps1`. Khi chạy lệnh cài đặt hoặc khởi động dự án, sẽ dùng `npm.cmd` / `npx.cmd` (hoặc chạy qua `cmd /c`).

> [!NOTE]
> **API Thời tiết cho Lab 9 (Clima):**
> - Lab 9 gốc sử dụng **OpenWeatherMap API** (cần API Key miễn phí).
> - Trong kế hoạch này, ứng dụng sẽ hỗ trợ cấu hình qua biến môi trường `EXPO_PUBLIC_OPENWEATHER_API_KEY`, **đồng thời tích hợp sẵn fallback sang Open-Meteo API (miễn phí, không cần API key)** nếu bạn chưa kịp đăng ký key, để app vẫn chạy được ngay dữ liệu thời tiết thật theo GPS và tên thành phố.

> [!NOTE]
> **Tài nguyên (Ảnh & Âm thanh):**
> - Các icon/hình minh họa (kim cương Lab 1, xúc xắc Lab 3, quả cầu Magic 8 Ball Lab 4, avatar Lab 2) sẽ được thiết kế bằng SVG (`react-native-svg`) hoặc ảnh PNG tạo sẵn trong `assets/` để đảm bảo sắc nét và chạy offline 100%.
> - Lab 5 (Xylophone) sẽ tạo sẵn 7 file âm thanh nốt nhạc `.wav` (C4 → B4) trong `assets/sounds/`.

---

## Proposed Changes

### 1. Kiến trúc tổng thể & Khởi tạo dự án Expo
Khởi tạo project Expo TypeScript tại `d:\LearnCode\videcode\BT_lab_dnt` và cài đặt các thư viện dùng chung.

#### Cấu trúc thư mục dự án
```text
BT_lab_dnt/
├── app/ (hoặc src/screens/)
├── assets/
│   ├── images/          # Ảnh avatar, nền truyện, v.v.
│   └── sounds/          # 7 file note1.wav -> note7.wav cho Lab 5
├── src/
│   ├── navigation/      # Cấu hình Stack Navigator (Menu -> Lab 1..9)
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── Lab1IAmRich.tsx
│   │   ├── Lab2MiCard.tsx
│   │   ├── Lab3Dicee.tsx
│   │   ├── Lab4Magic8Ball.tsx
│   │   ├── Lab5Xylophone.tsx
│   │   ├── Lab6Quizzler.tsx
│   │   ├── Lab7Destini.tsx
│   │   ├── lab8/        # InputScreen, ResultScreen, components, logic
│   │   └── lab9/        # LoadingScreen, WeatherScreen, CityScreen, services
│   ├── logic/           # Tách logic thuần (QuizBrain, StoryBrain, CalculatorBrain)
│   └── types/           # TypeScript interfaces & navigation types
├── package.json
└── tsconfig.json
```

#### Các thư viện chính cần cài đặt
- **Điều hướng:** `@react-navigation/native`, `@react-navigation/native-stack`, `react-native-screens`, `react-native-safe-area-context`
- **Icon & Đồ họa:** `@expo/vector-icons`, `react-native-svg`
- **Slider (Lab 8):** `@react-native-community/slider`
- **Âm thanh (Lab 5):** `expo-av` (hoặc `expo-audio` tùy phiên bản SDK Expo mới nhất tương thích Expo Go)
- **GPS (Lab 9):** `expo-location`

---

### 2. Chi tiết triển khai từng Lab

#### [NEW] HomeScreen & Navigation (`src/navigation/AppNavigator.tsx`, `src/screens/HomeScreen.tsx`)
- Danh sách 9 thẻ (Card) hiển thị tên Lab, mô tả ngắn, badge kiến thức chính, bấm vào để chuyển sang màn hình Lab tương ứng với nút Back về Menu.

---

#### [NEW] Lab 1: I Am Rich (`src/screens/Lab1IAmRich.tsx`)
- **Tương đương Flutter:** `Scaffold` + `AppBar` + `Center` + `Image`.
- **React Native:** `SafeAreaView`, `View` căn giữa, nền tối (`#263238`), hiển thị hình kim cương SVG/PNG sắc nét kèm tiêu đề.

---

#### [NEW] Lab 2: MiCard (`src/screens/Lab2MiCard.tsx`)
- **Tương đương Flutter:** `CircleAvatar`, `Card`, `ListTile`, `Row`, `Column`, `Divider`.
- **React Native:** Nền màu teal (`#009688`), ảnh đại diện bo tròn, tên + chức danh, đường kẻ ngang mảnh, 2 thẻ thông tin (`Số điện thoại`, `Email`) dùng `@expo/vector-icons` (`MaterialIcons`). Hỗ trợ bấm để copy hoặc gọi/gửi mail nhanh (tùy chọn).

---

#### [NEW] Lab 3: Dicee (`src/screens/Lab3Dicee.tsx`)
- **Tương đương Flutter:** `StatefulWidget`, `setState`, `Random().nextInt(6)`.
- **React Native:** `useState` lưu `leftDice` và `rightDice` (1–6). Component `DiceFace` vẽ 6 mặt xúc xắc chuẩn bằng SVG/View chấm tròn. Bấm vào bất kỳ xúc xắc nào (hoặc nút Roll) sẽ random cả 2 viên.

---

#### [NEW] Lab 4: Magic 8 Ball (`src/screens/Lab4Magic8Ball.tsx`)
- **Tương đương Flutter:** Challenge `StatefulWidget` + `Random`.
- **React Native:** `useState` lưu chỉ số câu trả lời (1–5) hoặc câu trả lời ngẫu nhiên hiện trong tam giác xanh của quả cầu số 8 khi chạm vào.

---

#### [NEW] Lab 5: Xylophone (`src/screens/Lab5Xylophone.tsx`)
- **Tương đương Flutter:** Package `audioplayers` + hàm tái sử dụng `buildKey()`.
- **React Native:** Tạo mảng cấu hình 7 phím đàn (màu sắc cầu vồng + tên nốt + file âm thanh `note1.wav` → `note7.wav`). Dùng vòng lặp `.map()` render 7 `Pressable` chiếm đều chiều cao màn hình (`flex: 1`), khi bấm sẽ phát âm thanh tương ứng.

---

#### [NEW] Lab 6: Quizzler (`src/logic/quizBrain.ts`, `src/screens/Lab6Quizzler.tsx`)
- **Tương đương Flutter:** OOP tách `Question` và `QuizBrain`.
- **React Native:**
  - `quizBrain.ts`: Class/module quản lý danh sách câu hỏi Đúng/Sai, `currentIndex`, kiểm tra đáp án, kiểm tra hết câu hỏi và reset.
  - UI: Hiển thị câu hỏi, 2 nút **True** (xanh lá) / **False** (đỏ), dãy icon `✓` / `✗` ở dưới cùng, và `Alert.alert` tổng kết điểm khi hoàn thành.

---

#### [NEW] Lab 7: Destini (`src/logic/storyBrain.ts`, `src/screens/Lab7Destini.tsx`)
- **Tương đương Flutter:** OOP tách `Story` và `StoryBrain` rẽ nhánh cốt truyện.
- **React Native:**
  - `storyBrain.ts`: Danh sách 6 nhánh truyện (cùng cấu trúc rẽ nhánh 0 → 1/2 → 3/4/5), hàm `nextStory(choiceNumber)` và `shouldShowSecondButton()`.
  - UI: Nền gradient/hình ảnh tối, đoạn truyện ở giữa, 2 nút lựa chọn ở dưới (tự ẩn nút 2 khi đến kết thúc truyện để chơi lại).

---

#### [NEW] Lab 8: BMI Calculator (`src/screens/lab8/`, `src/logic/calculatorBrain.ts`)
- **Tương đương Flutter:** Multi-screen (`Navigator.push`), Custom Widgets, `Slider`, `enum`.
- **React Native:**
  - Tách các component tái sử dụng: `ReusableCard.tsx`, `IconContent.tsx`, `RoundIconButton.tsx`.
  - `InputScreen.tsx`: Chọn giới tính (`MALE` / `FEMALE`), thanh trượt `@react-native-community/slider` chọn chiều cao (`120–220 cm`), nút `+`/`-` chỉnh cân nặng và tuổi, nút `CALCULATE`.
  - `calculatorBrain.ts`: Tính $BMI = \frac{\text{weight}}{(\text{height}/100)^2}$, phân loại (`Underweight`, `Normal`, `Overweight`) và lời khuyên.
  - `ResultScreen.tsx`: Nhận params qua React Navigation, hiển thị kết quả và nút `RE-CALCULATE`.

---

#### [NEW] Lab 9: Clima (`src/screens/lab9/`, `src/services/weatherService.ts`)
- **Tương đương Flutter:** `async/await`, `http`, `geolocator`, 3 màn hình (`Loading`, `Location`, `City`).
- **React Native:**
  - `weatherService.ts`: Xin quyền & lấy tọa độ qua `expo-location`, gọi API thời tiết bằng `fetch` (ưu tiên OpenWeatherMap nếu có API key, mặc định dùng Open-Meteo nếu chưa có key).
  - `LoadingScreen.tsx`: Hiện `ActivityIndicator` khi đang lấy GPS & thời tiết, tự chuyển sang `WeatherScreen`.
  - `WeatherScreen.tsx`: Hiển thị nhiệt độ, icon thời tiết, tên thành phố, lời khuyên mặc đồ; có nút làm mới GPS và nút mở `CityScreen`.
  - `CityScreen.tsx`: Ô nhập tên thành phố (`TextInput`) và trả kết quả về `WeatherScreen`.

---

## Verification Plan

### Automated Tests
- Kiểm tra biên dịch TypeScript toàn dự án không có lỗi:
  ```powershell
  cmd /c "npx tsc --noEmit"
  ```
- Viết unit test (dùng Jest / `node --test` cho các module logic thuần):
  - `quizBrain.ts`: Kiểm tra chuyển câu hỏi, chấm điểm, reset khi hết danh sách.
  - `storyBrain.ts`: Kiểm tra rẽ nhánh đúng theo lựa chọn 1 & 2, ẩn nút 2 ở các nhánh kết thúc.
  - `calculatorBrain.ts`: Kiểm tra công thức BMI và phân loại kết quả.

### Manual Verification (Trên điện thoại qua Expo Go)
1. Chạy `cmd /c "npx expo start"`, quét mã QR bằng app **Expo Go** trên điện thoại.
2. Kiểm tra Menu chính hiển thị đủ 9 Lab và điều hướng qua lại mượt mà.
3. Mở từng Lab (1 → 9) kiểm tra giao diện không bị tràn màn hình/tai thỏ, xúc xắc & Magic 8 Ball đổi ngẫu nhiên, Xylophone phát đủ 7 nốt nhạc có âm thanh, Quizzler & Destini chạy đúng logic, BMI Calculator tính đúng và chuyển màn hình kết quả, Clima lấy được GPS (hoặc nhập tên thành phố) và hiển thị nhiệt độ thật.
