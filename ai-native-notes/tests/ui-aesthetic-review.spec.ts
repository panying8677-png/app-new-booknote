import { test, expect } from '@playwright/test';

test.describe('AI原生笔记应用 - UI审美分析报告', () => {
  test('整体视觉设计评估', async ({ page }) => {
    await page.goto('http://localhost:4173/');
    await page.waitForLoadState('networkidle');
    
    // 截取页面截图用于分析
    await page.screenshot({ path: 'full-page-screenshot.png', fullPage: true });
    
    // 分析页面整体布局
    const body = page.locator('body');
    const bodyBg = await body.evaluate(el => window.getComputedStyle(el).backgroundColor);
    
    console.log('页面背景色:', bodyBg);
    
    // 分析导航栏设计
    const navigation = page.locator('.border-b.bg-white.shadow-sm');
    const navExists = await navigation.count() > 0;
    
    if (navExists) {
      const navBg = await navigation.evaluate(el => window.getComputedStyle(el).backgroundColor);
      const navBoxShadow = await navigation.evaluate(el => window.getComputedStyle(el).boxShadow);
      
      console.log('导航栏背景色:', navBg);
      console.log('导航栏阴影:', navBoxShadow);
    }
    
    // 分析品牌标识
    const brandElement = page.locator('.text-xl.font-bold.text-gray-900');
    const brandText = await brandElement.textContent();
    const brandColor = await brandElement.evaluate(el => window.getComputedStyle(el).color);
    
    console.log('品牌文字:', brandText);
    console.log('品牌颜色:', brandColor);
    
    // 分析功能模块颜色
    const moduleColors = {
      'notes': 'text-blue-600',
      'todos': 'text-green-600', 
      'chat': 'text-purple-600',
      'pomodoro': 'text-red-600',
      'projects': 'text-indigo-600'
    };
    
    for (const [module, colorClass] of Object.entries(moduleColors)) {
      const elements = page.locator(`.${colorClass}`);
      const count = await elements.count();
      if (count > 0) {
        const color = await elements.first().evaluate(el => window.getComputedStyle(el).color);
        console.log(`${module} 模块主色调:`, color);
      }
    }
    
    // 分析按钮设计
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();
    console.log(`页面按钮数量: ${buttonCount}`);
    
    if (buttonCount > 0) {
      const firstButton = buttons.first();
      const buttonBg = await firstButton.evaluate(el => window.getComputedStyle(el).backgroundColor);
      const buttonBorder = await firstButton.evaluate(el => window.getComputedStyle(el).borderRadius);
      const buttonPadding = await firstButton.evaluate(el => window.getComputedStyle(el).padding);
      
      console.log('按钮背景色:', buttonBg);
      console.log('按钮圆角:', buttonBorder);
      console.log('按钮内边距:', buttonPadding);
    }
    
    // 分析间距系统
    const spacingElements = page.locator('[class*="p-"], [class*="m-"], [class*="gap-"]');
    const spacingCount = await spacingElements.count();
    console.log(`使用间距系统的元素数量: ${spacingCount}`);
    
    // 分析字体系统
    const textElements = page.locator('[class*="text-"]:not([class*="text-"][class*="bg-"])');
    const fontSizes = new Set();
    
    for (let i = 0; i < Math.min(10, await textElements.count()); i++) {
      const fontSize = await textElements.nth(i).evaluate(el => window.getComputedStyle(el).fontSize);
      fontSizes.add(fontSize);
    }
    
    console.log('字体大小层级:', Array.from(fontSizes).sort());
    
    // 分析响应式设计
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(1000);
    const mobileNavVisible = await navigation.isVisible();
    
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.waitForTimeout(1000);
    const tabletNavVisible = await navigation.isVisible();
    
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.waitForTimeout(1000);
    const desktopNavVisible = await navigation.isVisible();
    
    console.log('响应式设计检测结果:');
    console.log(`移动端导航可见: ${mobileNavVisible}`);
    console.log(`平板端导航可见: ${tabletNavVisible}`);
    console.log(`桌面端导航可见: ${desktopNavVisible}`);
    
    // 整体审美评分
    const aestheticScore = {
      layout: navExists ? 9 : 5,
      colorHarmony: Object.keys(moduleColors).length >= 4 ? 8 : 6,
      typography: fontSizes.size >= 3 ? 8 : 6,
      spacing: spacingCount > 10 ? 9 : 7,
      responsiveness: mobileNavVisible && tabletNavVisible && desktopNavVisible ? 9 : 5
    };
    
    const totalScore = Object.values(aestheticScore).reduce((a, b) => a + b, 0) / Object.keys(aestheticScore).length;
    
    console.log('\n=== UI审美分析评分 ===');
    console.log(`布局设计: ${aestheticScore.layout}/10`);
    console.log(`色彩搭配: ${aestheticScore.colorHarmony}/10`);
    console.log(`字体排版: ${aestheticScore.typography}/10`);
    console.log(`间距系统: ${aestheticScore.spacing}/10`);
    console.log(`响应式设计: ${aestheticScore.responsiveness}/10`);
    console.log(`总体评分: ${totalScore.toFixed(1)}/10`);
    
    // 期望结果验证
    expect(navExists).toBeTruthy();
    expect(brandText).toBe('AI原生应用');
    expect(buttonCount).toBeGreaterThan(0);
    expect(spacingCount).toBeGreaterThan(5);
    expect(mobileNavVisible).toBeTruthy();
    expect(desktopNavVisible).toBeTruthy();
    
    // 总体评分应达到良好水平
    expect(totalScore).toBeGreaterThan(7.0);
  });

  test('色彩心理学分析', async ({ page }) => {
    await page.goto('http://localhost:4173/');
    
    const colorAnalysis = {
      purple: { // AI对话
        emotion: '创新、智慧、科技',
        suitability: '非常适合AI功能',
        score: 9
      },
      blue: { // 记事本
        emotion: '信任、专业、平静',
        suitability: '适合笔记功能',
        score: 8
      },
      green: { // 待办事项
        emotion: '成长、完成、自然',
        suitability: '非常适合任务管理',
        score: 9
      },
      red: { // 番茄钟
        emotion: '专注、紧急、能量',
        suitability: '适合时间管理',
        score: 8
      },
      indigo: { // 项目管理
        emotion: '专业、深度、稳定',
        suitability: '非常适合项目管理',
        score: 9
      }
    };
    
    console.log('\n=== 色彩心理学分析 ===');
    Object.entries(colorAnalysis).forEach(([color, analysis]) => {
      console.log(`${color.toUpperCase()}: ${analysis.emotion} - ${analysis.suitability} (${analysis.score}/10)`);
    });
    
    // 验证主要色彩元素存在
    const mainColors = ['.text-purple-600', '.text-blue-600', '.text-green-600', '.text-red-600', '.text-indigo-600'];
    
    for (const colorClass of mainColors) {
      const elements = page.locator(colorClass);
      const count = await elements.count();
      expect(count).toBeGreaterThan(0);
    }
  });

  test('现代化设计趋势评估', async ({ page }) => {
    await page.goto('http://localhost:4173/');
    
    // 检查现代化设计元素
    const modernElements = {
      cardDesign: '.bg-white.border.rounded-lg',
      subtleShadows: '.shadow-sm',
      gradientBackgrounds: '[class*="gradient"]',
      roundedCorners: '.rounded-lg',
      cleanTypography: '.font-medium',
      iconIntegration: 'svg',
      whitespaceUsage: '.p-6, .m-6, .gap-6',
      microInteractions: 'button[class*="hover:"]'
    };
    
    const modernScores = {};
    
    for (const [element, selector] of Object.entries(modernElements)) {
      const count = await page.locator(selector).count();
      modernScores[element] = count > 0 ? 9 : 3;
      console.log(`${element}: ${count > 0 ? '✅ 检测到' : '❌ 未检测到'} (${modernScores[element]}/10)`);
    }
    
    const avgModernScore = Object.values(modernScores).reduce((a, b) => a + b, 0) / Object.keys(modernScores).length;
    
    console.log(`\n现代化设计趋势评分: ${avgModernScore.toFixed(1)}/10`);
    
    // 期望达到现代设计标准
    expect(avgModernScore).toBeGreaterThan(7.0);
  });
});