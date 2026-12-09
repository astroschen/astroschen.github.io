# astroschen.github.io

我的个人站，基于 [VitePress](https://vitepress.dev) 搭建，部署在 GitHub Pages：<https://astroschen.github.io>

站点放三样东西：

- **作品**：做的小工具和项目，能在线体验的直接给出入口
- **文章**：开发经验、踩坑记录
- **关于**：个人介绍和联系方式

## 本地运行

需要 Node.js 20+ 和 pnpm。

```bash
pnpm install
pnpm dev      # 本地预览，改动自动刷新
pnpm build    # 构建到 docs/.vitepress/dist
pnpm preview  # 预览构建结果
```

## 目录结构

```
docs/
├── index.md                    首页
├── about.md                    关于
├── works/                      作品：每个 .md 是一个作品
│   ├── index.md                作品列表页（不要删）
│   └── tennis-referee.md
├── posts/                      文章：每个 .md 是一篇文章
│   └── index.md                文章列表页（不要删）
├── public/                     静态资源，图片放这里，用 /路径 引用
└── .vitepress/
    ├── config.mts              站点配置：标题、导航、搜索、页脚
    ├── data/                   作品和文章列表的数据（从 frontmatter 读取）
    └── theme/
        ├── style.css           样式：改这里就能换风格
        └── components/         首页区块、作品卡片、文章列表
```

## 新增一个作品

在 `docs/works/` 下新建一个 `.md` 文件，文件名就是网址（比如 `my-app.md` → `/works/my-app`）：

```markdown
---
title: 作品名称
description: 一句话介绍，显示在卡片上。
date: 2026-01-01               # 作品创建日期，作品页按它从新到旧排序
tags:
  - Vue
  - 工具
link: https://example.com     # 在线体验地址，可选
repo: https://github.com/... # 源码地址，可选
icon: 🚀                      # 卡片图标，可选
featured: true                # 是否显示在首页，可选
---

# 作品名称

这里写作品的详细介绍、功能、截图或开发过程。
```

保存后，作品页会自动出现这个作品的卡片，不用改别的文件；写了 `featured: true` 的作品还会显示在首页。正文里的 `# 作品名称` 是详情页的标题，要和 frontmatter 的 `title` 保持一致。

## 新增一篇文章

在 `docs/posts/` 下新建一个 `.md` 文件：

```markdown
---
title: 文章标题
date: 2026-01-01
tags:
  - Node.js
summary: 一两句话概括，显示在列表里。
---

# 文章标题

正文内容。
```

## 改风格

- 配色、字体：`docs/.vitepress/theme/style.css` 顶部的变量
- 首页文案、按钮：`docs/index.md` 的 `hero` 配置
- 导航、页脚、社交链接：`docs/.vitepress/config.mts` 的 `themeConfig`
- 联系方式：`docs/about.md`

## 搜索

站内搜索是 VitePress 自带的本地搜索，不需要任何服务。

中文分词在 `docs/.vitepress/config.mts` 顶部的 `tokenize` 里：建立索引时把每段中文拆成所有 1~4 字的连续片段，所以句中的词也能搜到（代价是索引体积随文章数量增长）。如果以后文章很多、索引太大，把 `MAX_LEN` 调小或删掉 `tokenize` 即可，删掉后退回到 VitePress 的默认分词，英文和代码搜索不受影响，中文只能搜到句首的词。

## 部署

推送到 `main` 分支后，GitHub Actions（`.github/workflows/deploy-docs.yml`）会自动构建并发布到 `gh-pages` 分支。

本地 `pnpm build` 报错时，先确认依赖装好了（`pnpm install`），再把报错信息贴出来排查。
