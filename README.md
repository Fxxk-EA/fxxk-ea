# FXXK EA — 游戏做完了再卖

一家**虚构的**独立游戏发行商官网。项目模仿大型游戏发行商网站的视觉语言：巨大字号、深色画廊、金属徽标、编辑式排版；内容则反过来讲——完整的游戏、诚实的价格、不抽卡、不强制联网、关服后仍可游玩。

**在线站点：** <https://bilibiliDFYH.github.io/fxxk-ea/>  
**仓库：** <https://github.com/bilibiliDFYH/fxxk-ea>

> FXXK EA 是虚构品牌。本项目是品牌网站与前端设计演示，与 Electronic Arts Inc. 无任何关联。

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

FXXK EA、站内游戏、新闻、人物及数据均为虚构创作。Logo 由项目所有者提供。Anton、Archivo 与 Noto Sans SC 按其各自的 SIL Open Font License 使用。

本项目与 Electronic Arts Inc. 无任何关联。“EA”及相关商标归其各自权利人所有。
