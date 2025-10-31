# GitHub Copilot Instructions

## Rules
- ตอบเป็นภาษาไทยเสมอ
- อย่าเพิ่ม business logic ใน App.js
- ไม่ต้องรัน โปรเจกต์หรือทดสอบโค้ด จะตรวจสอบผลลัพเอง
- icon download เป็น png
- implement responsive design

## Technical Stack
- **Frontend**: React.js (Functional Components + Hooks)
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **State Management**: React Query + Context API
- **Type Checking**: PropTypes
- **API**: Mock API (ไม่มี backend)

## Project Overview
โปรเจกต์ Admin Dashboard สำหรับระบบจัดการ Carbon Emission Factors

### ฟีเจอร์หลัก
1. **Dashboard** - แสดงข้อมูลภาพรวมของระบบ
2. **Emission Factors Management** - จัดการข้อมูล emission factors สำหรับการคำนวณคาร์บอน
3. **Data Query** - ค้นหาและสืบค้นข้อมูล
4. **Currency Management** - จัดการข้อมูลสกุลเงิน
5. **Account Management** - จัดการบัญชีผู้ใช้
6. **Notifications** - ระบบแจ้งเตือน
7. **Settings** - การตั้งค่าระบบ

### Emission Factors Database
#### การค้นหาและกรอง
- ค้นหาตามชื่อ, ID หรือ source
- กรองตามหมวดหมู่: Transportation, Energy, Materials, Waste, Water

#### ข้อมูลรายละเอียด
- **ID & Name**: รหัสและชื่อของ emission factor
- **Value & Unit**: ค่าและหน่วย (เช่น kgCO2e/km, kgCO2e/kWh)
- **Source**: แหล่งข้อมูล (DEFRA, EPA, IPCC Guidelines)
- **Date**: ปีข้อมูลและวันที่อัปเดตล่าสุด
- **Status**: สถานะ (Active/Inactive)
- **Usage**: จำนวนครั้งที่ใช้งาน

#### การจัดการ
- Import/Export ข้อมูล
- แก้ไขและบันทึกการเปลี่ยนแปลง
- Pagination สำหรับแสดงผล

### UI/UX Design
- **สไตล์**: Clean และ modern design
- **Layout**: Responsive ด้วย sidebar navigation
- **สี**: Slate gray, white พร้อม accent สีเขียว
- **Components**: Modern UI (tabs, tables, badges, buttons)
- **Notifications**: Toast notifications

## Code Structure

### Development Guidelines
- ใช้ Functional Components และ Hooks
- ใช้ Custom Hooks เมื่อเหมาะสม
- ใช้ PropTypes สำหรับ type checking
- ใช้ defaultProps สำหรับค่าเริ่มต้น
- ใช้ Context API สำหรับ global state
- ใช้ React Query สำหรับ data fetching และ caching

### Folder Structure
```
src/
├── components/     # Reusable components
├── pages/          # Page-specific components
├── layouts/        # Layout components
├── services/       # API calls
├── hooks/          # Custom hooks
├── context/        # Context providers
├── utils/          # Utility functions
├── assets/         # Images, fonts, etc.
├── styles/         # Global styles and theme
└── App.js          # Main app component
```

### Component Organization
- **components/**: ใช้สำหรับ components ที่ใช้ซ้ำได้
- **pages/**: ใช้สำหรับ components เฉพาะหน้า
- **layouts/**: ใช้สำหรับ layout components
- **services/**: ใช้สำหรับ API calls
- **hooks/**: ใช้สำหรับ custom hooks
- **context/**: ใช้สำหรับ context providers
- **utils/**: ใช้สำหรับ utility functions