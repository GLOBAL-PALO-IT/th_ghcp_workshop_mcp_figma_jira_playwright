# Playwright Test Creation from Jira Story
> สร้าง E2E test cases ด้วย Playwright จาก Jira Story โดยอัตโนมัติ

## ขั้นตอนการทำงาน

### 1. เลือก Jira Story
- ถ้าผู้ใช้ไม่ระบุ Story ให้ถามว่าต้องการ Story ไหน
- แสดงรายการ Stories ที่มีให้เลือก (เรียงตามหมายเลข 1, 2, 3, ...)
- รอให้ผู้ใช้เลือก Story ที่ต้องการก่อนดำเนินการต่อ

### 2. สรุปแผนการทำงาน
- วิเคราะห์ Acceptance Criteria (AC) จาก Story ที่เลือก
- สรุปสิ่งที่จะทำในรูปแบบ:
  ```
  📋 สรุปแผนการสร้าง Test Cases
  
  Story: [Story Key] - [Story Title]
  
  🎯 Acceptance Criteria ที่พบ:
  1. AC #1: [รายละเอียด]
  2. AC #2: [รายละเอียด]
  ...
  
  ✅ Test Cases ที่จะสร้าง:
  1. Test Case: [ชื่อ test case]
     - จาก AC: #[หมายเลข AC]
     - Steps: [สรุปขั้นตอนหลัก]
  
  2. Test Case: [ชื่อ test case]
     - จาก AC: #[หมายเลข AC]
     - Steps: [สรุปขั้นตอนหลัก]
  ...
  
  💡 Test Cases แนะนำเพิ่มเติม (ถ้ามี):
  1. [Test case แนะนำที่ 1] - [เหตุผล]
  2. [Test case แนะนำที่ 2] - [เหตุผล]
  ...
  
  คุณต้องการให้เพิ่ม test cases แนะนำไหมครับ? (ระบุหมายเลขที่ต้องการ เช่น 2, 3, 5 หรือ all หรือ ไม่เพิ่ม)
  ```
- **รอการยืนยันจากผู้ใช้ก่อนดำเนินการต่อ**

### 3. สร้าง Test Cases
- สร้าง test cases **เฉพาะตาม AC ที่ระบุใน Story เท่านั้น**
- **ห้ามเติมหรือสมมติ functionality ที่ไม่มีใน AC**
- แต่ละ test case ต้องครอบคลุม:
  - ชื่อ test ที่ชัดเจน (describe และ test/it)
  - ขั้นตอนการทดสอบตาม AC
  - การ verify ผลลัพธ์ที่คาดหวัง
- ใช้ best practices ของ Playwright:
  - Page Object Pattern (ถ้าเหมาะสม)
  - Proper selectors (data-testid, role-based)
  - Async/await properly
  - Good assertions

### 4. Test Cases แนะนำเพิ่มเติม
ถ้ามี test cases ที่ควรทำเพิ่มเติม (นอกเหนือจาก AC) ให้:
- แสดงรายการ test cases แนะนำพร้อมเหตุผล
- **ถามผู้ใช้ว่าต้องการเพิ่ม test cases ไหนบ้าง**
- รอให้ผู้ใช้ระบุหมายเลข (เช่น 2, 3, 5) หรือ "all" หรือ "ไม่เพิ่ม"
- สร้างเฉพาะ test cases ที่ผู้ใช้เลือกเท่านั้น

## กฎการสร้าง Test

### ✅ ต้องทำ (DO)
1. สร้าง test ตาม AC ที่ระบุใน Story อย่างเคร่งครัด
2. ใช้ชื่อ file และ describe ที่สื่อความหมาย
3. เขียน test ที่ clear และ maintainable
4. ใช้ proper assertions
5. Handle async operations properly
6. ใช้ locators ที่ stable (data-testid, role, label)
7. แบ่ง test cases ตามหมวดหมู่ที่ชัดเจน
8. เพิ่ม comments อธิบายขั้นตอนที่ซับซ้อน

