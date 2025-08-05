# WallowBear Portfolio

一个基于 Vue3 + Vite + Three.js 的 lowpoly 风格个人作品集网站。

## 🚀 技术栈

- **前端框架**: Vue 3 + TypeScript
- **构建工具**: Vite
- **3D渲染**: Three.js
- **UI组件**: Element Plus
- **样式**: Tailwind CSS
- **动画**: GSAP
- **路由**: Vue Router

## ✨ 特性

- 🎨 Lowpoly 风格的 3D 场景背景
- 📱 完全响应式设计
- 🎭 流畅的页面切换动画
- 🎯 现代化的 UI 设计
- ⚡ 高性能的 3D 渲染
- 🔧 TypeScript 类型安全

## 📦 安装依赖

```bash
pnpm install
```

## 🛠️ 开发

```bash
pnpm dev
```

## 🏗️ 构建

```bash
pnpm build
```

## 📁 项目结构

```
src/
├── components/          # 公共组件
│   ├── Navigation.vue   # 导航栏
│   ├── Footer.vue      # 页脚
│   └── ThreeScene.vue  # Three.js 场景
├── views/              # 页面组件
│   ├── Home.vue        # 首页
│   ├── About.vue       # 关于页面
│   ├── Projects.vue    # 项目展示
│   └── Contact.vue     # 联系页面
├── utils/              # 工具函数
│   └── threeUtils.ts   # Three.js 相关工具
├── style.css           # 全局样式
├── main.ts            # 应用入口
└── App.vue            # 根组件
```

## 🎨 设计特色

### Lowpoly 3D 场景
- 使用 Three.js 创建的 lowpoly 风格 3D 背景
- 包含山脉、树木、云朵等自然元素
- 支持实时光照和阴影效果
- 流畅的动画和相机运动

### 现代化 UI
- 毛玻璃效果的半透明卡片
- 渐变背景和柔和的色彩搭配
- 响应式布局适配各种设备
- 优雅的动画过渡效果

### 交互体验
- 直观的导航设计
- 项目筛选和详情展示
- 联系表单验证
- 移动端友好的交互

## 🌟 页面介绍

### 首页 (Home)
- 3D 场景背景展示
- 个人介绍和技能标签
- 引导用户探索其他页面

### 关于 (About)
- 个人简介和技能展示
- 工作经历时间线
- 技能分类和等级展示

### 项目 (Projects)
- 项目网格布局展示
- 分类筛选功能
- 项目详情对话框
- 技术栈和特性介绍

### 联系 (Contact)
- 联系表单和验证
- 联系方式展示
- 社交媒体链接
- 工作时间说明

## 🔧 自定义配置

### Three.js 场景配置
在 `src/utils/threeUtils.ts` 中可以调整：
- 3D 模型的数量和位置
- 材质颜色和透明度
- 动画速度和效果
- 光照和阴影设置

### 样式主题
在 `tailwind.config.js` 中可以自定义：
- 主题色彩
- 字体设置
- 断点配置
- 自定义工具类

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**WallowBear** - 用代码构建美好的数字世界 🐻