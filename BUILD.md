# ThreadMap development / 开发

Use Node.js 26.13.1 or later in the 26.x release line and pnpm 11.7.0 for the Windows release build. The plugin uses its own dependency lockfile. Typert generation uses the DeepSeek Harness source and build tools from the pinned reference checkout.

在 Windows 构建发布包时使用 Node.js 26.13.1 或更新的 26.x 版本，以及 pnpm 11.7.0。插件使用自己的依赖锁文件，Typert 从固定版本的 DeepSeek Harness 源码和构建工具生成。

```powershell
pnpm install --frozen-lockfile
git clone --depth 1 --branch dsh-v0.1.5-rc.1 https://github.com/deepseek-ai/deepseek-harness.git .reference/deepseek-harness
git -C .reference/deepseek-harness rev-parse HEAD
pnpm -C .reference/deepseek-harness install --frozen-lockfile
pnpm -C .reference/deepseek-harness run build:lib
pnpm check
```

The reference commit is `183f08e9c6dde7e36cd2318eaee70b0da08fb35e`. You can use an existing prepared DSH checkout by setting `DSH_TARGET_ROOT` before building. `pnpm test` runs the plugin tests with the checked-in runtime files. `pnpm check` regenerates Typert, type-checks the plugin, bundles it, and runs the tests.

参考提交为 `183f08e9c6dde7e36cd2318eaee70b0da08fb35e`。已有准备好的 DSH 源码时，可以在构建前设置 `DSH_TARGET_ROOT`。 `pnpm test` 使用仓库里的运行文件执行插件测试。 `pnpm check` 会重新生成 Typert、做 TypeScript 检查、构建插件并运行测试。

Build the Windows ZIP against the exact target DSH Desktop release. Tag releases as `threadmap-v<version>` using the version in `package.json`. Publish the version-specific ZIP and its SHA-256 file together. [Desktop build guide](DESKTOP.md#构建--build)

Windows ZIP 要针对目标 DSH Desktop 版本构建。发布时用 `package.json` 中的版本创建 `threadmap-v<version>` 标签，同时上传对应的 ZIP 和 SHA-256 文件。 [Desktop 构建说明](DESKTOP.md#构建--build)
