# AI Slide Lab — 映えるAIスライド比較ラボ

映える資料をAIに作らせるには「どのモデル」と「どのSkills」を使えばよいのかを、**同じお題で作った全8デッキ・40枚の実際のスライド資料**を並べて見比べながら理解できるWebサイトです。

- **公開URL (GitHub Pages):** https://pg-darksan.github.io/ai-slide-lab/
- **関連ツール (PR):** [HisatorNotebook](https://hisator-notebook.com/)

## 主な機能

1. **Side-by-Side リアルタイム比較スタジオ**
   - 統一お題（SaaS「Synapse Flow」Q4レビュー＆2027年戦略・5枚構成）で作成した全8デッキ・40枚のライブHTML/SVGスライドを左右2画面で同期めくり比較。
   - **X-Ray デザイン診断モード**で、AIっぽいNGポイント（見出し左の縦線・カード乱立等）とプロ品質のSkill効きポイントをスライド上で可視化。
   - キーボード操作・発表者ノート付きの**全画面プレゼンモード**搭載。
2. **収録スライド8スタイル**
   - `01` 素のプロンプト（Skillなし / Before基準）
   - `02` Claude Opus 5.5 × `guizang-ppt-skill`（雑誌エディトリアル風）
   - `03` Claude Sonnet 5.5 × `guizang-ppt-skill`（スイス・グリッド風）
   - `04` Claude Opus 5.5 × `frontend-slides`（Webネイティブ・キーノートHTML）
   - `05` Claude Sonnet 5.5 × 社内禁止ルール `SKILL.md`（戦略コンサル流）
   - `06` GPT-6.2 Astra × ChatGPT Slides / 公式 `pptx` Skill（PowerPointネイティブ編集重視）
   - `07` Gemini 4 Argon / NotebookLM × インフォグラフィック図解
   - `08` Claude Sonnet 5.5 × Slidev / Marp（エンジニア・Markdown駆動）
3. **2026年12月最新 AIモデル比較表 ＆ 定番Skillsカタログ**
4. **最適な「モデル × Skill」3問診断ウィザード**
5. **脱AIっぽさ `SKILL.md` 即席ジェネレーター**（ワンクリックコピー＆ファイル保存対応）
6. **ライブ来客数カウンター**（Abacus API による累計・本日JST集計＋個人訪問回数＋オフラインフォールバック）
7. **HisatorNotebook PR バナー配置**（ヘッダー・中段フィーチャー・フッター直前）

## ローカル確認方法

```bash
python3 -m http.server 8080
# http://localhost:8080 をブラウザで開く
```
