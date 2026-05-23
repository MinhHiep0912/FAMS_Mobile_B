# 📱 FAMS Mobile - Field Attendance Management System

> Ứng dụng chấm công ngoài công trình dành cho nhân viên xây dựng, kỹ thuật viên thực địa

[![React Native](https://img.shields.io/badge/React_Native-0.72.6-61DAFB?logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0.4-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📋 MỤC LỤC

- [Tổng quan](#-tổng-quan)
- [Tính năng](#-tính-năng-chính-mvp)
- [Công nghệ sử dụng](#️-công-nghệ-sử-dụng)
- [Cấu trúc dự án](#-cấu-trúc-dự-án)
- [Yêu cầu hệ thống](#-yêu-cầu-hệ-thống)
- [Cài đặt & Chạy](#-cài-đặt--chạy)
- [Tài khoản demo](#-tài-khoản-demo)
- [Luồng xử lý](#-luồng-xử-lý-chính)
- [Phân quyền](#-phân-quyền--bảo-mật)
- [Xử lý lỗi thường gặp](#-xử-lý-lỗi-thường-gặp)

---

## 🎯 TỔNG QUAN

**FAMS Mobile** là ứng dụng chấm công dành cho nhân viên làm việc ngoài công trình (xây dựng, kỹ thuật thực địa, giám sát...). Ứng dụng hỗ trợ check-in/out bằng GPS, xác thực khuôn mặt, phân quyền theo vai trò (Employee, Supervisor, HR, Admin).

### Phiên bản hiện tại: **v1.0.0 - MVP**

---

## ✅ TÍNH NĂNG CHÍNH (MVP)

| Module | Tính năng | Trạng thái |
|--------|-----------|-------------|
| 🔐 **Authentication** | Đăng nhập/Đăng xuất | ✅ |
| | Xem/Sửa thông tin cá nhân | ✅ |
| | Phân quyền theo vai trò (RBAC) | ✅ |
| 📍 **Check-in/out** | Check-in bằng GPS (mock) | ✅ |
| | Kiểm tra khoảng cách công trình | ✅ |
| | Xác thực khuôn mặt (mock) | ✅ |
| | Check-out | ✅ |
| 📋 **History** | Xem lịch sử chấm công | ✅ |
| | Lọc theo ngày/loại | ✅ |
| 📊 **Report** | Xem tổng hợp công | ✅ |
| | Thống kê nhanh | ✅ |
| 👥 **Role-based** | Employee (4 tabs) | ✅ |
| | Supervisor (5 tabs + team) | ✅ |
| | HR/Admin (5 tabs + full features) | ✅ |

---

## 🛠️ CÔNG NGHỆ SỬ DỤNG

| Thành phần | Công nghệ | Phiên bản |
|------------|-----------|-----------|
| **Mobile Framework** | React Native | 0.72.6 |
| **Ngôn ngữ** | TypeScript | 5.0.4 |
| **Navigation** | React Navigation | 6.x |
| **Local Storage** | AsyncStorage | 1.19.0 |
| **State Management** | React Context API | - |
| **Styling** | StyleSheet | - |

---

## 📁 CẤU TRÚC DỰ ÁN

```
fams-mobile/
├── src/
│   ├── App.tsx                    # Entry point
│   │
│   ├── auth/                      # Authentication & Authorization
│   │   ├── context/
│   │   │   └── AuthContext.tsx   # Auth state provider
│   │   └── permissions/
│   │       ├── Permission.ts     # Atomic permissions enum
│   │       ├── roles.ts          # Role → Permission mapping
│   │       └── permissionGuard.ts # Hooks: usePermission, useRole
│   │
│   ├── screens/                   # Màn hình theo role
│   │   ├── auth/
│   │   │   └── LoginScreen.tsx
│   │   ├── employee/              # Employee screens
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── CheckInScreen.tsx
│   │   │   ├── HistoryScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   ├── supervisor/            # Supervisor screens
│   │   │   ├── TeamScreen.tsx
│   │   │   └── SiteDashboardScreen.tsx
│   │   └── hr/                    # HR/Admin screens
│   │       ├── DashboardScreen.tsx
│   │       ├── EmployeesScreen.tsx
│   │       ├── SitesScreen.tsx
│   │       └── ReportsScreen.tsx
│   │
│   ├── navigation/                # Điều hướng theo role
│   │   ├── AppNavigator.tsx
│   │   ├── EmployeeNavigator.tsx
│   │   ├── SupervisorNavigator.tsx
│   │   └── HRNavigator.tsx
│   │
│   ├── components/                # Reusable components
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   └── RoleBasedComponent.tsx
│   │   └── layout/
│   │
│   ├── services/                  # Services
│   │   ├── storage.ts            # AsyncStorage wrapper
│   │   ├── auditLog.ts           # Audit log
│   │   └── mockData.ts           # Mock data
│   │
│   ├── types/                     # TypeScript definitions
│   │   ├── user.types.ts
│   │   └── attendance.types.ts
│   │
│   └── styles/                    # Global styles
│       ├── colors.ts
│       ├── typography.ts
│       ├── spacing.ts
│       └── globalStyles.ts
│
├── android/                       # Native Android code
├── ios/                           # Native iOS code
├── package.json
├── tsconfig.json
└── README.md
```

---

## 💻 YÊU CẦU HỆ THỐNG

| Công cụ | Phiên bản | Ghi chú |
|---------|-----------|---------|
| Node.js | ≥ 18.x | LTS version |
| npm | ≥ 9.x | hoặc yarn |
| JDK | 11 | Chỉ Android |
| Android Studio | 2022.x | Chỉ Android |
| Xcode | 14.x | Chỉ iOS (MacOS) |
| CocoaPods | 1.12.x | Chỉ iOS |

---

## 🚀 CÀI ĐẶT & CHẠY

### 1. Clone repository

```bash
git clone https://github.com/MinhHiep0912/FAMS_Mobile_B.git
cd FAMS_Mobile_B
```

### 2. Cài đặt dependencies

```bash
npm install
# hoặc
yarn install
```

### 3. Cài đặt iOS dependencies (Chỉ MacOS)

```bash
cd ios && pod install && cd ..
```

### 4. Chạy ứng dụng

```bash
# Android (cần mở emulator hoặc kết nối device)
npm run android

# iOS (Chỉ MacOS)
npm run ios

# Chạy Metro bundler riêng
npm start
```

### 5. Build APK (Release)

```bash
cd android
./gradlew assembleRelease
# APK tại: android/app/build/outputs/apk/release/
```

---

## 👥 TÀI KHOẢN DEMO

| Vai trò | Email | Mật khẩu |
|---------|-------|----------|
| 👤 Nhân viên | nguyenvanan@fams.com | 123456 |
| 👔 Giám sát | truongphong@fams.com | 123456 |
| 📋 HR Manager | hr@fams.com | 123456 |
| ⚙️ Admin | admin@fams.com | 123456 |

---

## 🔄 LUỒNG XỬ LÝ CHÍNH

### 1. Luồng đăng nhập

```
Login Screen → Nhập email/password → AuthContext.login()
    → So khớp mock user → Lưu token + user vào AsyncStorage
    → setIsAuthenticated(true) → AppNavigator re-render
    → Chuyển sang MainNavigator (theo role)
```

### 2. Luồng Check-in

```
Home Screen → Nhấn CHECK-IN → CheckInScreen
    → Chọn công trình → Lấy vị trí GPS (mock)
    → Tính khoảng cách → Trong vòng bán kính?
    → Modal xác thực khuôn mặt → Tạo bản ghi
    → Lưu vào AsyncStorage → Cập nhật UI
```

### 3. Luồng phân quyền

```
User đăng nhập → AuthContext có user.role
    ↓
AppNavigator kiểm tra role:
    - employee → EmployeeNavigator (4 tabs)
    - supervisor → SupervisorNavigator (5 tabs)
    - hr_manager/admin → HRNavigator (5 tabs + full features)
    ↓
Trong màn hình: usePermission(Permission.XXX) → Ẩn/hiện UI
```

---

## 🔐 PHÂN QUYỀN & BẢO MẬT

### Các Role trong hệ thống

| Role | Cấp độ | Quyền đặc biệt |
|------|--------|-----------------|
| `employee` | 1 | Check-in/out, xem lịch sử cá nhân |
| `supervisor` | 2 | Xem team, nhận alert, site dashboard |
| `hr_manager` | 3 | CRUD nhân viên, công trình, báo cáo |
| `company_admin` | 4 | Cấu hình hệ thống, phân quyền |
| `super_admin` | 5 | Quản lý tenant, system logs |

### Cách kiểm tra quyền trong code

```typescript
// 1. Hook kiểm tra 1 permission
const canCheckIn = usePermission(Permission.CHECK_IN);

// 2. Component conditional rendering
<RoleBased requiredPermissions={[Permission.CREATE_EMPLOYEE]}>
  <Button title="Thêm nhân viên" />
</RoleBased>

// 3. Data-level security
const { canView } = useSiteAccess(siteId);
if (!canView) return <AccessDenied />;
```

---

## ⚠️ XỬ LÝ LỖI THƯỜNG GẶP

### 1. Lỗi "The action 'REPLACE' with payload... was not handled"

**Nguyên nhân:** Gọi `navigation.replace('Login')` từ nested navigator.

**Giải pháp:** Sử dụng `CommonActions.reset` hoặc để `AuthContext` tự chuyển màn:

```typescript
// ✅ Cách đúng
import { CommonActions } from '@react-navigation/native';

navigation.dispatch(
  CommonActions.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  })
);

// ✅ Hoặc để AuthContext tự xử lý (khuyến nghị)
const handleLogout = async () => {
  await logout(); // setUser(null), setIsAuthenticated(false)
  // Không cần gọi navigation, AppNavigator tự chuyển
};
```

### 2. Lỗi Metro bundler cache

```bash
npx react-native start --reset-cache
```

### 3. Lỗi Android build

```bash
cd android
./gradlew clean
cd ..
npm run android
```

### 4. Lỗi iOS pod install

```bash
cd ios
pod deintegrate
pod install
cd ..
```

---

## 📝 GHI CHÚ PHÁT TRIỂN

### Hiện tại đang dùng Mock Data
- Tất cả dữ liệu lưu trong **AsyncStorage**
- GPS đang dùng **tọa độ cứng** (10.794, 106.722)

### Khi tích hợp API thật
Cần sửa các file trong `services/`:
- `storage.ts` → Thay bằng API calls
- `mockData.ts` → Xóa hoặc giữ cho dev

### Cài đặt GPS thật
```bash
npm install react-native-geolocation-service @react-native-community/geolocation
```


**Happy Coding! 🚀**
