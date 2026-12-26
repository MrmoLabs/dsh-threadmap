# ThreadMap for DSH

ThreadMap organizes one DSH base conversation as a branchable, navigable tree with one question-and-answer turn per node.

[简体中文](README.zh.md) · [Windows installation and compatibility](DESKTOP.md) · [Development](BUILD.md)

![ThreadMap in DSH Desktop with the root session on the left, the selected branch in the center, and four example nodes on the right.](docs/screenshots/threadmap-desktop.png)

## Install on Windows

Open a new DSH Desktop installation once to initialize its profile. Fully quit Desktop before pasting this command into Windows PowerShell.

```powershell
& ([scriptblock]::Create((Invoke-RestMethod 'https://raw.githubusercontent.com/MrmoLabs/dsh-threadmap/main/scripts/threadmap-desktop.ps1'))) Install
```

Use `Upgrade` or `Uninstall` in place of `Install`. The script detects the Desktop version, verifies the matching ZIP, and keeps conversation data during removal. The rc.4 ZIP is published here. The same command still supports rc.2 and rc.3 through the earlier Workbench releases. Reopen Desktop and choose **Guide → ThreadMap → Enable for this conversation**. [Published Windows ZIPs](DESKTOP.md#手动安装-zip--install-the-zip-manually)

## DSH compatibility

The supported DSH versions are `0.1.5-rc.1`, `0.1.6-alpha.1`, `0.1.6-alpha.2`, `0.1.7-alpha.2`, and `0.2.3-alpha.4`, plus Desktop `0.2.2-rc.5` and `0.3.0-rc.1` through `0.3.0-rc.5`. Apply the matching extension-point patch when building DSH. All ThreadMap data, UI, and interaction logic lives in the plugin.

The patches let ThreadMap route a native composer submission to a child session and keep the root session selected in the workspace list. The Windows ZIP registers these two patched client modules in the Desktop profile. [Patch details](PATCH_NOTES.md)

## Current capabilities

- Adds a ThreadMap entry to the right-sidebar guide.
- Creates an independent child Session for each question and inherits the ancestor conversation.
- On patched Desktop `0.2.2-rc.5` and `0.3.0-rc.1` through `0.3.0-rc.5`, select text in a completed historical answer and click “Quote and branch”. Send from the native composer to fork through the selected answer's turn. Remove the quote card to restore the default branch point.
- Shows only the user's original question on each graph node.
- Focus aligns the current node and its ancestors in one column. Tree centers parents above their branches. Compact fits more nodes on screen. ThreadMap remembers the selected layout.
- Drag empty space to pan. Click “Locate current” to return to the active node or click the zoom percentage to reset to 100%.
- Supports arrow-key navigation, current-path highlighting, and collapsing inactive branches.
- Opens the complete ancestor conversation in the center when a node is selected.
- Keeps only the base conversation visible in the left conversation list.
- Offers “Export as a regular DSH conversation” in the ThreadMap sidebar on Desktop `0.2.2-rc.5`, Desktop `0.3.0-rc.1` through `0.3.0-rc.5`, and DSH `0.2.3-alpha.4`. Older supported releases offer it in the native branch action's position.
- Shows export progress, prevents duplicate clicks, and limits off-screen rendering in a freshly exported long conversation to reduce page jank.
- Explains that a child inherits its complete ancestor path: the context indicator is the current request pressure, while the token total is cumulative across model/tool steps and can include repeated cache reads.
- Leaves ordinary DSH conversations unchanged.

## Context and token semantics

ThreadMap uses DSH's native Session fork. A child receives the ancestor event history once and then appends its own turn. The same ancestor is not duplicated inside one request, but a deeper path naturally produces a larger context. A tool-heavy turn can also invoke the model several times; every step carries the current context, so its cumulative token total can be much larger than the context indicator.

This is the same history model used by ordinary DSH conversations: an ordinary Session keeps appending messages, while a native branch seeds a new Session from the selected completed-turn prefix. DSH mitigates growth with provider KV-cache reuse, pruning for oversized tool results, automatic compaction at the configured pressure threshold (80% by default), and the manual `/compact` command. ThreadMap adds no second copy to an individual model request and inherits those native compaction rules.

## Development status

This is an early development build. The current build has passed local `dsh web` checks for the three-column flow, canvas panning, layout switching, keyboard navigation, branch collapsing, restart recovery, and export flow, but it is still not recommended for important conversations. Development and validation use `dsh web` directly.
