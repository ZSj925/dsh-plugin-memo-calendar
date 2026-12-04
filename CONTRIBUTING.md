# Contributing · 参与贡献

感谢你愿意改进 `dsh-plugin-memo-calendar`。这个仓库本身就是一个完整的 DSH bundle：没有构建步骤，宿主半侧是 `lib/index.js`，浏览器半侧是 `lib/client.js`，清单是 `package.json` + `cordis.patch.yml`，界面文案在 `locale/`。

## 开发环境

- Node.js >= 20（只用于本地检查，运行插件不需要构建）
- 一个可用的 DeepSeek Harness（Desktop / Web GUI）；当前验证基线为 `0.2.2-rc.1`
- Git

## 本地检查

```bash
npm run check   # 两半代码语法检查 + 仓库一致性检查
npm test        # 仓库一致性检查
```

两条命令都是零依赖的，不需要 `npm install`。CI（`.github/workflows/ci.yml`）在 push `main`、`v*` tag 和 Pull Request 上执行同样的命令。

## 目录结构

```
lib/index.js       宿主半侧：HTTP 路由、entries.json 读写与旧数据迁移
lib/client.js      浏览器半侧：window.__ModuleLoader__ 懒加载工厂，
                   注册 main 面板与 sidebar.panellist 图标
locale/zh.json     界面文案（中文）
locale/en.json     界面文案（英文），必须与 zh 同步
cordis.patch.yml   DSH bundle 的插件注入行
test/repo-check.mjs 仓库一致性检查（manifest / 链接 / 变更日志 / CI）
docs/images/       README 截图
```

## 修改指引

- **数据**：只写入 `<DSH_HOME>/memo-calendar/entries.json`，不新增网络请求，不上传任何内容。改动数据格式时必须保证读取时能规范化旧数据，并同步更新 README 的数据说明与 FAQ。
- **宿主半侧**：新增或修改 HTTP 路由时同步更新 README 的路由表；写入保持串行化，继续使用「写临时文件 + rename」落盘。
- **浏览器半侧**：跟随宿主亮/暗主题的 `--dsw-*` 变量；不引入构建工具或运行时依赖。
- **文案**：`locale/zh.json` 与 `locale/en.json` 同时修改。
- **清单**：`package.json` 的 `exports`、`files`、`dsh` 字段和 `cordis.patch.yml` 保持相互一致。
- **兼容性**：默认分支是 `main`；面向用户的破坏性变更需要在 PR 中明确说明并写入 `CHANGELOG.md`。

## 提交规范

使用 [Conventional Commits](https://www.conventionalcommits.org/)：

```
feat(scope): 新增能力
fix(scope): 修复问题
docs: 文档
style: 格式/样式，无行为变化
refactor: 重构
test: 测试
chore: 杂项（发布、依赖、CI）
```

一次提交只做一件事，提交信息描述「为什么」而不只是「改了什么」。

## Pull Request

- 说明改动动机与结果，关联相关 issue。
- 确认本地 `npm run check` 和 `npm test` 通过。
- 涉及界面的改动请附截图（明/暗主题各一张更好）。
- 不要提交 `node_modules`、日志、本地数据文件、个人备忘录截图或绝对本地路径。
- 保持数据文件向后兼容；如有破坏性变更，在 PR 描述与 `CHANGELOG.md` 中显式标注。

## 行为准则

友善、具体、就事论事。仓库文档中英双语，请尊重不同语言的使用者。

## 许可

提交的代码以 [MIT](LICENSE) 许可发布。
