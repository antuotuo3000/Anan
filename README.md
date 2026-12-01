# 王安安数据中心 · Anan Research

基于 **AlignUI v1.2** 设计体系构建的个人价值投资博客与研究档案库，专注于**公司与产品拆解**、**高管与领袖图谱**、**企业文化与组织架构**及**自由现金流估值框架**。

## 目录结构

```text
Anan/
├── docs/                               # GitHub Pages 静态打包发布目录（可直接部署）
│   ├── index.html                      # 完整单文件主站（含原版研报内嵌阅读器）
│   ├── .nojekyll                       # 禁用 Jekyll 处理，原样输出静态资源
│   ├── reports/                        # 4 份交互式深度研报原版 HTML
│   └── assets/                         # 封面与头像视觉素材
├── index.html                          # 根目录同步主入口
├── reports/                            # 原始交互式深度研报 HTML
│   ├── Google_20_Senior_Executives.single.html
│   ├── On_11_Blockbuster_Products.html
│   ├── Altria_Corporate_Culture_Analysis.html
│   └── steve_jobs_1955_2011_15.html
├── styles/                             # AlignUI v1.2 模块化样式源码
├── js/                                 # 模块化数据与交互源码
└── assets/                             # 极简封面与头像视觉素材
```

## 核心特性

- **AlignUI 首页完整视觉系统**：
  - 深炭黑公告栏 + 悬浮圆角导航栏 + 下拉菜单 + 快捷搜索（`⌘K` / `/`）
  - 顶部**中英文双语切换（`中 | EN`）**与**三套肤色切换（纯白 Light / 暖纸 Paper / 暗夜 Dark）+ 5 套强调色**
  - 首屏双行**动态打字机大标题**（配 Signal Orange 闪烁光标，中英文词组自动联动，固定行高零跳动）
- **交互式价值投资研究模块**：
  - **4 栏公司与专题拆解工作台**（macOS 窗口 + 3 列 Bento 卡片 + 悬浮 CTA）
  - **多页面堆叠研究覆盖库**（支持点击公司胶囊与露出的分页条无缝切换页面视角）
  - **买入前五项基本面核查原则**（实时勾选打分与击球区结论推演）
  - **实时代码与外观定制订阅窗口**（`subscribe.tsx` / `globals.css` / `layout.tsx` 实时响应肤色/主题色/圆角变化）
  - **尾部巨型镂空描边大字**（中文 `王安安` / 英文 `Anan` 自动切换）
- **4 份完整原版交互研报无缝阅读**：点击任意研报即可在阅读器内直接加载原版 HTML（支持切换「完整原版研报 / 摘要导读 / 新窗口打开」）。

## 部署到 GitHub Pages（`docs/` 目录）

静态站点已完整打包至 `docs/` 目录：

1. 打开仓库 **Settings → Pages**
2. **Source** 选择 `Deploy from a branch`
3. **Branch** 选择 `main`，目录选择 `/docs`，点击 **Save** 即可上线。