### ❌ ห้ามทำ (DON'T)
1. **ห้ามเติม functionality ที่ไม่มีใน AC**
2. **ห้ามสมมติ business logic ที่ไม่ได้ระบุ**
3. ห้ามใช้ sleep() หรือ wait() แบบ hard-coded
4. ห้ามใช้ fragile selectors (class, complex CSS)
5. ห้ามสร้าง test cases ที่ไม่เกี่ยวข้องกับ Story
6. ห้าม skip test cases จาก AC โดยไม่มีเหตุผล

## โครงสร้างไฟล์ Test

```
e2e/
├── [feature-name].spec.js  # Main test file
└── fixtures/               # Test data (if needed)
    └── [feature-name]-data.js
```

## Template การเขียน Test

```javascript
import { test, expect } from '@playwright/test';

test.describe('[Feature Name] - [Story Key]', () => {
  test.beforeEach(async ({ page }) => {
    // Setup: Navigate to the page
    await page.goto('/[page-url]');
  });

  test('[AC #1] - [Test description]', async ({ page }) => {
    // Arrange: Setup test data or state
    
    // Act: Perform actions
    
    // Assert: Verify expected results
  });

  test('[AC #2] - [Test description]', async ({ page }) => {
    // Test implementation
  });
});
```

## ตัวอย่างการใช้งาน

**ผู้ใช้:** สร้าง test สำหรับ emission factors page

**Copilot:**
```
คุณต้องการสร้าง test สำหรับ Story ไหนครับ?

📝 Stories ที่พบ:
1. ECS-101: Emission Factors - Display List
2. ECS-102: Emission Factors - Search and Filter
3. ECS-103: Emission Factors - Responsive Design

กรุณาเลือกหมายเลข Story (1, 2, 3, ...)
```

**ผู้ใช้:** 2

**Copilot:**
```
📋 สรุมแผนการสร้าง Test Cases

Story: ECS-102 - Emission Factors - Search and Filter

🎯 Acceptance Criteria ที่พบ:
1. AC #1: ผู้ใช้สามารถค้นหา emission factors ด้วยชื่อได้
2. AC #2: ผู้ใช้สามารถกรอง emission factors ตามหมวดหมู่ได้
3. AC #3: แสดงผลลัพธ์ที่ตรงกับเงื่อนไขการค้นหา

✅ Test Cases ที่จะสร้าง:
1. Test Case: Search by name returns correct results
   - จาก AC: #1, #3
   - Steps: กรอกคำค้นหา → กด search → verify ผลลัพธ์

2. Test Case: Filter by category shows filtered items
   - จาก AC: #2, #3
   - Steps: เลือก category → verify รายการที่แสดง

3. Test Case: Combine search and filter works correctly
   - จาก AC: #1, #2, #3
   - Steps: กรอกคำค้นหา + เลือก category → verify ผลลัพธ์

💡 Test Cases แนะนำเพิ่มเติม:
1. Clear search resets results - เพื่อทดสอบ UX ที่สมบูรณ์
2. Empty search results shows appropriate message - edge case handling
3. Search with special characters - data validation

คุณต้องการให้เพิ่ม test cases แนะนำไหมครับ? (ระบุหมายเลข เช่น 1, 2 หรือ all หรือ ไม่เพิ่ม)
```

**ผู้ใช้:** 1, 3

**Copilot:** 
*สร้าง test cases ตาม AC ทั้ง 3 ข้อ + test cases แนะนำข้อ 1 และ 3*

## หมายเหตุ
- ถ้า Story มี Figma link ให้ reference ในความคิดเห็น
- ถ้าพบ AC ที่ไม่ชัดเจน ให้ถามผู้ใช้ก่อน
- Test cases ควรทำงานบน multiple browsers ตาม playwright.config.js
- ควร responsive ตาม viewport ที่กำหนดใน config
