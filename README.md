# Visual Components 5.2 Robot Settings 参数手册

面向 Visual Components Premium OLP 5.2 的简体中文离线手册。参数面板的当前值对应上传的 ARC-2000i 截图，建议值来自原说明中的工程试调策略。

## 离线阅读

解压整个 ZIP，双击同一层的 `index.html`。保留 `assets` 和 `content` 在原位置。页面、图片、搜索和交互均随包提供，外部帮助链接需要联网。目前浏览器可直接用 `file://` 打开，无需安装依赖或启动本地服务。

顶部提供 Common、Path、Auto search、Setup 和 Solver。Solver 下有 Process、Search、Via 三个子页。Groups 的内容位于 Process 附录。可以展开参数组、点击字段查看截图值和说明、打开并缩放原始截图，或用 Ctrl+K / ⌘K 搜索。参数详情里的 “复制参数链接” 会带上相应的页内定位。离线链接包含当前文件路径，分享给其他读者时可在发布后的网页复制链接。

交互图使用示意模型。Process 的标准预设来自原文，另外三套在原文推荐范围内选取参数，以演示切换和复制。复制结果是制表符分隔的人工录入清单。浏览器限制剪贴板访问时，网页会选中待复制文本。浏览器允许存储时，调试清单的勾选会自动保留在当前设备。

## 发布到 GitHub Pages

1. 把压缩包内容放到仓库发布目录，使该目录直接包含 `index.html`、`.nojekyll`、`assets/` 和 `content/`。保留目录层级。
2. 打开仓库的 **Settings → Pages**，将 Source 设为 **Deploy from a branch**，选择包含文件的分支，例如 `main`。文件放在仓库根目录时选 `/(root)`，放在 `docs/` 时选 `/docs`，保存设置。
3. 待 Pages 完成发布，打开它显示的网站地址。项目站点一般形如 `https://<owner>.github.io/<repo>/`。例如在地址后加 `#solver-process--p-general-interpolation-step` 可直接定位 Process 的插值步长。

[GitHub Pages 发布源配置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 项目文件

| 路径 | 内容 |
| --- | --- |
| `index.html` | 七页正文、表格、参数索引和演示界面 |
| `assets/style.css` | 深色主题、响应式布局和打印样式 |
| `assets/app.js`、`assets/data.js` | 交互、搜索、参数资料与预设 |
| `assets/screenshots/` | 7 张用户提供的原始 PNG |
| `assets/svg/` | 原图和交互图的 SVG 素材。互动控件与图形联动在网页内运行 |
| `content/manual.zh-CN.md` | 完整中文稿，带 Groups 附录和更新后的来源链接 |
| `SOURCES.md`、`LICENSE` | 来源、版本与授权范围 |

打开 [来源与使用范围](SOURCES.md) 可查看截图、原文、辅助图及官网的对应关系。
