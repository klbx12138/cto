# 移动端适配指南

## rem 适配方案

### 基础配置

项目采用 rem 单位进行移动端适配，基准配置如下：

- **设计稿宽度**: 375px（iPhone 6/7/8 标准）
- **基准字体大小**: 37.5px (375px / 10)
- **换算规则**: 1rem = 37.5px（在 375px 屏幕下）

### 使用方法

在实际开发中，可以按照以下规则进行单位换算：

```
设计稿尺寸 / 37.5 = rem 值
```

例如：
- 设计稿 30px → 0.8rem
- 设计稿 75px → 2rem
- 设计稿 150px → 4rem

### viewport 配置

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
```

配置说明：
- `width=device-width`: 宽度等于设备宽度
- `initial-scale=1.0`: 初始缩放比例为 1
- `maximum-scale=1.0`: 最大缩放比例为 1
- `user-scalable=no`: 禁止用户缩放
- `viewport-fit=cover`: 适配刘海屏

## 触摸事件优化

### 300ms 延迟处理

移动端浏览器在点击事件上有 300ms 的延迟，项目通过以下方式优化：

1. **使用 touch 事件替代 click**
```javascript
@touchstart="handleTouchStart"
@touchmove="handleTouchMove"
@touchend="handleTouchEnd"
```

2. **CSS 禁用点击高亮**
```css
-webkit-tap-highlight-color: transparent;
```

### 点击区域

所有可点击元素的最小尺寸为 44x44px，符合人机交互规范。

## 布局技巧

### 固定定位

顶部导航栏和底部 TabBar 使用固定定位：

```css
.navbar {
  position: fixed;
  top: 0;
  z-index: 1000;
}

.tabbar {
  position: fixed;
  bottom: 0;
  z-index: 1000;
  padding-bottom: env(safe-area-inset-bottom); /* 适配刘海屏 */
}
```

### 内容区域

主内容区域需要为固定定位的元素预留空间：

```css
.container {
  padding-top: var(--nav-height);
  padding-bottom: var(--tabbar-height);
}
```

## 性能优化

### CSS 动画

使用 `transform` 和 `opacity` 进行动画，开启硬件加速：

```css
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}

.slide-left-enter-active {
  transition: transform 0.3s;
}
```

### 图片优化

1. 使用适当的图片尺寸
2. 设置 `object-fit: cover` 保持比例
3. 添加懒加载（可选）

## 交互设计

### 下拉刷新

实现原理：
1. 监听 `touchstart` 记录初始位置
2. 监听 `touchmove` 计算滑动距离
3. 当下拉距离超过阈值时，触发刷新

### 上拉加载

实现方式：
- 点击"加载更多"按钮
- 显示加载状态
- 到底显示"没有更多了"

### 轮播图

特性：
- 支持触摸滑动切换
- 自动轮播功能
- 指示器显示当前位置
- 滑动距离超过 1/4 屏幕宽度才切换

## 兼容性

### 浏览器支持

- iOS Safari 12+
- Android Chrome 80+
- 微信内置浏览器

### CSS 特性

使用的现代 CSS 特性：
- CSS Variables (自定义属性)
- Flexbox 布局
- CSS Grid (可选)
- `env()` 函数（安全区域）

### JavaScript 特性

- ES6+ 语法
- Composition API
- 异步处理 (async/await)

## 调试技巧

### 移动端调试

1. **Chrome DevTools 移动端模拟**
   - F12 打开开发者工具
   - 点击设备切换按钮（Ctrl+Shift+M）
   - 选择移动设备型号

2. **真机调试**
   - iOS: Safari → 开发 → 设备
   - Android: chrome://inspect

3. **微信开发者工具**
   - 用于测试微信内置浏览器环境

### 常见问题

**问题 1**: 在某些安卓设备上，fixed 定位元素抖动
- 解决: 添加 `-webkit-transform: translateZ(0);` 开启硬件加速

**问题 2**: iOS 上滚动不流畅
- 解决: 添加 `-webkit-overflow-scrolling: touch;`

**问题 3**: 输入框被键盘遮挡
- 解决: 监听 focus 事件，使用 `scrollIntoView()` 滚动到可见区域

## 最佳实践

1. **优先使用 vw/vh** - 对于需要完全自适应的元素
2. **固定尺寸用 px** - 如边框、阴影等
3. **文字用 rem** - 保证不同设备下的可读性
4. **图片用 %** - 相对于父容器的尺寸

## 扩展阅读

- [移动端适配方案](https://github.com/amfe/article/issues/17)
- [移动端 300ms 延迟](https://developers.google.com/web/updates/2013/12/300ms-tap-delay-gone-away)
- [安全区域适配](https://webkit.org/blog/7929/designing-websites-for-iphone-x/)
