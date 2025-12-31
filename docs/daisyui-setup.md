# 🚀 DaisyUI 接入与使用指南 (Tailwind CSS 4.0 增强版)

本项目已成功集成 **Tailwind CSS v4** 和 **DaisyUI v5**。本指南用于记录接入过程，以便后续项目参考或维护。

## 1. 核心依赖清单

| 包名 | 说明 |
| :--- | :--- |
| `tailwindcss` | v4.0+ 核心引擎 |
| `@tailwindcss/vite` | Vite 专用插件，支持零配置运行 |
| `daisyui` | v5.0+ UI 组件库 |
| `autoprefixer` | 浏览器前缀兼容性处理 |

## 2. 详细接入步骤

### 第一步：安装依赖
```bash
pnpm add -D tailwindcss @tailwindcss/vite daisyui autoprefixer
```

### 第二步：配置 Vite 插件 (`vite.config.ts`)
无需 `tailwind.config.js`，直接在 Vite 中启用插件：
```typescript
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(async () => ({
  plugins: [
    react(),
    tailwindcss(), // 必须在 react() 之后或之前引入
  ],
}));
```

### 第三步：配置全局样式 (`src/App.css`)
在 CSS 文件顶部引入 Tailwind 及其插件。注意：**顺序非常重要**。
```css
@import "tailwindcss";
@plugin "daisyui";

/* 后续可添加自定义样式 ... */
```

### 第四步：清理冲突
如果样式没生效，检查是否被模板自带的选择器覆盖。
- **必须删除** 原有 CSS 文件中的 `input, button, a` 等标签全局样式定义。
- 确保 `main.tsx` 或 `App.tsx` 正确导入了包含 Tailwind 的 CSS 文件。

## 3. 使用技巧

### 1. 组件化开发
直接使用 CSS 类名即可：
- 按钮：`btn btn-primary`, `btn-secondary`, `btn-outline`
- 布局：`navbar`, `footer`, `card`, `hero`
- 容器：`join`, `stack`, `indicator`

### 2. 主题切换
DaisyUI v5 完美支持主题系统。在任何父级元素上添加 `data-theme` 即可：
```tsx
<div data-theme="cupcake">
  <button className="btn btn-primary">甜美色调按钮</button>
</div>
```
*推荐主题：`light`, `dark`, `cupcake`, `nord`, `retro`, `cyberpunk`。*

### 3. 颜色变量
你可以直接在代码中使用主题定义的变量，它们会随主题切换而变化：
- 文字：`text-base-content`, `text-primary-content`
- 背景：`bg-base-100` (主背景), `bg-base-200` (次背景), `bg-base-300`

## 4. 常见问题排查 (Troubleshooting)

1. **修改样式后没有立即刷新？**
   由于 Tauri 与 Vite 配合，有时 HMR（热更新）在修改根配置文件后需要手动强制刷新应用（`Cmd/Ctrl + R`），或者重启 `pnpm tauri dev`。

2. **为什么按钮背景总是白的？**
   检查是否有遗留的全局 CSS 规则：`button { background-color: white; }`。这种标签选择器的优先级极高。

3. **Tailwind 4.0 的配置在哪里？**
   在 4.0 中，绝大部分配置都通过 **CSS 变量** 直接在 CSS 文件中完成，不再需要复杂的 JavaScript 配置文件。

---
*文档更新日期：2024-12-31*
