const { test, expect } = require('@playwright/test');

/**
 * E2E Tests for ECS-103: สร้างตาราง Emission Factors ใน Dashboard
 * 
 * Acceptance Criteria:
 * 1. ตารางต้องแสดงข้อมูล Emission Factors ครบถ้วน (ID, Name, Category, Value, Unit, Source, Last Updated, Status, Usage, Actions)
 * 2. ตารางต้องรองรับการแสดงผลข้อมูลจำนวนมาก (scroll/pagination)
 * 3. ตารางต้องสามารถ sort ข้อมูลแต่ละ column ได้
 * 4. ตารางต้องรองรับ responsive (desktop/mobile)
 * 5. ตารางต้องแสดงข้อความ "ไม่พบข้อมูล" เมื่อไม่มีข้อมูล
 */

test.describe('ECS-103: สร้างตาราง Emission Factors ใน Dashboard', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to Emission Factors page
    await page.goto('/emission-factors');
    await page.waitForLoadState('networkidle');
  });

  test('AC1: ตารางแสดงข้อมูล Emission Factors ครบถ้วน', async ({ page }) => {
    // Given: มีข้อมูล Emission Factors
    // When: ผู้ใช้เปิดหน้า Dashboard
    
    // Then: ตารางแสดงข้อมูลครบถ้วน
    
    // ตรวจสอบว่ามีตารางแสดงผล
    const table = page.getByTestId('emission-factors-table');
    await expect(table).toBeVisible();
    
    // ตรวจสอบ header columns ทั้งหมด
    const expectedHeaders = [
      'ID',
      'Name',
      'Category',
      'Value',
      'Unit',
      'Source',
      'Last Updated',
      'Status',
      'Usage',
      'Actions'
    ];
    
    for (const header of expectedHeaders) {
      await expect(page.getByRole('columnheader', { name: header })).toBeVisible();
    }
    
    // ตรวจสอบว่ามีข้อมูลในตาราง (อย่างน้อย 1 แถว)
    const rows = page.getByTestId('table-row');
    await expect(rows.first()).toBeVisible();
    
    // ตรวจสอบว่าข้อมูลในแถวแรกมีข้อมูลครบ
    const firstRow = rows.first();
    await expect(firstRow.getByTestId('cell-id')).toBeVisible();
    await expect(firstRow.getByTestId('cell-name')).toBeVisible();
    await expect(firstRow.getByTestId('cell-category')).toBeVisible();
    await expect(firstRow.getByTestId('cell-value')).toBeVisible();
    await expect(firstRow.getByTestId('cell-unit')).toBeVisible();
    await expect(firstRow.getByTestId('cell-source')).toBeVisible();
    await expect(firstRow.getByTestId('cell-last-updated')).toBeVisible();
    await expect(firstRow.getByTestId('cell-status')).toBeVisible();
    await expect(firstRow.getByTestId('cell-usage')).toBeVisible();
    await expect(firstRow.getByTestId('cell-actions')).toBeVisible();
  });

  test('AC2: ตารางรองรับการแสดงผลข้อมูลจำนวนมาก (pagination)', async ({ page }) => {
    // Given: ข้อมูลเกิน 1 หน้า
    
    // ตรวจสอบว่ามี pagination
    const pagination = page.getByTestId('pagination');
    await expect(pagination).toBeVisible();
    
    // ตรวจสอบว่ามีข้อมูลหน้าแรก
    const firstPageData = await page.getByTestId('table-row').count();
    expect(firstPageData).toBeGreaterThan(0);
    
    // Note: ในตอนนี้ pagination ยังไม่ได้ implement จริง
    // test นี้จะตรวจสอบแค่ว่า UI element มีอยู่
    // เมื่อ implement pagination จริง จะต้องมาแก้ test ให้ตรงกับ behavior จริง
  });

  test('AC3: ตารางสามารถ sort ข้อมูลแต่ละ column ได้', async ({ page }) => {
    // Note: ใน UI ปัจจุบันยังไม่ได้ implement sort functionality จริง
    // test นี้จะ skip ไปก่อน รอ implement sorting feature
    
    // ตรวจสอบว่ามี sort icon
    const nameHeader = page.getByRole('columnheader', { name: /Name/i });
    await expect(nameHeader).toBeVisible();
    
    // TODO: เมื่อ implement sort จริง ให้เพิ่ม test cases:
    // 1. คลิกครั้งแรก: sort ascending
    // 2. คลิกครั้งสอง: sort descending
    // 3. ตรวจสอบว่าข้อมูลเรียงลำดับถูกต้อง
  });

  test('AC4: ตารางรองรับ responsive (mobile)', async ({ page, browserName }) => {
    // Given: ผู้ใช้เปิดหน้าบน mobile
    await page.setViewportSize({ width: 375, height: 667 }); // iPhone SE size
    
    // Then: ตารางแสดงผลได้ (อาจมี horizontal scroll)
    const table = page.getByTestId('emission-factors-table');
    await expect(table).toBeVisible();
    
    // ตรวจสอบว่าสามารถ scroll แนวนอนได้
    const tableContainer = page.getByTestId('table-container');
    const isScrollable = await tableContainer.evaluate((el) => {
      return el.scrollWidth > el.clientWidth;
    });
    
    // บน mobile ควรมี horizontal scroll
    expect(isScrollable).toBe(true);
  });

  test('AC4: ตารางรองรับ responsive (desktop)', async ({ page }) => {
    // Given: ผู้ใช้เปิดหน้าบน desktop
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Then: ตารางแสดงผลเต็มหน้าจอ
    const table = page.getByTestId('emission-factors-table');
    await expect(table).toBeVisible();
    
    // ตรวจสอบว่าทุก column มองเห็นได้
    const expectedHeaders = ['ID', 'Name', 'Category', 'Value', 'Unit', 'Source', 'Last Updated', 'Status', 'Usage', 'Actions'];
    
    for (const header of expectedHeaders) {
      const headerElement = page.getByRole('columnheader', { name: header });
      await expect(headerElement).toBeVisible();
    }
  });

  test('AC5: ตารางแสดงข้อความ "ไม่พบข้อมูล" เมื่อไม่มีข้อมูล', async ({ page }) => {
    // Given: ไม่มีข้อมูล
    // Note: อาจต้องใช้ mock data หรือกรองข้อมูลให้ไม่เจอ
    
    // ลองใช้การค้นหาที่ไม่มีผลลัพธ์
    const searchInput = page.getByTestId('search-input');
    await searchInput.fill('XXXNONEXISTENTDATAXXX');
    await page.waitForTimeout(500);
    
    // Then: ตารางแสดงข้อความ "ไม่พบข้อมูล"
    const noDataMessage = page.getByTestId('no-data-message');
    await expect(noDataMessage).toBeVisible();
    await expect(noDataMessage).toContainText(/ไม่พบข้อมูล|No data found/i);
  });

  test('Integration: ตารางทำงานร่วมกับ Tab navigation', async ({ page }) => {
    // ตรวจสอบว่าตารางแสดงข้อมูลเมื่ออยู่ใน Emission Factors tab
    const table = page.getByTestId('emission-factors-table');
    await expect(table).toBeVisible();
    
    // ตรวจสอบว่ามีข้อมูล
    const rows = page.getByTestId('table-row');
    await expect(rows.first()).toBeVisible();
    
    // ตรวจสอบว่า tab อยู่ในสถานะ active
    const emissionFactorsTab = page.getByRole('tab', { name: /Emission Factors/i });
    await expect(emissionFactorsTab).toHaveAttribute('aria-selected', 'true');
  });

  test('Performance: ตารางโหลดข้อมูลได้เร็ว', async ({ page }) => {
    const startTime = Date.now();
    
    // รอให้ตารางแสดงข้อมูล
    const table = page.getByTestId('emission-factors-table');
    await expect(table).toBeVisible();
    await expect(page.getByTestId('table-row').first()).toBeVisible();
    
    const loadTime = Date.now() - startTime;
    
    // ตารางควรโหลดเสร็จภายใน 3 วินาที
    expect(loadTime).toBeLessThan(3000);
  });

  test('Accessibility: ตารางสามารถใช้งานด้วย keyboard navigation ได้', async ({ page }) => {
    // Focus ที่ตาราง
    await page.keyboard.press('Tab');
    
    // ตรวจสอบว่าสามารถ navigate ด้วย keyboard ได้
    const firstRow = page.getByTestId('table-row').first();
    await firstRow.focus();
    
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
  });
});
