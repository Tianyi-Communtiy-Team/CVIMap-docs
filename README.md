# CVIMap-docs

中文 VOCALOID 资讯地图（CVIMap）的官方文档站源码，基于 [VuePress 2](https://v2.vuepress.vuejs.org/) + Plume 主题，线上地址：<https://docs.ltycommunity.cn>。

## 本地开发

```bash
pnpm install
pnpm docs:dev      # 本地预览
pnpm docs:build    # 构建静态文件到 docs/.vuepress/dist
```

## 自动部署

本仓库配置了 GitHub Actions 工作流 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

- **触发条件**：向 `main` 分支 push（合并 PR 或直接提交文件修改均会触发），也可在 Actions 页面手动触发。
- **执行过程**：工作流通过 SSH 登录服务器，服务器上的 `github_deploy.sh` 拉取本仓库最新代码，同步到 VuePress 工作目录；若服务未运行则自动重启。
- **部署日志**：服务器上 `/www/wwwlogs/cvimap-docs-deploy.log`。
- **所需 Secret**：`DOCS_DEPLOY_KEY`（SSH 私钥，对应公钥已加入服务器，且限定只能执行部署脚本）。

部署为增量同步，正常情况下文档站无需停机。

## 许可证

- 本仓库源代码采用 [GNU GPL-3.0](./LICENSE)。
- 文档内容采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)（与站点页脚声明一致）。

## 相关仓库

- 网页端地图 / 服务端：[CVIMap](https://github.com/Tianyi-Communtiy-Team/CVIMap)
- Android 端：[CVIMap-Android](https://github.com/Tianyi-Communtiy-Team/CVIMap-Android)
- HarmonyOS 端：[CVIMap-Harmony](https://github.com/Tianyi-Communtiy-Team/CVIMap-Harmony)
