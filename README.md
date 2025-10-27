# Vue3 移动端展示页面

这是一个基于 Vue 3 和 Vite 构建的移动端展示页面项目，展示了现代化的移动端 Web 开发实践。

## ✨ 特性

- 🎯 **Vue 3 Composition API** - 使用最新的 Vue 3 组合式 API
- ⚡️ **Vite** - 极速的开发体验
- 📱 **移动端优化** - rem/vw 响应式布局，完美适配各种移动设备
- 🎨 **优雅交互** - 轮播图、下拉刷新、上拉加载更多
- 🎭 **平滑动画** - 流畅的过渡效果和交互反馈
- 📦 **组件化** - 清晰的组件结构，易于维护和扩展

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发环境

```bash
npm run dev
```

启动后访问 [http://localhost:3000](http://localhost:3000)

### 生产构建

```bash
npm run build
```

### 预览构建

```bash
npm run preview
```

## 📁 项目结构

```
src/
├── App.vue                 # 应用根组件
├── main.js                 # 应用入口文件
├── views/
│   └── Home.vue           # 主展示页面
├── components/
│   ├── NavBar.vue         # 顶部导航栏组件
│   ├── Banner.vue         # 轮播图组件
│   ├── ProductCard.vue    # 产品卡片组件
│   └── TabBar.vue         # 底部导航栏组件
├── assets/
│   └── styles/
│       ├── reset.css      # 样式重置
│       └── common.css     # 通用样式
└── utils/
    └── rem.js             # rem 适配方案
```

## 🎨 组件说明

### NavBar 导航栏
- 支持返回按钮、标题和右侧操作
- 固定在页面顶部
- 插槽支持自定义内容

### Banner 轮播图
- 支持触摸滑动
- 自动轮播功能
- 指示器显示当前位置

### ProductCard 产品卡片
- 展示产品信息
- 支持标签、价格、销量等
- 点击反馈效果

### TabBar 底部导航
- 多标签切换
- 活跃状态提示
- 支持图标和文字

## 📱 移动端适配

项目采用 rem 单位进行移动端适配：

- 基准宽度：375px
- 基准字体：37.5px
- 支持屏幕宽度：320px - 750px
- 最大缩放比例：2倍

## 🎯 功能特性

### 下拉刷新
- 下拉触发刷新动画
- 释放执行刷新操作
- 加载状态提示

### 上拉加载
- 点击加载更多
- 加载状态显示
- 到底提示

### 交互优化
- 300ms 点击延迟处理（使用 touch 事件）
- 禁止页面缩放
- 合理的点击区域（最小 44x44px）

## 🌐 浏览器兼容性

- iOS Safari 12+
- Android Chrome 80+
- 微信内置浏览器

## 📝 开发说明

### CSS 变量
项目使用 CSS 变量管理主题色彩，可在 `src/assets/styles/common.css` 中修改：

```css
:root {
  --primary-color: #1989fa;
  --success-color: #07c160;
  --warning-color: #ff976a;
  --danger-color: #ee0a24;
  /* ... */
}
```

### 模拟数据
项目使用本地模拟数据，实际开发中可替换为真实 API 调用。

## 📄 License

MIT
