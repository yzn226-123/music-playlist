# 个人音乐歌单管理系统

Vue 3 + Pinia + localStorage 实现的音乐歌单管理页面，作业提交用。

**在线演示**：https://yzn226-123.github.io/music-playlist/
**源码仓库**：https://github.com/yzn226-123/music-playlist

## 功能对照（README 里的 7 条要求）

| 要求 | 实现位置 |
| --- | --- |
| 卡片 / 列表展示歌名、歌手、专辑、时长、收藏状态、评分 | `src/App.vue` 顶部的「卡片 / 列表」切换 + `SongCard.vue` / `SongRow.vue` |
| 修改歌曲各项信息 | `SongDialog.vue` 编辑弹窗，对应 `updateSong` |
| 单曲删除 + 批量删除 | `removeSong` / `removeSelected`，卡片和列表里都能操作 |
| 收藏状态切换（已收藏 / 未收藏） | 心形按钮，对应 `toggleLike`；也有「已收藏 / 未收藏」筛选 |
| Pinia + 浏览器缓存持久化 | `src/stores/music.js`：state 从 `localStorage` 初始化，每次修改后 `persist()` 写回 |
| UI 自行设计 | 深色音乐 App 风格，卡片网格 + 列表双视图 |
| 提交 src 源码、演示视频、部署地址 | 见下方「提交清单」 |

额外做了：关键词搜索、全选、恢复示例数据、操作提示 toast、空状态。

## 运行

```bash
npm install
npm run dev
```

浏览器打开终端提示的地址（一般是 http://localhost:5173）。

打包：

```bash
npm run build
```

产物在 `dist/`。

## 部署到 GitHub Pages

1. 把代码推到 GitHub 仓库的 `main` 分支
2. `npm run build`
3. 把 `dist` 里的内容推到 `gh-pages` 分支
4. 仓库 Settings → Pages → 选 `gh-pages` 分支
5. 访问 `https://用户名.github.io/仓库名/`

`vite.config.js` 里已经设置 `base: './'`，部署到子路径不会白屏。

## 录演示视频时建议的顺序

1. 打开页面，说明这是歌单管理，共 6 首
2. 切换「卡片 / 列表」两种视图
3. 点添加歌曲，填一首新歌 → 保存，看它出现在最前面
4. 点编辑，改歌名 / 专辑 / 评分 → 保存，看到变化
5. 点星星改评分，点心形切换收藏
6. 用「已收藏」筛选，看筛选生效
7. 搜索框输入关键词，看搜索结果
8. 删除单首（确认弹窗）
9. 勾选多首 → 批量删除
10. **刷新页面**，说明数据还在（这就是 localStorage 持久化）

## 提交清单

- `src` 目录源码（不要带 `node_modules`）
- 演示视频
- 部署后的在线地址

## 换到自己的电脑继续写

这套代码是纯 JavaScript + Options API，不依赖 TypeScript，也不依赖特定编辑器插件。
换电脑后：`npm install` → `npm run dev` 即可，VS Code 里装 Vue (Official) 扩展体验更好，
记得把 Vetur 禁用，两者同时开可能冲突。
