# FXXK EA — 还我红警和植物大战僵尸

一个**愤怒玩家的恶搞项目**。与 EA 官方无关。我们只是怀念西木。去他妈的 EA，还我红警和植物大战僵尸。

网站模仿大型游戏发行商网站的视觉语言：巨大字号、深色画廊、金属徽标、编辑式排版；内容则是一封写给西木（Westwood Studios）的情书，也是一根竖给 EA 的中指。站内三款“游戏”和虚构子工作室 Westwood Studios Byte（WWSB）均为戏仿概念，不提供任何真实商品或服务。

**在线站点：** <https://fxxk-ea.github.io/fxxk-ea/>  
**WWSB 工作室档案：** <https://fxxk-ea.github.io/fxxk-ea/Studios/wwsb/>  
**仓库：** <https://github.com/Fxxk-EA/fxxk-ea>

> FXXK EA 是愤怒玩家的恶搞项目，与 Electronic Arts Inc. 及西木工作室无任何关联；相关名称与商标归其各自权利人所有。

## 技术栈

纯静态站点，无构建步骤、无前端框架、无第三方运行时依赖：

- 语义化 HTML + CSS（自定义属性、Grid、容器自适应、`prefers-reduced-motion`）
- 少量原生 JavaScript（滚动进度、揭示动画、滚动高亮、原生 `<dialog>` 游戏档案）
- 自托管字体：Anton、Archivo、Noto Sans SC 文本子集
- 原创 SVG 游戏封面、Pillow 生成的社交分享图与 favicon
- GitHub Pages 直接托管

## 目录

```text
.
├─ index.html
├─ disclaimer.html
├─ Studios/
│  └─ wwsb/index.html   # Westwood Studios Byte 虚构工作室档案
├─ 404.html
├─ site.webmanifest
├─ sitemap.xml
├─ robots.txt
├─ .nojekyll
└─ assets
   ├─ css/style.css
   ├─ js/main.js
   ├─ fonts/            # 自托管 WOFF2
   └─ img/
      ├─ fxxk-ea-logo.webp
      ├─ og-image.jpg
      └─ games/         # 三张原创 SVG 封面
```

## 免责声明

本站是一个愤怒玩家的戏仿与恶搞项目，不是公司，与 Electronic Arts Inc.、Westwood Studios 及任何权利人均无关联。站内游戏、子工作室（包括 WWSB）、新闻、招聘与数据全部为虚构，不提供任何真实商品或服务。

首页 `#disclaimer` 提供摘要，完整条款见 [disclaimer.html](disclaimer.html)。如果权利人认为某些内容需要调整，可通过 GitHub Issues 联系。

## 本地预览

无需安装依赖。任选一种：

```powershell
# Python
python -m http.server 8765
```

```powershell
# Node.js（npx serve）
npx serve .
```

然后打开 <http://localhost:8765/>。

直接双击 `index.html` 也能阅读正文，但建议用 HTTP 服务测试字体、规范路径和对话框交互。

## 部署

仓库已配置为从 `main` 分支根目录通过 GitHub Pages 发布。更新站点只需：

```powershell
git add .
git commit -m "Update site"
git push
```

GitHub Pages 会在推送后重新发布。无需 Actions、无需构建产物。

## 无障碍与性能说明

- 全站键盘可操作，提供 skip link、可见焦点样式和原生对话框焦点管理。
- 支持 `prefers-reduced-motion`，关闭滚动揭示、跑马灯和轨道旋转。
- 图片均提供尺寸属性与文字替代；装饰性图形对辅助技术隐藏。
- 字体使用子集并按 `font-display: swap` 加载，避免阻塞首屏。
- 不包含分析脚本、Cookie、外部请求或追踪像素。

## 版权与声明

FXXK EA 是一个愤怒玩家的恶搞项目；站内游戏、新闻、人物及数据均为虚构创作。Logo 由项目所有者提供。Anton、Archivo 与 Noto Sans SC 按其各自的 SIL Open Font License 使用。

本项目与 Electronic Arts Inc. 及西木工作室（Westwood Studios）均无关联。“EA”、Westwood 及相关作品、商标归其各自权利人所有。
