# amasne's Blog

[![Pages Deployment](https://github.com/amasne/amasne.github.io/actions/workflows/pages.yml/badge.svg)](https://github.com/amasne/amasne.github.io/actions/workflows/pages.yml)
![Hexo](https://img.shields.io/badge/Hexo-7.3-0E83CD?logo=hexo&logoColor=white)
![Theme](https://img.shields.io/badge/Theme-Keep-27bdfc)
![Node.js](https://img.shields.io/badge/Node.js-22.x-339933?logo=nodedotjs&logoColor=white)
[![Website](https://img.shields.io/badge/Website-evina.com.cn-blue)](https://evina.com.cn)

个人技术与生活博客源码仓库，基于 [Hexo](https://hexo.io/zh-cn/) 与 [Keep 主题](https://github.com/XPoet/hexo-theme-keep) 构建，推送至 `main` 分支后由 GitHub Actions 自动构建并发布到 GitHub Pages。

- **线上地址**：<https://evina.com.cn>

---

## 特性概览

- **静态框架与主题**：Hexo `7.3` + `hexo-theme-keep`，启用 PJAX 无刷新跳转、图片懒加载、文章目录（TOC）、字数统计与阅读时长估算
- **固定短链接**：通过 `hexo-abbrlink`（CRC16）生成稳定的文章永久链接（`posts/:abbrlink.html`），重命名文件不影响已有 URL
- **搜索与索引**：内置本地全文搜索（`search.json`）、Atom RSS 订阅（`atom.xml`）及 ISO 8601 标准站点地图（`sitemap.xml`）
- **轻量注入扩展**：通过 `scripts/` 目录下的 Hexo Injector 脚本按需注入自定义 CSS、统计代码及纯前端 CDN 版 Live2D 看板娘（零额外 npm 依赖）
- **自动化部署**：GitHub Actions（Node.js 22）自动执行 `npm ci && npm run build` 并将静态产物推送至 `gh-pages` 分支，同时由 Dependabot 自动巡检依赖更新

## 目录结构

```text
.
├── .github/
│   ├── dependabot.yml        # Dependabot 依赖自动更新配置
│   └── workflows/
│       └── pages.yml         # GitHub Pages 自动构建与部署工作流
├── scaffolds/                # Hexo 文章/页面模板（post / page / draft）
├── scripts/                  # Hexo 自定义扩展与页面注入脚本
│   ├── custom-css.js         # 注入自定义样式表
│   ├── google-adsense.js     # 注入站点脚本
│   └── live2d.js             # 纯前端 CDN 注入 Live2D 看板娘
├── source/                   # 博客源文件目录
│   ├── _posts/               # Markdown 博客文章
│   ├── about/                # 关于页
│   ├── categories/           # 分类页
│   ├── css/                  # 自定义样式（custom.css）
│   ├── images/               # 静态图片资源
│   └── robots.txt            # 搜索引擎爬虫规则
├── _config.yml               # Hexo 站点与 Keep 主题主配置文件
└── package.json              # 项目依赖与脚本命令
```

## 本地开发与写作

### 环境要求

- **Node.js**：建议使用 `20.x` 或 `22.x`（与 CI 环境一致）
- **npm**：随 Node.js 自带

### 常用命令

```bash
# 1. 安装依赖
npm install

# 2. 启动本地热更新预览（默认 http://localhost:4000）
npm run serve

# 3. 新建一篇文章（生成于 source/_posts/ 目录）
npx hexo new "文章标题"

# 4. 清理缓存并生成静态文件（输出至 public/ 目录）
npm run clean && npm run build
```

## 部署说明

本仓库采用 **源码与构建产物分支分离** 的方式管理：

1. **`main` 分支**：存放 Hexo 源码、Markdown 文章与配置文件。
2. **`gh-pages` 分支**：存放构建生成的静态网页文件，绑定自定义域名 `evina.com.cn`。

日常写作或修改配置后，只需提交并推送到 `main` 分支，GitHub Actions 工作流（`Pages`）即会自动完成构建与线上更新。
