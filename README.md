# dsh-plugin-memo-calendar · 日历备忘录

> [English](README.en.md) · 简体中文

[![CI](https://github.com/ZSj925/dsh-plugin-memo-calendar/actions/workflows/ci.yml/badge.svg)](https://github.com/ZSj925/dsh-plugin-memo-calendar/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/ZSj925/dsh-plugin-memo-calendar?color=blue)](https://github.com/ZSj925/dsh-plugin-memo-calendar/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![DSH](https://img.shields.io/badge/DSH-0.2.2--rc.1-blueviolet.svg)](https://github.com/deepseek-ai)

给 **DeepSeek Harness（DSH）** 的月历加上备忘录：点选任意一天，一条一条添加，每条都能单独编辑、排序、移动，或一键完成并删除；另有一份不绑定日期的**长期清单**。数据只写在本机，插件零构建、无运行时依赖，界面中英双语并跟随宿主明暗主题。

> 兼容 DSH `0.2.2-rc.1`（Desktop / Web GUI）；安装后刷新页面即可使用。

---

## 📸 效果

| 月历总览：选中某一天，右侧是该日的备忘录面板 | 单日多条备忘录：列表、更新时间与底部输入框 |
| --- | --- |
| ![月历总览](docs/images/01-calendar.png) | ![单日多条备忘录](docs/images/02-day-memos.png) |

![长期备忘录标签页：一份不绑定日期的独立清单](docs/images/03-long-term.png)

## ✨ 功能特性

### 📅 月历与每日备忘录

- 主面板中的完整月历，从侧边栏的面板列表打开；以周一为一周开头，可切换上 / 下个月，一键「今天」。
- 每天可以添加任意多条独立备忘录，一次添加一条，点击日期即可查看或添加。
- 当日面板底部是输入框：写完点「添加」，或按 `Ctrl`/`Cmd` + `Enter`。
- 每条备忘录独立保存并显示更新时间；可随时编辑、删除或一键完成，互不影响。
- 月历单元格显示当天的备忘录条数，并预览最新一条；月历下方显示本月与全部日期的天数、条数统计。
- 今天用淡色背景、细描边和日期旁的小圆点标记，日期本身与其他日期一致。

### 🗂 整理

- **编辑**：点「编辑」原地修改，`Ctrl`/`Cmd` + `Enter` 保存，`Esc` 取消。
- **删除**：点「删除」后需再点「确认删除」，避免误删。
- **完成**：每条备忘录都有「完成」按钮，点一下即标记完成并自动删除，无需二次确认；完成后 8 秒内提示条上会出现「撤销」，点它可按原 id、原时间和原位置恢复这条备忘录。日期的条数、最新预览与统计随即更新，长期清单里的条目也同样适用。
- **拖动排序**：拖动每条备忘录左侧的手柄即可调整当天顺序，松手立即保存，重启后仍然保留。
- **拖到其他日期**：按住手柄把备忘录拖到月历上的其他日期，松手即移动到目标日期。
- **清空本日**：需要二次确认；清空后这一天会从月历中移除。

### 🗒 长期备忘录

- 「长期」标签页是一份不绑定日期的独立清单：可以直接添加、编辑、完成和删除，也可以拖动左侧手柄调整顺序，顺序会保存。
- 长期备忘录独立保存在数据文件的顶层 `longTerm` 数组，不属于任何日期，也不计入月历的每日记录。
- 旧版本中标记为长期的备忘录会在读取时自动迁移到这份独立清单。

### 🎨 外观与交互

- 跟随 DSH 的明暗主题与 `--dsw-*` 主题变量，面板与其他 DSH 界面保持一致。
- 界面文案支持简体中文和英文，跟随 DSH 的界面语言切换。
- 今天标记、每日条数、最新一条预览与统计摘要，方便一眼看清记录分布。

### 🔒 数据

- 数据只保存在本机的一个 JSON 文件里：不发起外部网络请求、不上传、无遥测。
- 写入串行化，并采用「写临时文件 + rename」落盘；文件损坏时会另存备份，不直接覆盖。

## 🚀 安装

要求：

- DSH `0.2.x`（验证基线 `0.2.2-rc.1`，Desktop / Web GUI）。
- 无需构建：仓库本身就是可安装的 DSH bundle——`package.json` 的 `dsh.bundle.patch` 指向 `cordis.patch.yml`，宿主半侧是 `lib/index.js`，浏览器半侧是 `lib/client.js`，没有依赖也没有打包步骤。

从 GitHub 安装：

```bash
dsh plugin add github:ZSj925/dsh-plugin-memo-calendar
```

或安装本地目录：

```bash
dsh plugin add link:/absolute/path/to/dsh-plugin-memo-calendar
```

安装后刷新 Web UI。侧边栏的面板列表会出现「备忘录」日历图标，点击即可打开。如果没有出现，请在「设置 → 插件」中确认 `dsh-plugin-memo-calendar` 已启用，然后刷新页面。

## 📖 使用

1. **打开面板**：安装后刷新 Web UI，在侧边栏面板列表点「备忘录」（日历图标）；面板默认选中今天。
2. **选日期**：点月历上的任意一天查看当天备忘录；用标题栏两侧的箭头切换月份，点「今天」回到今天。
3. **添加**：在右侧底部输入框写一条，点「添加」或按 `Ctrl`/`Cmd` + `Enter`。写完一条可以接着写下一条。
4. **编辑 / 删除 / 完成**：每条备忘录下方有「编辑」「完成」与「删除」；删除需要二次确认，点「完成」会把这条标记完成并直接删除——**点错了就在 8 秒内点提示条上的「撤销」**，备忘录会按原样回到列表；编辑时 `Ctrl`/`Cmd` + `Enter` 保存、`Esc` 取消。
5. **排序**：拖动每条左侧的手柄调整当天顺序，松手即保存。
6. **移动**：按住手柄把备忘录拖到月历上的其他日期，松手即移动到目标日期。
7. **清空一天**：点右上角「清空本日」，再点一次「确认清空」。
8. **长期备忘录**：切到「长期」标签页，直接添加不绑定日期的条目；这里的拖动排序同样会保存。

## 🔒 数据与隐私

数据只保存在本机的一个 JSON 文件里：

```text
<DSH_HOME>/memo-calendar/entries.json      # 默认：~/.dsh/memo-calendar/entries.json
```

```json
{
  "version": 4,
  "entries": {
    "2026-11-16": {
      "items": [
        {
          "id": "6f0d0e1a-…",
          "text": "今天的第一条备忘录。",
          "createdAt": "2026-11-16T10:00:00.000Z",
          "updatedAt": "2026-11-16T10:00:00.000Z"
        }
      ]
    }
  },
  "longTerm": [
    {
      "id": "88d1c5b2-…",
      "text": "一条不绑定日期的长期备忘录。",
      "createdAt": "2026-11-16T10:05:00.000Z",
      "updatedAt": "2026-11-16T10:05:00.000Z"
    }
  ]
}
```

- 顶层 `version` 是**数据格式版本**（当前为 `4`），与插件版本无关。
- 长期备忘录独立保存在顶层 `longTerm` 数组；删除某天的最后一条备忘录后，这一天会从月历中移除。
- 每次改动都会立即写入：写入串行化，并采用「写临时文件 + rename」落盘，中断的保存不会留下写了一半的文件。
- 文件无法解析时会保留为 `entries.json.corrupt-<时间戳>`，不会被直接覆盖；下一次保存会生成新的 `entries.json`。
- 备份时复制这一个文件即可；恢复时在 DSH 退出后把备份放回同一路径。
- 容量上限：单条文本 200,000 字符，每天最多 200 条，最多 5,000 天，长期备忘录最多 1,000 条。

旧数据会在读取时自动转换，原有文字不会丢失：

- 上一版的单段文字会变成当天的一条备忘录；
- 旧版中带有 `longTerm` 标记的备忘录会被移入顶层 `longTerm` 数组；
- 旧原型的 `notes.json` 会按原笔记逐条导入（标题与正文合并为一条）。

**隐私**：插件不发起任何外部网络请求，没有账号、没有云端、也没有遥测；所有读写都是 Web UI 到本机同源路由 `/dsh-memo/api/` 的请求。你的备忘录只存在于这台机器上。

## ❓ 常见问题

### 侧边栏里没有「备忘录」图标？

- 安装后刷新一次 Web UI；插件未启用时不会出现入口。
- 在「设置 → 插件」中确认 `dsh-plugin-memo-calendar` 已启用，并确认版本为 `1.1.2`。
- 确认 DSH 版本符合要求（验证基线 `0.2.2-rc.1`），必要时重启 DSH 后再刷新。

如果面板能打开但提示「本地存储服务没有响应」，说明宿主半侧的路由没有加载：确认插件已启用、DSH 版本兼容后，重启 DSH 再刷新。

### 数据存在哪里？怎么备份或重置？

- 位置固定为 `<DSH_HOME>/memo-calendar/entries.json`（默认 `~/.dsh/memo-calendar/entries.json`），`DSH_HOME` 环境变量可覆盖该默认位置。
- 备份：复制 `entries.json`。恢复：退出 DSH 后把备份放回原路径，再启动 DSH。
- 重置：退出 DSH 后删除 `entries.json`，重新启动即以空数据开始；只想清空某一天，用面板里的「清空本日」即可。

### 为什么数据文件里写的是 `"version": 4`？

这是 entries.json 的**数据格式版本**，不是插件版本。插件在读取时按它规范化旧数据；1.0.0、1.1.0 与 1.1.2 都没有改变数据格式，所以沿用 `4`——升级插件不会动你的备忘录。

### 插件版本和数据版本有什么区别？

插件版本（`package.json` / GitHub Release 中的 `1.1.2`）是发布版本：`1.0.0` 是第一个公开版本，`1.1.0` 增加了「完成」一键删除，`1.1.2` 为「完成」补上了撤销；数据版本（entries.json 中的 `"version": 4`）是存储格式版本。两者独立演进：只有数据格式变化时 `version` 才会增加，并由插件在读取时自动迁移。

### 为什么不支持云同步 / 多设备同步？

这是有意的设计：插件只读写本机文件，不发起网络请求、不需要账号，也不上传任何内容。需要多设备使用时，请手动复制 `entries.json`。

### 怎么卸载？

在 DSH 中移除插件即可（与安装方式对应）：

```bash
dsh plugin remove dsh-plugin-memo-calendar
```

刷新页面后入口与样式一起消失，也可以先在插件管理中停用再移除。卸载不会自动删除数据文件；需要清理时手动删除 `<DSH_HOME>/memo-calendar/entries.json`。

## 🧑‍💻 开发与测试

不需要打包器：宿主半侧是普通 ESM 模块（`lib/index.js`），浏览器半侧是 `window.__ModuleLoader__` 的懒加载工厂（`lib/client.js`），没有构建步骤，也没有运行时依赖。

仓库自带零依赖检查（Node.js ≥ 20）：

```bash
npm run check   # 两半代码语法检查 + 仓库一致性检查（manifest / 链接 / 变更日志 / CI）
npm test        # 仓库一致性检查
```

`test/repo-check.mjs` 校验清单字段、12 条路由与 README 的对应、locale、文档相对链接、截图 PNG、CHANGELOG 版本与 CI 配置等。CI（`.github/workflows/ci.yml`）在 push `main`、`v*` tag 和 Pull Request 上运行同样的两条命令。

目录结构：

```text
dsh-plugin-memo-calendar/
├─ lib/index.js          # 宿主半侧：12 条同源 HTTP 路由、entries.json 读写与旧数据迁移
├─ lib/client.js         # 浏览器半侧：main 面板 + sidebar.panellist 图标（React，无构建）
├─ cordis.patch.yml      # DSH bundle 注入行
├─ locale/{zh,en}.json   # 插件元信息文案（中 / 英）
├─ icon.svg              # 原创图标
├─ docs/images/          # README 截图
├─ test/repo-check.mjs   # 零依赖仓库一致性检查
├─ .github/workflows/ci.yml
├─ package.json          # bundle 清单：dsh.bundle.patch + dsh.client(web)
├─ CHANGELOG.md
├─ CONTRIBUTING.md       # 开发环境、检查命令、提交与 PR 规范
├─ README.md / README.en.md
└─ LICENSE
```

许可以 [MIT](LICENSE) 发布；提交改动前请先读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 🔌 对外接口

<details>
<summary>14 条同源 JSON 路由（点击展开）</summary>

宿主注册 14 条同源 JSON 路由，都在 `/dsh-memo/api/` 下，仅接受来自 DSH Web UI 的同源请求：

| 方法 | 路径 | 请求体 | 返回（主要字段） |
| --- | --- | --- | --- |
| GET | `/dsh-memo/api/ping` | — | `{ ok, name, version, days, memos, longTermMemos, dataFile }` |
| GET | `/dsh-memo/api/list` | — | `{ version, entries, longTerm, days, memos, longTermMemos }` |
| POST | `/dsh-memo/api/add` | `{ date, text }` | `{ item, items, days, memos }` |
| POST | `/dsh-memo/api/update` | `{ date, id, text }` | `{ item, items, days, memos }` |
| POST | `/dsh-memo/api/delete` | `{ date, id }` | `{ ok, removed, items, days, memos }` |
| POST | `/dsh-memo/api/reorder` | `{ date, ids }` | `{ items, days, memos }` |
| POST | `/dsh-memo/api/move` | `{ fromDate, toDate, id }` | `{ item, fromItems, toItems, days, memos }` |
| POST | `/dsh-memo/api/longterm/add` | `{ text }` | `{ item, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/longterm/update` | `{ id, text }` | `{ item, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/longterm/delete` | `{ id }` | `{ ok, removed, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/longterm/reorder` | `{ ids }` | `{ longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/restore` | `{ date, item, index }` | `{ item, items, days, memos }` |
| POST | `/dsh-memo/api/longterm/restore` | `{ item, index }` | `{ item, longTerm, longTermMemos }` |
| POST | `/dsh-memo/api/clear` | `{ date }` | `{ ok, removed, days, memos }` |

日期使用本地日历日期，格式为 `YYYY-MM-DD`。路由会拒绝显式跨站请求（`Sec-Fetch-Site: cross-site`）以及 `Origin` 与 `Host` 不匹配的请求。`days` 为有备忘录的天数，`memos` 为按日期保存的备忘录与长期备忘录的总条数，`longTermMemos` 单独给出长期条数；`ping` 的 `dataFile` 是数据文件名（不含目录）。

</details>

## 🔗 相关链接

- [更新日志 CHANGELOG.md](CHANGELOG.md)
- [贡献指南 CONTRIBUTING.md](CONTRIBUTING.md)
- [问题反馈 / Issues](https://github.com/ZSj925/dsh-plugin-memo-calendar/issues)
- [English README](README.en.md)
- [MIT License](LICENSE)

如果这个插件对你有用，欢迎点个 ⭐ Star。

---

[MIT](LICENSE) © 2026 ZSj925
