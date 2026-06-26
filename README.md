# 专项管理系统 Demo

医疗装备类专项管理系统静态 Demo，包含 Excel 风格项目总表、项目详情页、可视化看板、树状图架构、详情文本框，以及“手动编辑 / 从 Excel 导入”的 MVP 占位入口。

## 本地验证

```powershell
node --test demo/tests/app.test.mjs
```

本地预览：

```powershell
cd demo
python -m http.server 5174 --bind 127.0.0.1
```

访问：

```text
http://127.0.0.1:5174/
```

## Vercel 部署设置

在 Vercel 从 GitHub 导入仓库时使用以下设置：

- Framework Preset: `Other`
- Root Directory: `demo`
- Build Command: `npm run build`
- Output Directory: `.`
- Install Command: 留空

部署后入口为 Vercel 分配的域名。当前 Demo 使用 hash 路由，例如 `/#/project/surgery-robot`，不需要额外 rewrite 配置。
