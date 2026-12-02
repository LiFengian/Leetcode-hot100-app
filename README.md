# Hot100 Lab

面向 LeetCode Hot100 的 C++17 学习工作台。包含 18 个 STL 与数据结构条目、15 个算法模板和 100 道题目的知识索引。全局搜索支持中文别名、STL 名称、API、少量拼写误差与结果分类。收藏、笔记和学习状态自动保存到当前浏览器的本地存储。

## 启动项目

交付压缩包已附带 `dist`。如果只想在本机试用，可在解压后的 `hot100-lab` 目录运行下列命令，再打开 `http://127.0.0.1:4173/`。

```sh
python scripts/preview.py
```

请使用 Node.js 22.12+（22 系列）或 24+ 及其自带的 npm。从项目根目录运行以下命令。

```sh
npm ci
npm run dev
```

在浏览器打开终端显示的地址，默认是 `http://localhost:5173/`。如需在同一局域网的 iPhone 或 iPad 查看界面，运行 `npm run dev -- --host`，然后用 Safari 打开终端显示的 Network 地址。

运行测试、构建和生产预览。

```sh
npm test
npm run build
npm run preview
```

打开终端显示的预览网址，默认是 `http://localhost:4173/`。离线缓存只在生产构建下注册，并要求 HTTPS 或访问设备自己的 localhost。开发机的普通局域网 HTTP 地址适用于检查界面，手机上的离线与安装验收请用 HTTPS 部署网址。

## 发布到 GitHub 和 Vercel

1. 在 GitHub 创建一个仓库。若使用下列命令推送，创建时请保留空仓库，避免初始化提交与本地提交分叉。
2. 在本项目根目录运行下列命令，将远程地址替换为自己的仓库地址。

   ```sh
   git init -b main
   git add .
   git commit -m "Build Hot100 Lab MVP"
   git remote add origin https://github.com/你的账号/hot100-lab.git
   git push -u origin main
   ```

3. 在 Vercel 选择 **Add New → Project**，导入仓库。选择 **Vite**，构建命令为 `npm run build`，输出目录为 `dist`。项目根目录包含 `package.json` 和 `vercel.json`，无需环境变量。
4. 发布成功后，在 Safari 打开 Vercel 提供的 HTTPS 地址。后续推送到 GitHub 的生产分支可触发新部署。

[Vercel 的 Vite 部署文档](https://vercel.com/docs/frameworks/frontend/vite)

## 在 Safari 上安装和验证离线

- iPhone / iPad。在 Safari 打开部署网址，在共享菜单选择「添加到主屏幕」。如果系统显示「作为网页 App 打开」，打开该选项后添加。通过主屏幕图标上线打开一次，待缓存完成即可离线使用。 [Apple iPhone 指南](https://support.apple.com/zh-cn/guide/iphone/iphea86e5236/27/ios/27) · [Apple iPad 指南](https://support.apple.com/zh-hans/guide/ipad/ipad8f1f7a29/ipados)
- Mac。在 Safari 直接打开部署网址。macOS Sonoma 14 或更新版本可从 Safari「文件」菜单选择「添加到程序坞」。 [Apple Mac 指南](https://support.apple.com/zh-cn/104996)
- 离线验收。在线打开应用并等待缓存完成，随后断网，从主屏幕图标或 Safari 重新打开。试着搜索 `unordered_map`、查看 C++ 模板，再刷新确认笔记和学习状态仍在。力扣原题链接需要联网。
- 学习记录随浏览器和站点地址保存。换设备、换域名、清除站点数据，或由普通 Safari 标签切换为独立网页 App 时，请以新界面中的实际记录为准。

## 维护知识内容

- `src/data/structures.ts` 管理速查条目。添加概念、案例、声明、API 复杂度、C++17 示例和关联题号。哈希容器的平均与最坏复杂度应分别说明。
- `src/data/algorithms.ts` 管理算法模板。添加别名、适用场景、解题步骤、模板代码、时间与空间复杂度，以及关联题号和结构 ID。
- `src/data/problems.ts` 管理 Hot100 元数据。关联 STL 和算法的 ID。对当前 15 个模板之外的具体解法，可使用 `techniques`。题单来源为 [力扣 Hot100 学习计划](https://leetcode.cn/studyplan/top-100-liked/)。
- 保持既有 ID 稳定，收藏和笔记使用这些 ID 保存。增删知识条目时，更新 `tests/verify.mjs` 中的数量断言，并执行 `npm test` 和 `npm run build`。Service Worker 的缓存版本由构建内容自动生成。

每日目标设为阅读 3 个不同条目。访问详情页会计入当日阅读，标记「已掌握」才会增加累计掌握数。
