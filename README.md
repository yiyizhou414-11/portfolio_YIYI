# ZHOU YIYI — Portfolio

Run `node dev.mjs` and visit http://localhost:4173/ (Node 18+). No dependencies.
Publish the main branch root with GitHub Pages. Project links are relative and hash routes work on refresh.
Edit src/projects.js for trilingual case studies, src/journal.js for dated milestones. Each text tuple is Chinese, English and Italian. Push to main to publish. Pull main before editing on a second machine.


## 两台 Mac 的工作方式

另一台电脑首次使用时运行 `git clone https://github.com/yiyizhou414-11/portfolio_YIYI.git`。进入目录双击 Start.command，或运行 `zsh Start.command`。需要 Node 18+ 和 Git。启动时在干净的 main 分支尝试快进同步，离线或有改动时可使用本机内容。退出预览按 Ctrl+C。

双击 Publish.command 将网页入口、src 中的 JS 和 CSS、assets 下的 WebP 更新发布到公开 main 分支。请先检查这些文件适合公开。需已配置 GitHub 写入权限。遇到远端新提交时先合并。网页由 Pages 从 main 根目录发布。

## 图片与交互

图片统一放在 assets，公开链接为 https://yiyizhou414-11.github.io/portfolio_YIYI/assets/ 加文件名。作品内点击图片即可放大并复制链接。原图读取失败时回退到同一 GitHub 仓库的 raw 地址。

The portfolio adapts the spring, drag and angle logic from David Haz’s React Bits CircularCarousel for a dependency-free DOM renderer. See REACT-BITS-LICENSE.md.
