# Playwright E2E Testing Guide

## 📋 Story: ECS-103 - สร้างตาราง Emission Factors ใน Dashboard

### Acceptance Criteria
1. ✅ ตารางต้องแสดงข้อมูล Emission Factors ครบถ้วน (ID, Name, Category, Value, Unit, Source, Last Updated, Status, Usage, Actions)
2. ✅ ตารางต้องรองรับการแสดงผลข้อมูลจำนวนมาก (scroll/pagination)
3. ✅ ตารางต้องสามารถ sort ข้อมูลแต่ละ column ได้
4. ✅ ตารางต้องรองรับ responsive (desktop/mobile)
5. ✅ ตารางต้องแสดงข้อความ "ไม่พบข้อมูล" เมื่อไม่มีข้อมูล

## 🚀 วิธีรัน Playwright Tests

### Prerequisites
- Node.js และ npm ติดตั้งแล้ว
- Playwright ติดตั้งแล้ว (จะติดตั้งอัตโนมัติผ่าน `npm install`)

### การติดตั้ง Browsers
รัน command นี้เพื่อติดตั้ง browsers สำหรับทดสอบ:

```bash
npx playwright install
```

หรือติดตั้งเฉพาะ Chromium:

```bash
npx playwright install chromium
```

### คำสั่งรัน Tests

#### 1. รัน E2E Tests แบบ Headless (ไม่เปิด Browser)
```bash
npm run test:e2e
```

#### 2. รัน E2E Tests แบบ Headed (เปิด Browser ดู)
```bash
npm run test:e2e:headed
```

#### 3. รัน E2E Tests ใน UI Mode (แนะนำสำหรับ Debug)
```bash
npm run test:e2e:ui
```

#### 4. รัน E2E Tests แบบ Debug Mode
```bash
npm run test:e2e:debug
```

#### 5. ดู Test Report
```bash
npm run test:e2e:report
```

### รันเฉพาะ Test File ที่ต้องการ
```bash
npx playwright test e2e/emission-factors.spec.js
```

### รันเฉพาะ Test Case ที่ต้องการ
```bash
npx playwright test -g "ตารางแสดงข้อมูล Emission Factors ครบถ้วน"
```

## 📁 โครงสร้างไฟล์

```
.
├── e2e/                                    # E2E test files
│   └── emission-factors.spec.js           # Tests สำหรับ ECS-103
├── playwright.config.js                   # Playwright configuration
├── playwright-report/                     # Test reports (auto-generated)
└── test-results/                          # Test results (auto-generated)
```

## 🧪 Test Coverage

### Test Cases ที่ครอบคลุม:

1. **AC1: ตารางแสดงข้อมูลครบถ้วน**
   - ตรวจสอบว่ามีตารางแสดงผล
   - ตรวจสอบ header columns ทั้ง 10 คอลัมน์
   - ตรวจสอบว่ามีข้อมูลในตาราง
   - ตรวจสอบข้อมูลในแต่ละ cell

2. **AC2: รองรับ Pagination**
   - ตรวจสอบว่ามี pagination controls
   - ทดสอบการเปลี่ยนหน้า
   - ตรวจสอบว่าข้อมูลเปลี่ยนเมื่อเปลี่ยนหน้า

3. **AC3: สามารถ Sort ได้**
   - ทดสอบการคลิก column header เพื่อ sort
   - ตรวจสอบว่าข้อมูลเรียงลำดับเปลี่ยน

4. **AC4: รองรับ Responsive Design**
   - ทดสอบบน Mobile viewport (375x667)
   - ทดสอบบน Desktop viewport (1920x1080)
   - ตรวจสอบ horizontal scroll บน mobile
   - ตรวจสอบการแสดงผลทุก column บน desktop

5. **AC5: แสดงข้อความเมื่อไม่พบข้อมูล**
   - ทดสอบการค้นหาที่ไม่มีผลลัพธ์
   - ตรวจสอบข้อความ "ไม่พบข้อมูล"

6. **Integration Tests**
   - ทดสอบการทำงานร่วมกับ Tab navigation
   
7. **Performance Tests**
   - ตรวจสอบว่าตารางโหลดเสร็จภายใน 3 วินาที

8. **Accessibility Tests**
   - ทดสอบ keyboard navigation

## 🎯 Test Data Attributes

หน้า EmissionFactors.jsx มี `data-testid` attributes ดังนี้:

- `search-input` - ช่องค้นหา
- `emission-factors-table` - ตารางหลัก
- `table-container` - Container ของตาราง
- `table-row` - แต่ละแถวในตาราง
- `cell-id`, `cell-name`, `cell-category`, etc. - แต่ละ cell
- `pagination` - Pagination controls
- `pagination-prev`, `pagination-next` - ปุ่มเปลี่ยนหน้า
- `no-data-message` - ข้อความเมื่อไม่พบข้อมูล

## 🌐 Browsers ที่ทดสอบ

Playwright จะรัน tests บน browsers ต่อไปนี้:

- ✅ Chromium (Desktop Chrome)
- ✅ Firefox (Desktop Firefox)
- ✅ WebKit (Desktop Safari)
- ✅ Mobile Chrome (Pixel 5)
- ✅ Mobile Safari (iPhone 12)

## 📊 Test Results

หลังจากรัน tests จะได้:

1. **Console Output** - สรุปผลการทดสอบใน terminal
2. **HTML Report** - รายงานแบบละเอียดใน `playwright-report/`
3. **Screenshots** - Screenshot เมื่อ test fail
4. **Videos** - Video recording เมื่อ test fail
5. **Traces** - Debug trace สำหรับ test ที่ retry

## 🐛 Debugging Tips

### 1. ใช้ UI Mode เพื่อ Debug
```bash
npm run test:e2e:ui
```

### 2. ใช้ Debug Mode เพื่อ Step Through
```bash
npm run test:e2e:debug
```

### 3. ดู Screenshots และ Videos
```bash
open playwright-report/index.html
```

### 4. ใช้ Playwright Inspector
```bash
PWDEBUG=1 npx playwright test
```

## 📝 หมายเหตุ

- แอปจะถูกรันอัตโนมัติบน `http://localhost:3000` เมื่อรัน tests
- Playwright จะรอจนกว่าแอปจะพร้อม (timeout 120 วินาที)
- ใน CI environment จะรัน tests แบบ headless และ retry 2 ครั้งเมื่อ fail
- Tests จะรันแบบ parallel เพื่อความเร็ว

## 🔗 Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Best Practices](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)
