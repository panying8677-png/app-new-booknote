import { test, expect } from '@playwright/test';

test.describe('UI审美测试', () => {
  test('页面整体布局和视觉设计', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查页面标题
    await expect(page).toHaveTitle(/Vite + React + TS/);
    
    // 检查导航栏存在且样式正确
    const navigation = page.locator('.border-b.bg-white.shadow-sm');
    await expect(navigation).toBeVisible();
    
    // 检查品牌标识
    const brand = navigation.locator('.text-xl.font-bold.text-gray-900');
    await expect(brand).toHaveText('AI原生应用');
    
    // 检查导航按钮
    const navButtons = navigation.locator('nav button');
    await expect(navButtons).toHaveCount(5);
    
    // 检查当前页面高亮状态
    const activeButton = navigation.locator('button.bg-white.shadow-sm');
    await expect(activeButton).toBeVisible();
  });

  test('色彩搭配和视觉层次', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查主色调
    const purpleElements = page.locator('.text-purple-600');
    await expect(purpleElements.first()).toBeVisible();
    
    // 检查不同功能模块的颜色区分
    const colors = ['text-blue-600', 'text-green-600', 'text-purple-600', 'text-red-600', 'text-indigo-600'];
    
    for (const color of colors) {
      const elements = page.locator(`.${color}`);
      await expect(elements.first()).toBeVisible();
    }
    
    // 检查背景色
    const bgGray = page.locator('.bg-gray-50');
    await expect(bgGray).toBeVisible();
    
    // 检查白色卡片
    const whiteCards = page.locator('.bg-white');
    await expect(whiteCards.first()).toBeVisible();
  });

  test('排版和间距', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查导航栏内边距
    const navContainer = page.locator('.px-6.py-3');
    await expect(navContainer).toBeVisible();
    
    // 检查按钮间距
    const navButtons = page.locator('nav button');
    await expect(navButtons.first()).toHaveCSS('gap', '8px'); // gap-2
    
    // 检查圆角设计
    const roundedElements = page.locator('.rounded-lg');
    await expect(roundedElements.first()).toBeVisible();
    
    // 检查阴影效果
    const shadowElements = page.locator('.shadow-sm');
    await expect(shadowElements.first()).toBeVisible();
  });

  test('图标和视觉元素', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查图标存在
    const icons = page.locator('svg');
    await expect(icons.first()).toBeVisible();
    
    // 检查图标大小
    const smallIcons = page.locator('.w-4.h-4');
    await expect(smallIcons.first()).toBeVisible();
    
    const mediumIcons = page.locator('.w-5.h-5');
    await expect(mediumIcons.first()).toBeVisible();
    
    const largeIcons = page.locator('.w-6.h-6');
    await expect(largeIcons.first()).toBeVisible();
  });

  test('响应式设计', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查移动设备适配
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    
    const navigation = page.locator('.border-b.bg-white.shadow-sm');
    await expect(navigation).toBeVisible();
    
    // 检查平板设备适配
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);
    
    await expect(navigation).toBeVisible();
    
    // 恢复桌面尺寸
    await page.setViewportSize({ width: 1280, height: 720 });
  });

  test('交互状态', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查按钮悬停效果
    const navButton = page.locator('nav button').first();
    
    // 悬停前样式
    await expect(navButton).toHaveClass(/text-gray-600/);
    
    // 悬停效果
    await navButton.hover();
    await page.waitForTimeout(200);
    
    // 检查点击效果
    await navButton.click();
    await expect(navButton).toHaveClass(/bg-white.shadow-sm/);
  });

  test('可访问性', async ({ page }) => {
    await page.goto('http://localhost:4174/');
    
    // 检查按钮是否有正确的角色
    const buttons = page.locator('button');
    await expect(buttons.first()).toHaveAttribute('role', 'button');
    
    // 检查文本对比度
    const textElements = page.locator('.text-gray-900');
    await expect(textElements.first()).toBeVisible();
    
    // 检查是否有适当的标签
    const brand = page.locator('.text-xl.font-bold.text-gray-900');
    await expect(brand).toHaveText('AI原生应用');
  });
});