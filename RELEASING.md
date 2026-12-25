# Releasing

The npm package is built from `task-brief/`; the repository is a monorepo.

```bash
# 1. build and test
node build/build-client.mjs
cd task-brief
npm test

# 2. publish the package (needs npm authentication)
npm publish

# 3. tag and push
cd ..
git tag v0.5.0
git push origin main --tags
```

Quick checks:

```bash
cd task-brief
npm pack --dry-run
npm publish --dry-run
```

## Awesome DSH Plugin catalog

The catalog entry points at the monorepo subdirectory. Submit it as
`data/plugins/fuzhongxiang__dsh-listener--task-brief.yml`:

```yaml
url: https://github.com/fuzhongxiang/dsh-listener/tree/main/task-brief
name: fuzhongxiang/dsh-listener#task-brief
category: workflow
icon: https://raw.githubusercontent.com/fuzhongxiang/dsh-listener/main/assets/icon-180.png
description:
  en: A voice-first requirement interview board that tracks a live brief, generates a Markdown requirements document, and sends it to a new DSH session.
  zh: 面向 DSH 的需求访谈板：实时整理需求、生成 Markdown 需求文档，并可发进新的 DSH 会话执行。
```

The repo must be public for at least 24 hours before the PR can pass CI.
