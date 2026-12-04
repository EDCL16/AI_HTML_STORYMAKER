# AI_HTML_STORYMAKER

用 Claude Code 查資料、做成 HTML 簡報，並發布到 GitHub Pages。

## Skills

- `research-sources`：上網查資料 → `output/<主題>/research.md`（標題、來源、連結、摘要、立場）
- `html-storyslides`：做成 HTML 簡報 → `output/<主題>/slides.html`（以 [reveal.js](https://github.com/hakimel/reveal.js) 播放：`S` 講者視窗、`Esc` 總覽、`fragment` 逐項出現）
- `frontend-design`、`theme-factory`：前端設計指引與配色主題，取自 [anthropics/skills](https://github.com/anthropics/skills)（Apache 2.0，保持原樣）

```
幫我查一下「遠距工作是否提升生產力」，我認為有提升
用這份資料做簡報
```

## 發布

push 到 `main` 後，GitHub Actions 會執行 `npm run build`，然後把 `output/` 發布到 GitHub Pages：

- 產生首頁 `output/index.html`：左側依分類（簡報的 `<meta name="category">`）列出並可搜尋，右側直接預覽
- 把每個 `research.md` 轉成閱讀版 `research.html`（可切換白天 / 夜晚模式，引用編號可點擊跳到來源）

網址：https://edcl16.github.io/AI_HTML_STORYMAKER/

本機預覽：`npm install` → `npm run build` → 打開 `output/index.html`。

## reveal.js

reveal.js 複製一份放在 `output/vendor/reveal/`，簡報用相對路徑載入，離線打開或在 GitHub Pages 上都不依賴 CDN。升級時：`npm install -D reveal.js@<版本>` → `npm run vendor:reveal` → commit。

- `npm run check`：檢查每份簡報有沒有內容超出 1600×900 畫布，並把每頁截圖存到 `output/<主題>/shots/`（`--slides 2,5-7` 只重拍指定頁，`--dark` 改拍夜晚模式）
- `npm run export`：匯出 PDF 與 PPTX（新舊範本都支援）

`ai-agent-ifc`、`ficks-law-algorithm`、`reciprocal-latent-fields`、`reciprocal-latent-fields-simple` 仍使用改版前的自製範本，照常可以播放與匯出。

## 格式化

使用 [Prettier](https://prettier.io/) 格式化 HTML / CSS / JS / Markdown / YAML，設定見 `.prettierrc.json`、`.editorconfig`。

- `npm run format`：格式化整個專案
- `npm run format:check`：只檢查不修改

## 授權

[MIT](LICENSE)。`.claude/skills/` 中取自其他專案的 skill 保留各自的授權（見各資料夾的 LICENSE）；`output/vendor/reveal/` 為 reveal.js（MIT）。
