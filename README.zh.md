# ThreadMap for DSH

ThreadMap 将一个 DSH 基准对话组织成可分支、可回溯的一问一答树。

[English](README.md) · [Windows 安装与兼容性](DESKTOP.md) · [开发与构建](BUILD.md)

![DSH Desktop 中的 ThreadMap，左栏显示根会话，中间显示当前分支的问答，右栏展开四个示例节点。](docs/screenshots/threadmap-desktop.png)

## 在 Windows 安装

刚安装 DSH Desktop 时先打开一次初始化 Profile。从应用菜单完全退出 Desktop，再把下面一行粘贴到 Windows PowerShell。

```powershell
& ([scriptblock]::Create((Invoke-RestMethod 'https://raw.githubusercontent.com/MrmoLabs/dsh-threadmap/main/scripts/threadmap-desktop.ps1'))) Install
```

将末尾的 `Install` 改成 `Upgrade` 或 `Uninstall` 即可升级或卸载。脚本会自动识别 Desktop 版本、校验对应的 ZIP，卸载时保留会话数据。rc.4 安装包在本仓库发布。同一条命令仍可安装 rc.2 和 rc.3 的 Workbench 旧版发布包。安装后重新打开 Desktop，在会话右栏选择「开始 → ThreadMap → 为当前对话启用」。 [公开 Windows 安装包](DESKTOP.md#手动安装-zip--install-the-zip-manually)

## DSH 兼容性

当前支持 DSH `0.1.5-rc.1`、`0.1.6-alpha.1`、`0.1.6-alpha.2`、`0.1.7-alpha.2`、`0.2.3-alpha.4`，以及 Desktop `0.2.2-rc.5` 和 `0.3.0-rc.1` 至 `0.3.0-rc.5`。构建 DSH 时应用对应版本的扩展点补丁。ThreadMap 的数据、界面和交互逻辑都在插件中。

补丁为原生输入框增加发送目标选择，并让左栏在切换分支时继续高亮根会话。Windows ZIP 通过 Desktop Profile 加载这两个适配模块。 [补丁说明](PATCH_NOTES.md)

## 当前能力

- 在右侧栏“开始”页提供 ThreadMap 入口。
- 每次从当前节点提问时创建独立子 Session，并继承祖先对话。
- 在已适配的 Desktop `0.2.2-rc.5` 及 `0.3.0-rc.1` 至 `0.3.0-rc.5` 中，选中一段已完成的历史答复，点「引用并分支」，再从原生输入框发送。新分支继承到该答复所在的轮次。移除引用卡片可恢复默认分支起点。
- 图谱节点只显示用户的原始问题。
- 「聚焦路径」将当前节点和祖先排成一列。「完整画布」展示分支结构，「缩略画布」在同一空间显示更多节点。图谱会记住上次选择。
- 拖动空白处平移，点击底部「定位当前」找回当前节点。点击缩放百分比可恢复 100%。
- 支持方向键导航、当前路径高亮和非当前分支折叠。
- 点击节点后，中间区域打开该节点对应的完整祖先对话。
- 左侧会话列表只显示图谱的基准对话入口。
- Desktop `0.2.2-rc.5`、Desktop `0.3.0-rc.1` 至 `0.3.0-rc.5` 和 DSH `0.2.3-alpha.4` 在 ThreadMap 右栏提供“导出为普通 DSH 对话”。较早的已适配版本在会话的原生分支动作位置提供导出。
- 导出期间显示处理中状态并阻止重复点击；刚导出的超长普通对话仅绘制视口附近内容，降低页面卡顿。
- 不属于 ThreadMap 的普通 DSH 对话保持原有行为。

## DSH 0.2.3-alpha.4

在 DSH 标签 `dsh-v0.2.3-alpha.4` 的源码根目录执行，使用 Node.js `^24.22.3 || >=26.13.1`。

```powershell
$threadmap = 'D:/Projects/dsh-threadmap-standalone'
git apply --check "$threadmap/patches/dsh-0.2.3-alpha.4-threadmap-hooks.patch"
git apply "$threadmap/patches/dsh-0.2.3-alpha.4-threadmap-hooks.patch"
pnpm install --frozen-lockfile
pnpm run build
pnpm run dsh plugin --profile web add "link:$threadmap"
pnpm run dsh --profile web --no-open
```

打开会话右栏的「开始 → ThreadMap」，启用后用原生输入框发送。要导出某条路径，先在图谱选中已完成的节点，再点右栏的导出按钮。

## 开发状态

这是早期开发版本，当前构建已完成本地 `dsh web` 的三栏交互、布局切换、键盘导航、分支折叠、重启恢复与导出流程验收，但仍不建议用于重要会话。启动和验收统一使用 `dsh web`，不依赖项目外的启动脚本环境。
