/* ==========================================================================
   AI Slide Lab — 2026.12 Models Matrix, Skills Catalog, Wizard & Generator Data
   ========================================================================== */
(function () {
  "use strict";

  const MODELS_TABLE = [
    {
      name: "Claude Opus 5.5",
      vendor: "Anthropic (2026.09)",
      visual: 97,
      story: 96,
      pptx: 88,
      skillEco: "最強（Claude Code / Skills / Design）",
      bestUse: "登壇・社外ピッチ・複雑なストーリー構築＋HTML/SVG映えスライド",
      recommendedDeck: "guizang-editorial"
    },
    {
      name: "Claude Sonnet 5.5",
      vendor: "Anthropic (2026.09)",
      visual: 93,
      story: 91,
      pptx: 90,
      skillEco: "最強（高速・Opusの半額）",
      bestUse: "日常の社内提案書・社内禁止ルールSKILL.md運用・スイス風・Slidev量産",
      recommendedDeck: "consulting-skill"
    },
    {
      name: "GPT-6.2 Astra",
      vendor: "OpenAI (2026.11)",
      visual: 88,
      story: 95,
      pptx: 96,
      skillEco: "強力（ChatGPT Work / Slides / Codex）",
      bestUse: "厳密な論理構成・PowerPoint（.pptx）ネイティブ編集・既存テンプレ流し込み",
      recommendedDeck: "gpt-modern"
    },
    {
      name: "Gemini 4 Argon",
      vendor: "Google DeepMind (2026.10)",
      visual: 91,
      story: 90,
      pptx: 84,
      skillEco: "Google連携（Canvas → Google Slides）",
      bestUse: "長文PDF・動画・複数ソースの統合要約、Google Workspaceチーム運用",
      recommendedDeck: "gemini-infographic"
    },
    {
      name: "NotebookLM (Slide Studio)",
      vendor: "Google",
      visual: 92,
      story: 88,
      pptx: 70,
      skillEco: "ソース根拠特化（出典明記）",
      bestUse: "大量の調査資料・論文・議事録から一発で視覚的な図解スライドを起こす",
      recommendedDeck: "gemini-infographic"
    },
    {
      name: "Gemini 4 Hydrogen",
      vendor: "Google DeepMind (2026.11)",
      visual: 86,
      story: 86,
      pptx: 82,
      skillEco: "高速エージェント向け（Antigravity等）",
      bestUse: "Markdown/Slidev/HTMLスライドの爆速プロトタイピング・反復修正",
      recommendedDeck: "slidev-marp"
    },
    {
      name: "Claude Fable 5.2",
      vendor: "Anthropic (2026.10)",
      visual: 98,
      story: 98,
      pptx: 88,
      skillEco: "最上位フラッグシップ（高コスト）",
      bestUse: "大型コンペ・全社戦略発表など1発で妥協ゼロの最高品質を出したい場面",
      recommendedDeck: "frontend-slides"
    },
    {
      name: "Genspark / Manus / Gamma",
      vendor: "スライド専用AIエージェント",
      visual: 91,
      story: 84,
      pptx: 83,
      skillEco: "ブラウザ完結・ノーコード",
      bestUse: "CLIやSkill導入なしでWeb検索〜デザイン済スライドまで自動生成したい場合",
      recommendedDeck: "frontend-slides"
    }
  ];

  const SKILLS_CATALOG = [
    {
      name: "guizang-ppt-skill",
      repo: "op7418/guizang-ppt-skill",
      stars: "★ 30k+",
      license: "AGPL-3.0",
      output: "単一HTML（発表者画面付）",
      deckId: "guizang-editorial",
      desc: "AIに見た目を任せず「雑誌エディトリアル風」と「スイス・グリッド風（影・角丸・グラデ禁止の22配置）」の厳格な型だけで組ませる2026年最大の話題スキル。日本語では書体指定を足すと最強。",
      cmd: "npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill",
      bestFor: "登壇・発表会・社外ピッチ"
    },
    {
      name: "frontend-slides",
      repo: "zarazhangrui/frontend-slides",
      stars: "★ 30k+",
      license: "MIT",
      output: "単一HTML / CSS / SVG",
      deckId: "frontend-slides",
      desc: "コーディングエージェントのフロントエンド craft を全開にしてWebネイティブの美しいプレゼンを構築。既存の .pptx を美しいWebスライドへ変換する機能も備え、MITライセンスで実務導入しやすい。",
      cmd: "npx skills add zarazhangrui/frontend-slides",
      bestFor: "プロダクト発表・キーノート・Web配布"
    },
    {
      name: "社内禁止ルール SKILL.md",
      repo: "自作（.claude/skills/）",
      stars: "実務最強",
      license: "自社ルール",
      output: ".pptx / HTML 形式不問",
      deckId: "consulting-skill",
      desc: "過去に上司や顧客から差し戻された見た目（見出し左の縦線・1語の色変え・巨大数字カード乱立）を「やめる型 → 代わりの型」の対で10〜100行記述。出力形式を変えずにAIっぽさを根絶できる。",
      cmd: "mkdir -p .claude/skills/corporate-slides && $EDITOR SKILL.md",
      bestFor: "経営会議・顧客提案・社内定例"
    },
    {
      name: "Anthropic 公式 pptx / Design",
      repo: "claude.ai 内蔵 / Claude Design",
      stars: "標準基準",
      license: "公式機能",
      output: ".pptx（ネイティブ編集可）",
      deckId: "gpt-modern",
      desc: "PowerPointファイルをネイティブ編集可能で生成するベンチマーク基準。単体では既定のカード型に寄るため、会社のテンプレート（スライドマスター）や Claude Design のデザインシステムと併用するのが王道。",
      cmd: "# claude.ai 設定 → 機能「コード実行とファイル作成」ON",
      bestFor: "PowerPoint共同編集・会社テンプレ運用"
    },
    {
      name: "pptx-from-layouts / academic-pptx",
      repo: "OSS PowerPoint特化スキル群",
      stars: "実務特化",
      license: "MIT",
      output: ".pptx（マスター厳密準拠）",
      deckId: "consulting-skill",
      desc: "渡された既存PowerPointのスライドマスター・プレースホルダー構造を解析して流し込むスキル群。学術発表向けの引用・アクションタイトル強制（academic-pptx-skill）なども人気。",
      cmd: "npx skills add tristan-mcinnis/pptx-from-layouts-skill",
      bestFor: "厳格な会社テンプレ・学会発表"
    },
    {
      name: "Slidev / Marp CLI Skill",
      repo: "slidevjs/slidev · marp-team",
      stars: "★ 35k+",
      license: "MIT",
      output: "Markdown → HTML / PDF / PPTX",
      deckId: "slidev-marp",
      desc: "Markdown 1ファイルから美しいスライドを生成。Git差分レビュー・コードハイライト・Mermaid/SVGアーキテクチャ図が圧倒的に扱いやすく、エンジニア組織の資料作成を自動化できる。",
      cmd: "npm init slidev@latest",
      bestFor: "技術カンファレンス・設計レビュー・Git運用"
    }
  ];

  const WIZARD_OPTIONS = {
    purpose: [
      { id: "keynote", label: "登壇・社外ピッチ（とにかく映えたい）" },
      { id: "board", label: "経営会議・顧客提案（差し戻しゼロ）" },
      { id: "summary", label: "大量PDF・調査資料の図解要約" },
      { id: "tech", label: "技術LT・開発チーム向け発表" }
    ],
    format: [
      { id: "html", label: "HTML / PDF でOK（ブラウザ表示・印刷）" },
      { id: "pptx", label: "PowerPoint (.pptx) での納品・編集が必須" },
      { id: "gslides", label: "Google Slides での共有・編集が必須" }
    ],
    env: [
      { id: "cli", label: "Claude Code / Codex / Antigravity 等のCLIあり" },
      { id: "web", label: "Webチャット（Claude / ChatGPT / Gemini）のみ" }
    ]
  };

  function evaluateWizard({ purpose, format, env }) {
    if (format === "pptx") {
      if (purpose === "board" || env === "cli") {
        return {
          combo: "Claude Sonnet 5.5 × 社内禁止ルール SKILL.md（＋既存 .pptx テンプレ）",
          deckId: "consulting-skill",
          altDeckId: "gpt-modern",
          reason:
            ".pptxでの納品と社内品質の両立には、既存テンプレート＋「やめる型→代わりの型」のカスタムSKILL.mdが最強です。さらに論理構成やネイティブ編集互換を最優先する場合は GPT-6.2 Astra × ChatGPT Slides / ChatGPT for PowerPoint の併用も鉄板です。",
          step: "まずは下の「SKILL.mdジェネレーター」で自社の禁止ルールを作り、.claude/skills/ または claude.ai の Skills に登録して同じメモで出力を比べてみましょう。"
        };
      }
      return {
        combo: "GPT-6.2 Astra × ChatGPT Slides / PowerPoint アドイン",
        deckId: "gpt-modern",
        altDeckId: "consulting-skill",
        reason:
          "Web環境のみで編集しやすいPowerPoint（.pptx）を素早く作るなら、GPT-6.2 Astraの論理構成力とネイティブ図形出力の安定性が光ります。見本の .pptx ファイルを1つ添付してマスター準拠を指示すると一気に質が上がります。",
        step: "ChatGPT Slides または PowerPoint アドインを開き、「まず8枚分の1文タイトル構成だけ出して」と2段階で進めるのがコツです。"
      };
    }

    if (format === "gslides" || purpose === "summary") {
      return {
        combo: "Gemini 4 Argon（Canvas）または NotebookLM × インフォグラフィック指示",
        deckId: "gemini-infographic",
        altDeckId: "consulting-skill",
        reason:
          "大量のPDF・議事録・調査データから出典付きで図解スライドを起こし、Google Slidesへワンクリック書き出しできるGoogleエコシステムが最も効率的です。1スライド1図解の指示を添えると見違えます。",
        step: "Geminiアプリのツールから「Canvas」を選び、ソース資料を添付して生成 → 「Googleスライドにエクスポート」で仕上げます。"
      };
    }

    if (purpose === "tech") {
      return {
        combo: env === "cli"
          ? "Claude Sonnet 5.5 / Gemini 4 Hydrogen × Slidev（Markdown駆動）"
          : "Claude Opus 5.5 × frontend-slides（HTML/SVG）",
        deckId: env === "cli" ? "slidev-marp" : "frontend-slides",
        altDeckId: "guizang-swiss",
        reason:
          "コード・アーキテクチャ図・数値トレースを美しく扱い、Gitで差分レビューできる Slidev / Marp が開発現場では圧倒的に快適です。ビジュアルのインパクトを強めたい登壇ならスイス・グリッド風や frontend-slides も好相性です。",
        step: "npm init slidev@latest でリポジトリを作り、AIに slides.md とインラインSVG構成図を書かせて `slidev export` でPDF化します。"
      };
    }

    if (purpose === "board") {
      return {
        combo: "Claude Sonnet 5.5 × 社内禁止ルール SKILL.md（戦略コンサル流）",
        deckId: "consulting-skill",
        altDeckId: "guizang-swiss",
        reason:
          "経営会議では装飾の派手さより「1文結論のアクションタイトル・2色規律・ウォーターフォールやガント表による論証」が評価されます。禁止ルールSKILL.mdを入れるだけで差し戻しが激減します。",
        step: "下のジェネレーターで禁止ルールSKILL.mdを生成し、Claude Code または claude.ai の Skills にアップロードして実行しましょう。"
      };
    }

    // Default: keynote + html
    return env === "cli"
      ? {
          combo: "Claude Opus 5.5 × guizang-ppt-skill（雑誌風 / スイス風）または frontend-slides",
          deckId: "guizang-editorial",
          altDeckId: "frontend-slides",
          reason:
            "登壇・社外発表で圧倒的な「映え」を狙うなら、余白と明朝体で語る guizang-ppt-skill（雑誌風）、厳格な幾何学美のスイス風、商用MITでキーノート品質の frontend-slides が2026年末の3大巨頭です。",
          step: "ターミナルで `npx skills add zarazhangrui/frontend-slides` または `npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill` を実行し、日本語書体指定を添えて依頼しましょう。"
        }
      : {
          combo: "Claude Opus 5.5（Webチャット）× カスタムデザイン SKILL.md（HTML出力）",
          deckId: "guizang-editorial",
          altDeckId: "guizang-swiss",
          reason:
            "CLIがなくても、claude.ai（Free含む全プラン）のファイル作成＆カスタムスキル機能を使えば、1ファイルのHTMLスライドを高品位に生成できます。雑誌風の余白・配色・禁止ルールをSKILL.mdで指定するのが近道です。",
          step: "下のSKILL.mdジェネレーターで「雑誌エディトリアル」または「スイス・グリッド」を選び、ダウンロードしたSKILL.mdをZIP化してclaude.aiへアップロードしてください。"
        };
  }

  const GENERATOR_RULES = [
    {
      id: "no-left-bar",
      checked: true,
      label: "見出し左の色付き縦線を禁止（余白と細下線で区切る）",
      ruleText: "- 見出し左の色付き縦線（border-leftアクセント棒） → 禁止。十分な余白または1px細下線で区切る"
    },
    {
      id: "no-single-word-color",
      checked: true,
      label: "見出しの1語だけ色を変える強調を禁止",
      ruleText: "- 見出しの1語だけ別色にする強調 → 禁止。見出しテキストは単色で組み、文字サイズと太さで階層を作る"
    },
    {
      id: "no-card-spam",
      checked: true,
      label: "巨大数字の角丸カード乱立を禁止（グラフ・表へ置換）",
      ruleText: "- 比較や推移データを淡い色の角丸カードに並べる型 → 禁止。折れ線・棒・ウォーターフォール図またはヘアライン表に置換する"
    },
    {
      id: "action-title",
      checked: true,
      label: "全スライド最上部に「1文結論のアクションタイトル」必須",
      ruleText: "- 単語だけの見出し（「業績」「課題」等） → 禁止。最上部に「このスライドで言いたい結論1文」を必ず置く"
    },
    {
      id: "strict-palette",
      checked: true,
      label: "色数を「背景＋主色＋強調1色」の厳格3色以内に制限",
      ruleText: "- 3色以上のカラフルな配色・レインボー装飾 → 禁止。背景・文字主色・強調アクセント1色のみに厳格制限する"
    },
    {
      id: "no-purple-grad",
      checked: true,
      label: "青全面グラデ表紙・紫ダーク・過度な影を禁止",
      ruleText: "- 青全面グラデーション表紙・紫アクセントのダーク画面・強いdrop-shadow → 禁止。フラットまたは紙質感で設計する"
    },
    {
      id: "type-scale",
      checked: false,
      label: "文字サイズを5段階の固定スケールに統一（端数px禁止）",
      ruleText: "- 画面ごとにばらつく端数フォントサイズ → 禁止。タイトル/見出し/小見出し/本文/注釈の5段階（例: 42/24/16/13/10.5px）に固定する"
    },
    {
      id: "whitespace-40",
      checked: false,
      label: "余白率35%以上を確保し、1スライド1メッセージ厳守",
      ruleText: "- 1枚に複数論点を詰め込む過密レイアウト → 禁止。全体の35%以上を意図的な余白とし、1スライド1メッセージを守る"
    }
  ];

  const GENERATOR_STYLES = {
    consulting: {
      name: "戦略コンサル・経営会議スタイル",
      bg: "#FFFFFF（白地）",
      ink: "#12284C（濃紺）",
      accent: "#D95F02（バーントオレンジ1色のみ）",
      fonts: "Noto Sans JP + IBM Plex Mono（数値・表ラベル）",
      extra: "- 数値の根拠・出典（Source）を必ず各スライド右下に極小フォントで明記する\n- 箇条書きの羅列を避け、2×2マトリクス・ガント表・ウォーターフォール図を優先する"
    },
    editorial: {
      name: "雑誌エディトリアル・登壇映えスタイル",
      bg: "#F5F2EB（温かみのある紙色）",
      ink: "#1A1917（深い墨色）",
      accent: "#C43A27（バーミリオン朱赤1色のみ）",
      fonts: "Shippori Mincho（大見出し・主役数値）+ Noto Sans JP（本文）+ IBM Plex Mono（注記）",
      extra: "- 余白率40%以上を確保し、カード枠や背景塗りの代わりに1pxの極細ヘアライン罫線で構造化する\n- 非対称2カラムや大判の主役数値を用い、雑誌の特集ページのような緊張感を作る"
    },
    swiss: {
      name: "スイス・グリッド（国際タイポグラフィ様式）",
      bg: "#F4F4F0（オフホワイト / 表紙のみ #111111 黒）",
      ink: "#111111（シャープブラック）",
      accent: "#E1261C（シグナルレッド1色のみ）",
      fonts: "Plus Jakarta Sans + Noto Sans JP（極太見出し・詰めトラッキング）+ IBM Plex Mono",
      extra: "- border-radius: 0px、box-shadow: none、グラデーション完全禁止\n- 1pxの可視モジュラーグリッド線で画面を分割し、データの比率をセル幅そのものに反映させる"
    },
    keynote: {
      name: "Webキーノート・プロダクト発表スタイル",
      bg: "#0F1419（カーボンスレート・紫み禁止）",
      ink: "#F4F6F8（クリスプホワイト）",
      accent: "#14B8A6（エメラルドティール）＋補助 #F59E0B（アンバー）",
      fonts: "Plus Jakarta Sans + Noto Sans JP + IBM Plex Mono",
      extra: "- 各スライドに1つの精密なSVGデータ可視化（ベジェ曲線・ドーナツリング・ブリッジ図等）を配置する\n- 暗い環境でも視認性を保つため、補助テキストのコントラスト比を4.5:1以上に保つ"
    }
  };

  window.AISlideData = window.AISlideData || {};
  window.AISlideData.MODELS_TABLE = MODELS_TABLE;
  window.AISlideData.SKILLS_CATALOG = SKILLS_CATALOG;
  window.AISlideData.WIZARD_OPTIONS = WIZARD_OPTIONS;
  window.AISlideData.evaluateWizard = evaluateWizard;
  window.AISlideData.GENERATOR_RULES = GENERATOR_RULES;
  window.AISlideData.GENERATOR_STYLES = GENERATOR_STYLES;
})();
