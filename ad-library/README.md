# 广告档案与公开预览

浏览入口：`index.html`。桌面页与旧桌面地址会进入同一个广告档案。

- `index.html#tools` → OpenDesign 视频素材工具 → 实践案例。
- `index.html#tools?id=opendesign&view=case`：案例视频，可在 AIO 与 Google Maps 之间切换。
- `index.html#tools?id=opendesign&view=case&case=google-maps`：Google Maps 母版复用案例。
- `index.html#tools?id=opendesign&view=components`：组件预览，支持搜索与按场景筛选。
- 旧的 `#showcase` 和 `#video-components` 链接会自动归入该工具，不再作为一级分类。
- 其他分类保留方法摘要与工作路径。

## 发布范围

本站只公开经过选择的视频、封面、组件预览及简介。完整可编辑工程、组装脚本、配方、业务原始数据和内部文档不在本仓库发布；不向浏览器提供私有仓库凭据或直接读取私有仓库。

公开预览文件可以被访问者保存，不把隐藏下载按钮当作访问保护。私有内容继续由私有仓库权限管理。

## 以后增加预览

1. 仅把准备公开的 MP4 和封面放入 `media/`。检查画面中的账号、业务数据与授权范围。
2. 在 `assets/preview-data.js` 中填写名称、场景、简介、时长和相对路径。组件列表会自动出现在页面中。
3. 检查搜索、筛选、播放、暂停、跳转与手机显示，再提交到 `main`。现有 GitHub Pages 自动发布。

`assets/previews.js` 负责展示与播放器交互，`assets/archive.js` 保留原档案分类和路由。首次进入只加载封面，点击播放后才加载视频。
