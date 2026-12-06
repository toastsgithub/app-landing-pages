<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## GitHub Releases for multiple apps

This repository serves multiple apps. Each app keeps a fixed slug and has its own version sequence.

- Tag stable releases as `<app-slug>-vX.Y.Z`, for example `snowtrace-v1.0.27`. Append `-beta.N` for beta releases and mark them as **Pre-release** on GitHub.
- Title releases `<App display name> vX.Y.Z`, for example `雪泥笔记 v1.0.27`. Keep the `-beta.N` suffix in beta titles.
- Name assets `<full-tag>-<platform>-<architecture>.<extension>` in lowercase, for example `snowtrace-v1.0.27-android-arm64-v8a.apk`. Use the actual ABI for architecture-specific builds and `universal` for universal packages. Distribute only officially signed release APKs for Android.

Write release notes in Chinese Markdown by default. Use these sections in order: `下载`, `新增`, `改进`, `修复`. Omit empty sections and put `升级须知` first when needed. Explain which devices each download suits and describe changes in terms users can understand.

On each app's landing page, link directly to assets for that app's specific published version. GitHub's **Latest** release is repository-wide. The distribution repository's tag identifies the release. Record the actual source commit used to build the assets in the release notes. When this repository is private, assets linked from the public site must come from a distribution repository that allows public downloads.
