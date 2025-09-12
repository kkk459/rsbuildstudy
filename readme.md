## 学习顺序（建议路线）

## 总结学习路径

- [x] **plugins** → 理解构建工具的功能扩展
- [ ] **resolve.alias** → 路径别名，最常见
- [ ] **source** → 按需加载与模块解析
- [ ] **output** → 打包产物
- [ ] **html** → 模板和参数注入
- [ ] **dev/server** → 本地开发体验
- [ ] **tools** → 进阶扩展 rspack
- [ ] **performance** → 优化和调优

### ① **plugins 插件**

- **为什么先看**：构建工具的“核心能力”几乎都靠插件实现。
- **这里涉及**：
  - `pluginReact()` → 支持 React JSX/TSX。
  - `pluginSass() / pluginStylus()` → 处理样式。
  - `pluginSvgr()` → 把 `.svg` 转成 React 组件。
- **学习点**：先搞懂每个插件解决了什么问题。可以试着注释掉某个插件再构建，看会报什么错。

------

### ② **resolve.alias**

- **为什么重要**：它直接影响你的 import 路径。
- **例子**：`import Button from '@/components/Button'` → 其实是通过 alias 映射的。
- **学习点**：学会配置别名，知道怎么和 `tsconfig.json` 的 `paths` 配合。

------

### ③ **source**

- **作用**：配置源码解析规则。
- **这里重点看**：
  - `transformImport` → 把 `lodash` 的引入优化成单个方法引入，减少 bundle 体积。
- **学习点**：tree-shaking、按需加载。

------

### ④ **output**

- **为什么要看**：它决定最终产物长什么样。
- **可能涉及**：打包目录、文件名规则、是否哈希。
- **学习点**：产物结构、hash 的作用、缓存策略。

------

### ⑤ **html**

- **为什么要看**：决定了最终生成的 `index.html`。
- **这里有**：
  - `template` → 用 ejs/html 作为模板。
  - `tags` → 注入额外的 `<script>`、`<link>`。
  - `templateParameters` → 动态参数（比如版本号、环境变量）。
- **学习点**：模板注入机制，和后端集成时的作用。

------

### ⑥ **dev / server**

- **作用**：开发时体验相关。
- **内容**：
  - `dev`: 热更新 (HMR)、构建速度优化。
  - `server`: 启动端口、代理（解决跨域）。
- **学习点**：如何本地起服务、如何配置代理到后端。

------

### ⑦ **tools**

- **高级配置**：把 rspack、bundlerChain、postcss 钩子暴露出来。
- **学习点**：
  - `rspack.plugins`: 类似 webpack 插件。
  - `bundlerChain`: 修改 rspack 内部配置。
  - `postcss`: 样式自动处理（比如 autoprefixer）。
- **这一块相对进阶，等你前面都懂了再深入。**

------

### ⑧ **performance**

- **作用**：控制构建性能提示和优化策略。
- **学习点**：什么时候构建太大，如何拆包、分 chunk。





对 👍，你盯住 **这个 `defineConfig` 对象里的顶层 key** 来学，是最合适的路径。因为这些 key 就是 Rsbuild 的核心配置入口，学完它们你就能“全盘通”。

我帮你把这些 key 都列出来，并给你一个 **循序渐进的学习顺序**（由易到难、由常用到进阶）：

------

## 顶层 key 列表

1. **plugins**
2. **resolve**
3. **source**
4. **output**
5. **html**
6. **dev**
7. **server**
8. **tools**
9. **performance**

------

## 推荐学习顺序（分层次）

### 第一层：常用 & 必学（你每天都会遇到）

1. **plugins**
   - 插件扩展功能（React、Sass、SVG → React 组件）。
   - 先理解“插件做什么”，再学参数怎么调。
2. **resolve**
   - 路径别名（import 简化）。
   - 和 `tsconfig.json` 配合学习。

------

### 第二层：打包产物 & 入口

1. **source**
   - 项目入口（entry）、环境变量（define）、按需加载（transformImport）。
   - 重点在：理解 `define` 和 `transformImport`。
2. **output**
   - 最重要的部分之一：产物目录、hash 策略、CSS Modules 控制。
   - 和部署上线、缓存优化直接相关。

------

### 第三层：和页面/开发体验相关

1. **html**
   - 模板、动态参数、额外注入资源。
   - 和“最终用户看到的页面”挂钩。
2. **dev**
   - 开发环境体验：热更新、写入硬盘、刷新策略。
   - 学会区分 HMR vs liveReload。
3. **server**
   - 本地服务端口、代理。
   - 重点理解代理解决跨域的作用。

------

### 第四层：进阶 & 性能优化

1. **performance**
   - 拆包策略、缓存、移除 moment locale。
   - 学习构建优化思路（减少体积、提高构建速度）。
2. **tools**
   - 高级扩展：rspack 插件、bundlerChain、postcss。
   - 这一块最进阶，建议放到最后学。

------

## 总结顺序（建议你照着走）

👉 `plugins → resolve → source → output → html → dev → server → performance → tools`

------

我可以帮你做一个 **学习路线图**（每个 key：要掌握的点 + 推荐文档链接 + 动手实验思路），你照着走就能一点点啃下来。

要不要我给你整理这个路线图？
