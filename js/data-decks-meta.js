/* ==========================================================================
   AI Slide Lab — 8 Decks Metadata, Scores, Prompts, SKILL.md & X-Ray Annotations
   ========================================================================== */
(function () {
  "use strict";

  const SLIDE_TOPICS = [
    { index: 0, code: "S1", label: "表紙・結論", full: "Slide 1: 表紙 ＆ エグゼクティブ結論" },
    { index: 1, code: "S2", label: "KPI・業績推移", full: "Slide 2: Q4業績ハイライト ＆ ARR推移" },
    { index: 2, code: "S3", label: "課題・原因分析", full: "Slide 3: 定着42日の課題とボトルネック" },
    { index: 3, code: "S4", label: "2027戦略・計画", full: "Slide 4: 2027年 3大戦略 ＆ ロードマップ" },
    { index: 4, code: "S5", label: "ROI・承認依頼", full: "Slide 5: 投資対効果（ROI）＆ 本日の決議事項" }
  ];

  const COMPARE_PRESETS = [
    {
      id: "before-after",
      label: "Skillなし vs 雑誌風（劇的ビフォーアフター）",
      left: "baseline",
      right: "guizang-editorial",
      slide: 1
    },
    {
      id: "top-aesthetic",
      label: "雑誌風 vs スイス・グリッド（映え2大巨頭）",
      left: "guizang-editorial",
      right: "guizang-swiss",
      slide: 0
    },
    {
      id: "no-reject",
      label: "Skillなし vs 社内禁止ルール（差し戻しゼロ化）",
      left: "baseline",
      right: "consulting-skill",
      slide: 2
    },
    {
      id: "web-vs-dev",
      label: "frontend-slides vs Slidev（Web・技術登壇）",
      left: "frontend-slides",
      right: "slidev-marp",
      slide: 3
    },
    {
      id: "three-models",
      label: "GPT-6.2 Astra vs Gemini 4 / NotebookLM",
      left: "gpt-modern",
      right: "gemini-infographic",
      slide: 4
    }
  ];

  const DECKS_META = [
    {
      id: "baseline",
      number: "01",
      name: "素のプロンプト（Skillなし / 標準指示）",
      shortName: "01. 素のプロンプト（Skillなし）",
      model: "Claude Sonnet 5.5 / GPT-6.2 Sol",
      skill: "なし（標準出力）",
      format: "HTML / .pptx",
      categories: ["baseline"],
      badgeText: "比較基準（Before）",
      isBaseline: true,
      overallScore: 2.6,
      scores: {
        design: 42,
        typography: 48,
        editable: 78,
        consistency: 52
      },
      summary:
        "「おしゃれに作って」と素のチャットで頼んだ場合の典型出力。青い全面グラデ表紙・見出し左の太い青縦線・淡い水色角丸カードに巨大数字・2×2均等カード乱立など、ひと目で「AI生成」と分かる癖が出やすい。",
      verdict:
        "情報自体は素早くまとまるが、全ページが同じカード型に陥りやすく、社外発表や経営会議では「AIに作らせただけ」と差し戻されやすい基準ライン。",
      bestFor: "構成のたたき台を30秒で確認したいとき、Skill導入前後の比較ベンチマーク",
      cautions: [
        "見出し左の色付き縦線・1語だけ青強調・色付き丸アイコンが自動発生しやすい",
        "推移グラフにすべき数値が「巨大数字カード4連」になり傾向が伝わらない",
        "同じお題で2回頼むと配色やフォントサイズが毎回ぶれる"
      ],
      installCmd: "# Skillなし（通常のチャット画面でそのまま依頼）",
      prompt:
        "以下のメモから、経営会議向けの5枚スライドをわかりやすくおしゃれに作ってください。\n・製品：Synapse Flow（AIナレッジSaaS）\n・Q4 ARR 14.8億円（+164%）、導入1,240社、NRR 128%、チャーン1.1%\n・課題：定着まで平均42日（ツール分断48%・AI品質属人化31%・承認待ち21%）\n・2027年3大戦略と投資1.8億→増分ARR 9.2億のROI試算",
      skillSnippet:
        "# SKILL.md 未設定\n※ モデルの既定の「迷ったときの型（青表紙・角丸カード・丸アイコン・縦線見出し）」が\nそのまま出力されるため、デザインの一貫性や脱AIっぽさを制御できません。",
      notes: [
        "【Slide 1】表紙は典型的な青グラデーション全面塗り＋中央揃え。情報階層が弱く、結論が埋もれています。",
        "【Slide 2】Q1〜Q4の成長推移があるにもかかわらず、AIが好む「淡い青カード4枚＋巨大数字」だけで済ませてしまっています。",
        "【Slide 3】課題比率（48% / 31% / 21%）の大小関係が視覚化されず、均等カード3枚が並んでいます。",
        "【Slide 4】ロードマップの時系列（Q1〜Q4）が表現されず、またしても同じ青いカード配置の繰り返しです。",
        "【Slide 5】ROI 5.1倍という最重要メッセージと決議事項が、同格のカード群に埋もれてしまっています。"
      ],
      xrays: [
        [
          { x: 50, y: 20, type: "bad", label: "AI臭 NG", text: "青グラデ全面塗り＋白文字のありきたりな既定表紙" },
          { x: 50, y: 76, type: "bad", label: "階層不足", text: "エグゼクティブ結論がサブテキストに埋没" }
        ],
        [
          { x: 26, y: 12, type: "bad", label: "定番NG", text: "見出し左の太い青縦線＋1語だけ青色強調" },
          { x: 54, y: 48, type: "bad", label: "カード逃げ", text: "時系列データがあるのにグラフ化せず巨大数字カード4連" }
        ],
        [
          { x: 25, y: 12, type: "bad", label: "反復構造", text: "前スライドとまったく同じ見出し装飾・角丸カード型" },
          { x: 50, y: 46, type: "bad", label: "重み無視", text: "48%と21%が同じ面積のカードで優先度が伝わらない" }
        ],
        [
          { x: 50, y: 45, type: "bad", label: "時系列欠落", text: "Q1〜Q4のロードマップなのに時間軸がなく均等3カード" },
          { x: 75, y: 82, type: "bad", label: "装飾過多", text: "丸アイコンと影付き枠が視線を散らす" }
        ],
        [
          { x: 30, y: 45, type: "bad", label: "比較不能", text: "投資1.8億と増分9.2億の規模差が視覚的に伝わらない" },
          { x: 72, y: 74, type: "bad", label: "同格化", text: "決議してほしい3項目がまとめ箱に埋もれている" }
        ]
      ]
    },
    {
      id: "guizang-editorial",
      number: "02",
      name: "Claude Opus 5.5 × guizang-ppt-skill（雑誌エディトリアル風）",
      shortName: "02. guizang-ppt-skill（雑誌風）",
      model: "Claude Opus 5.5",
      skill: "op7418/guizang-ppt-skill",
      format: "単一HTML（発表者画面付）",
      categories: ["aesthetic", "web"],
      badgeText: "映え度 No.1",
      isBaseline: false,
      overallScore: 4.8,
      scores: {
        design: 98,
        typography: 96,
        editable: 68,
        consistency: 92
      },
      summary:
        "GitHub 3万+スターを誇る超人気スキル「guizang-ppt-skill」の雑誌（Editorial）モード。明朝体の緊張感・温かな紙面・40%以上の余白・バーミリオン朱赤の1色差し色で、登壇・社外発表で圧倒的な「映え」を実現。",
      verdict:
        "「これAIが作ったの!?」と最も驚かれる最高峰のビジュアル。カード枠や影を排し、余白・極細罫線・明朝体で語る雑誌クオリティ。",
      bestFor: "カンファレンス登壇、採用ピッチ、投資家向けストーリー資料、ブランド提案",
      cautions: [
        "ライセンスは AGPL-3.0（SaaS組み込み等は条件確認が必要）",
        "既定は中国語書体前提のため、日本語資料では Shippori Mincho / Noto Serif JP 指定を追記する",
        "表が多い細かな社内業務マニュアルには不向き"
      ],
      installCmd: "npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill",
      prompt:
        "guizang-ppt-skill の雑誌（Editorial）スタイルで5枚のHTMLスライドを作成してください。\n書体は日本語の Shippori Mincho + Noto Sans JP を使用し、背景は紙色 #F5F2EB、アクセントは朱赤 #C43A27 の1色に絞ってください。角丸カードやドロップシャドウは禁止します。",
      skillSnippet:
        "---\nname: guizang-ppt-skill\ndescription: Polished editorial & Swiss grid HTML slide decks\n---\n- Mode: Editorial Magazine (40%+ whitespace, hairline 1px rules)\n- Typography: Serif display headline + crisp sans body + mono metadata\n- Forbidden: rounded KPI cards, drop-shadows, gradient covers, icon clutter\n- Accent: single vermilion (#C43A27) reserved strictly for focal data",
      notes: [
        "【Slide 1】雑誌の特集扉のような非対称2カラム。右端に核心数値「14.8億」を配し、一目で成長ストーリーを印象づけます。",
        "【Slide 2】余計なグリッド線を消した洗練エリアチャート。終点のみ朱赤でハイライトし、視線を自然にARR 14.8億へ誘導します。",
        "【Slide 3】左に「42日」の大胆なタイポグラフィ、右に極細罫線と比例バーで3要因の重み（48%/31%/21%）を直感提示します。",
        "【Slide 4】カード枠を完全に排し、1本の水平タイムラインと余白だけでQ1〜Q4の3戦略を美しく構造化しています。",
        "【Slide 5】投資1.8億と増分ARR 9.2億の比率を幅の異なる水平バーで対比。決議3項目も端正な番号リストで締めます。"
      ],
      xrays: [
        [
          { x: 30, y: 42, type: "good", label: "明朝組版", text: "Shippori Mincho×紙色#F5F2EBで雑誌の扉のような品格" },
          { x: 78, y: 46, type: "good", label: "非対称構成", text: "右カラムに象徴指標14.8億を独立配置し視線を掴む" }
        ],
        [
          { x: 24, y: 42, type: "good", label: "主役の一点集中", text: "最重要KPIを62px明朝で主役化、他3指標は細罫線下に整理" },
          { x: 74, y: 50, type: "good", label: "ノイズレスSVG", text: "補助線を削ぎ落とし終点のみ朱赤1色で強調した成長曲線" }
        ],
        [
          { x: 24, y: 46, type: "good", label: "余白の呼吸", text: "「42日」の周りに十分な余白を取り課題の深刻さを演出" },
          { x: 70, y: 48, type: "good", label: "枠なし構造化", text: "角丸カードを使わず1px罫線と実比率バーで重みを表現" }
        ],
        [
          { x: 50, y: 34, type: "good", label: "脱カード宣言", text: "3本柱を均等カードにせず時間軸タイムラインへ昇華" },
          { x: 78, y: 74, type: "good", label: "1色規律", text: "朱赤はフェーズ番号と到達目標のみに厳格限定" }
        ],
        [
          { x: 30, y: 46, type: "good", label: "面積対比", text: "1.8億 vs 9.2億（5.1倍）のスケール差を視覚バーで直感化" },
          { x: 74, y: 58, type: "good", label: "端正な締め", text: "承認事項3点を細罫線リストで整理し意思決定を促進" }
        ]
      ]
    },
    {
      id: "guizang-swiss",
      number: "03",
      name: "Claude Sonnet 5.5 × guizang-ppt-skill（スイス・グリッド風）",
      shortName: "03. スイス・グリッド風（Swiss）",
      model: "Claude Sonnet 5.5",
      skill: "guizang-ppt-skill (Swiss Mode)",
      format: "単一HTML（厳格グリッド）",
      categories: ["aesthetic", "web"],
      badgeText: "構造美・デザイン感度",
      isBaseline: false,
      overallScore: 4.7,
      scores: {
        design: 96,
        typography: 95,
        editable: 66,
        consistency: 97
      },
      summary:
        "影・グラデーション・角丸カードをすべて禁止し、厳格なモジュラーグリッド線と黒・白・シグナルレッド（#E1261C）だけで組む国際タイポグラフィ様式（スイス・スタイル）。Sonnet 5.5の高速生成でも破綻しにくい。",
      verdict:
        "幾何学的なグリッド規則が明確なためAIが迷いにくく、Sonnet 5.5でも毎回ブレのないハイデザインな資料が安定出力される。",
      bestFor: "スタートアップピッチ、デザイン・建築系プレゼン、新サービス発表会、テック経営報告",
      cautions: [
        "硬質でシャープな印象のため、柔らかい親しみやすさが必要な一般消費者向け資料とは相性を選ぶ",
        "文字量が多すぎるとグリッドセルが窮屈になるため、1セル1メッセージの圧縮が必要"
      ],
      installCmd: "npx skills add https://github.com/op7418/guizang-ppt-skill --skill guizang-ppt-skill",
      prompt:
        "guizang-ppt-skill のスイス・グリッド（Swiss International）スタイルで5枚のスライドを出力してください。\n角丸0px・影なし・グラデーション禁止。表紙は黒背景、中面は#F4F4F0に1px黒グリッド線、強調はシグナルレッド #E1261C のみを使用してください。",
      skillSnippet:
        "# Swiss Grid Layout System (22 Modular Templates)\n- border-radius: 0px (STRICT)\n- box-shadow: none / gradients: FORBIDDEN\n- Palette: #111111 (Ink), #F4F4F0 (Paper), #E1261C (Signal Red)\n- Grid: Visible 1px structural dividers defining visual hierarchy\n- Numbers: Oversized geometric sans with tight tracking (-0.04em)",
      notes: [
        "【Slide 1】漆黒の表紙に大胆なタイポグラフィと赤のインデックスブロック。強烈なブランド記憶を残します。",
        "【Slide 2】2×2の1px格子内に、特大ARR・幾何学棒グラフ・補助KPI群を寸分の狂いなく収めています。",
        "【Slide 3】48%/31%/21%を幅の異なる3カラム格子で直接分割し、文字を読む前に比率が頭に飛び込みます。",
        "【Slide 4】3本柱を等幅3列の建築図面のような縦グリッドで整理。最下段にQ1-Q4の進行バーを水平配置。",
        "【Slide 5】左セルに巨大な「5.1×」ROI指標、右セルに投資内訳と承認チェックリストをシャープに配置。"
      ],
      xrays: [
        [
          { x: 32, y: 40, type: "good", label: "強いタイポ", text: "48px極太見出し×詰めトラッキング(-0.03em)の緊張感" },
          { x: 78, y: 24, type: "good", label: "角丸・影ゼロ", text: "装飾を削ぎ落とし赤ブロック1点だけで強い視線誘導" }
        ],
        [
          { x: 26, y: 46, type: "good", label: "モジュラー格子", text: "1pxの明確な区切り線だけで情報を整理し迷いを排除" },
          { x: 72, y: 48, type: "good", label: "幾何学グラフ", text: "Q4バーのみシグナルレッドで成長到達点を瞬時に提示" }
        ],
        [
          { x: 30, y: 54, type: "good", label: "比例グリッド", text: "セル幅そのものを48:31:21に比例させ視覚理解を最大化" },
          { x: 82, y: 22, type: "good", label: "一貫記号", text: "モノスペース番号と固定ヘッダー帯で全頁の規律を統一" }
        ],
        [
          { x: 50, y: 46, type: "good", label: "垂直構造美", text: "3戦略を建築的な3列格子で比較、KPI変化を太字で対比" },
          { x: 50, y: 84, type: "good", label: "時間軸バー", text: "下段にQ1〜Q4の実行レンジを正確にマッピング" }
        ],
        [
          { x: 25, y: 48, type: "good", label: "特大フォーカス", text: "5.1×のROIを主役セルに据え投資判断の根拠を一撃提示" },
          { x: 73, y: 66, type: "good", label: "決議明確化", text: "承認項目にチェック枠と番号を付与し会議を前進させる" }
        ]
      ]
    },
    {
      id: "frontend-slides",
      number: "04",
      name: "Claude Opus 5.5 × frontend-slides（WebネイティブHTML）",
      shortName: "04. frontend-slides（キーノートHTML）",
      model: "Claude Opus 5.5",
      skill: "zarazhangrui/frontend-slides",
      format: "単一HTML/SVG（MIT）",
      categories: ["aesthetic", "web", "dev"],
      badgeText: "MIT・キーノート品質",
      isBaseline: false,
      overallScore: 4.8,
      scores: {
        design: 96,
        typography: 92,
        editable: 72,
        consistency: 91
      },
      summary:
        "GitHub 3万+スター・商用利用しやすいMITライセンスの「frontend-slides」。コーディングエージェントのフロントエンド設計力を解き放ち、Apple/Stripeキーノート級のダークスレート＋精密SVGチャート・リング図解を生成。",
      verdict:
        "既存の.pptxを美しいWebスライドへ変換する機能も備え、SVGチャートやインタラクティブ演出を含めた「現代的なプロダクト発表」に最強。",
      bestFor: "プロダクト発表会、Web埋め込み資料、投資家ピッチ、オンラインウェビナー",
      cautions: [
        "暗い会場やオンライン画面共有には最高だが、白黒印刷・紙配布にはライト版テーマ指定が必要",
        "PowerPoint（.pptx）へ戻す場合はPDF印刷経由になるため、社内共同編集用途は別Skill推奨"
      ],
      installCmd: "npx skills add zarazhangrui/frontend-slides",
      prompt:
        "/frontend-slides を使って、Synapse Flow Q4レビュー＆2027年戦略の5枚Webスライドを作成してください。\nダークスレート背景（#0F1419・紫系禁止）、アクセントはエメラルドティール（#14B8A6）とアンバー（#F59E0B）。各スライドに精密なSVGデータ可視化を組み込んでください。",
      skillSnippet:
        "---\nname: frontend-slides\nlicense: MIT\ndescription: Create web-native HTML slide decks using frontend craft\n---\n- Output: Single self-contained HTML with embedded CSS/SVG/JS\n- Visual craft: Bespoke SVG charts (sparklines, donut rings, waterfalls)\n- Dark keynote palette: Carbon #0F1419 + Crisp #F4F6F8 + Teal #14B8A6\n- Supports converting existing .pptx to polished browser slides",
      notes: [
        "【Slide 1】深いカーボンスレートに繊細なティールの環境光。プロダクト発表会さながらの洗練された第一印象。",
        "【Slide 2】滑らかなベジェ曲線SVGエリアチャート＋ホバー風のツールチップ表現で+164%成長を鮮やかに描写。",
        "【Slide 3】中央にSVGドーナツリングチャート（48% / 31% / 21%）を配置し、周囲に原因カードを整然と接続。",
        "【Slide 4】3戦略をステップ番号＋進行プログレスバー付きパネルで接続し、定着42日→14日の改善幅を強調。",
        "【Slide 5】投資1.8億からARR 24.0億へ積み上がるダークキーノート調のSVGブリッジ図と決議アクション。"
      ],
      xrays: [
        [
          { x: 35, y: 42, type: "good", label: "脱パープル暗色", text: "ありきたりな紫ダークを避けカーボン×ティールで高級感演出" },
          { x: 76, y: 66, type: "good", label: "キーノート要約", text: "表紙下部に主要3KPIを静かに並べ期待値を高める" }
        ],
        [
          { x: 36, y: 54, type: "good", label: "精密SVG曲線", text: "グラデーション塗りの滑らかなベジェ曲線とデータ点ハイライト" },
          { x: 78, y: 48, type: "good", label: "コントラスト階層", text: "暗いパネル上で白数値とティール増減がくっきり判読できる" }
        ],
        [
          { x: 26, y: 54, type: "good", label: "SVGリング図解", text: "3要因の比率をドーナツリングで可視化し中央に42日を配置" },
          { x: 72, y: 52, type: "good", label: "色連動凡例", text: "リングの色と右側の原因見出しが1対1対応し迷わない" }
        ],
        [
          { x: 50, y: 48, type: "good", label: "接続フロー表現", text: "Q1→Q4の戦略連携を矢印と達成ターゲットバッジで立体化" },
          { x: 76, y: 80, type: "good", label: "成果数値明示", text: "施策名だけでなく「42日→14日」の変化幅をティール強調" }
        ],
        [
          { x: 34, y: 52, type: "good", label: "SVGブリッジ図", text: "投資1.8億に対して増分9.2億がどう生まれるかを直感描画" },
          { x: 76, y: 56, type: "good", label: "明確なCTA", text: "承認依頼3項目に実行時期タグを添えて即決を促す" }
        ]
      ]
    },
    {
      id: "consulting-skill",
      number: "05",
      name: "Claude Sonnet 5.5 × 社内禁止ルールSKILL.md（戦略コンサル流）",
      shortName: "05. 社内禁止ルールSKILL.md（コンサル流）",
      model: "Claude Sonnet 5.5",
      skill: "カスタム SKILL.md（やめる型→代わりの型）",
      format: ".pptx / HTML（社内標準）",
      categories: ["business", "pptx"],
      badgeText: "実務・差し戻しゼロ",
      isBaseline: false,
      overallScore: 4.9,
      scores: {
        design: 90,
        typography: 94,
        editable: 92,
        consistency: 98
      },
      summary:
        "「見出し左の縦線禁止・カード乱立禁止・1文結論のアクションタイトル必須・配色は紺＋橙1色のみ」など、現場で差し戻されたNG型を『やめる型 → 代わりの型』でSKILL.md化した実務最強アプローチ。",
      verdict:
        "派手さより「経営層が3秒で意思決定できる説得力」を極めた型。ウォーターフォール図・2×2マトリクス・ガント表まで完璧に実務対応。",
      bestFor: "経営会議、役員稟議、大企業向け提案書、定例事業レビュー（そのまま提出OK）",
      cautions: [
        "自社のブランドカラー・差し戻し履歴に合わせてSKILL.mdを10〜50行ほど育てる初期作業が必要",
        "情報密度が高いため、登壇用（遠くの客席から見る資料）には文字を半分に減らす調整が必要"
      ],
      installCmd: "# 作業フォルダの .claude/skills/corporate-slide-rules/SKILL.md に配置（または claude.ai にZIPアップロード）",
      prompt:
        "corporate-slide-rules スキルに従って、Synapse Flow Q4事業レビュー＆2027年戦略提案の5枚スライドを作成してください。\n各ページ最上部に1文結論（アクションタイトル）を置き、数値は必ずグラフまたはヘアライン表で表現してください。",
      skillSnippet:
        "---\nname: corporate-slide-rules\ndescription: スライド・提案書作成時は必ず読む社内デザイン規律\n---\n## やめる型 → 代わりの型\n- 見出し左の色付き縦線 → 付けない。紺の1.5px下線と余白で区切る\n- 見出しの1語だけ色変え → 見出しは濃紺1色に統一する\n- 数字を色付き角丸カードに並べる → 棒グラフ・ウォーターフォール・表に置換\n- 色を3色以上使う → 主色 #12284C + 強調 #D95F02 の1色のみ\n- 全スライド最上部に「1文で結論を言い切るアクションタイトル」を必須配置",
      notes: [
        "【Slide 1】左紺帯＋白地の端正なコンサル表紙。会議の目的・対象・エグゼクティブ結論を冒頭で明示。",
        "【Slide 2】「ARR 14.8億円を達成」と最上段で結論を言い切り、左にCAGR矢印付き棒グラフ、右に主要KPI表を配置。",
        "【Slide 3】2×2の影響度×発生頻度マトリクス＋100%積み上げ要因バーで、なぜツール分断から手を打つべきか論証。",
        "【Slide 4】Q1〜Q4のガントチャート付きヘアライン実行表。担当部署・目標KPIまで1枚で網羅しています。",
        "【Slide 5】戦略コンサルの代名詞「SVGウォーターフォールチャート」で14.8億→24.0億の積み上げ根拠を可視化。"
      ],
      xrays: [
        [
          { x: 22, y: 50, type: "good", label: "権威ある2分割", text: "濃紺サイド帯＋白地の構成で経営資料の信頼感を確立" },
          { x: 64, y: 66, type: "good", label: "冒頭サマリー", text: "表紙右下にエグゼクティブ結論を置き会議の論点を即共有" }
        ],
        [
          { x: 46, y: 12, type: "good", label: "アクションタイトル", text: "見出しの1文だけで結論（+164%・高効率成長）を言い切る" },
          { x: 30, y: 58, type: "good", label: "成長矢印グラフ", text: "角丸カードではなく棒グラフ＋+164%成長矢印で推移を論証" }
        ],
        [
          { x: 28, y: 58, type: "good", label: "2×2マトリクス", text: "影響度×発生頻度の戦略フレームワークで優先順位を証明" },
          { x: 74, y: 46, type: "good", label: "100%積み上げ", text: "要因48%/31%/21%を横積み上げバーで直感比較" }
        ],
        [
          { x: 50, y: 54, type: "good", label: "ガント実行表", text: "カード乱立を禁止し担当・時期・KPIをヘアライン表に集約" },
          { x: 84, y: 12, type: "good", label: "2色厳守", text: "濃紺とバーントオレンジ1色のみで視線の迷いを完全排除" }
        ],
        [
          { x: 34, y: 56, type: "good", label: "ウォーターフォール", text: "現行14.8億→3施策増分→目標24.0億の積算を精密描画" },
          { x: 78, y: 56, type: "good", label: "意思決定表", text: "投資配分と本日承認事項3点を明確に構造化" }
        ]
      ]
    },
    {
      id: "gpt-modern",
      number: "06",
      name: "GPT-6.2 Astra × ChatGPT Slides / 公式pptx Skill",
      shortName: "06. GPT-6.2 Astra × pptx Skill",
      model: "GPT-6.2 Astra",
      skill: "ChatGPT Slides / Anthropic公式pptx基準",
      format: ".pptx（ネイティブ編集可）",
      categories: ["business", "pptx"],
      badgeText: "PPTX編集性・論理構成",
      isBaseline: false,
      overallScore: 4.5,
      scores: {
        design: 84,
        typography: 86,
        editable: 98,
        consistency: 89
      },
      summary:
        "2026年11月登場の業務特化モデル「GPT-6.2 Astra」× ネイティブ図形ベースの .pptx 出力。論理展開と章立ての抜け漏れが少なく、出力後にPowerPointやGoogleスライドでチーム全員が手直ししやすい王道バランス。",
      verdict:
        "デザインの尖りではHTML系Skillに一歩譲るが、「PowerPointで納品し、同僚が文字やグラフを直接編集する」実務要件では最も現実的で高評価。",
      bestFor: "チーム共同編集が必要な.pptx納品、既存テンプレート流し込み、構成案からの高速たたき台",
      cautions: [
        "装飾の自由度を抑えたネイティブ図形構成のため、登壇で「おおっ！」と驚かせる尖り演出は控えめ",
        "見本スライド（スライドマスター）を添付して指示すると、自社テイストへの一致率が大幅に上がる"
      ],
      installCmd: "# ChatGPT Work / Slides、または ChatGPT for PowerPoint アドイン（公式pptx Skill併用）",
      prompt:
        "添付のQ4業績メモをもとに、経営陣向けのPowerPoint（.pptx）5枚を作成してください。\n1スライド1メッセージとし、フォレストグリーン（#1B4D3E）とオーカー（#C18824）の落ち着いた企業配色で、PowerPoint標準グラフと整然とした2カラムで構成してください。",
      skillSnippet:
        "# Native PPTX Editable Guidelines (GPT-6.2 Astra / python-pptx)\n- Strictly native PowerPoint shapes, editable tables & native chart objects\n- Palette: Forest #1B4D3E (Primary), Stone #F8FAF8 (Canvas), Ochre #C18824\n- Grid: Safe 2-column & 3-column structures with 36px margins\n- Zero overlapping text boxes; speaker notes attached to every slide",
      notes: [
        "【Slide 1】フォレストグリーンの品のあるコーポレート表紙。PowerPointマスターとしてそのまま再利用可能です。",
        "【Slide 2】左にネイティブ再現可能なクリーン棒グラフ、右に4KPIの整理リスト。同僚が数値を即差し替え可能。",
        "【Slide 3】課題42日の構造を「定量内訳（左）」と「現場の業務インパクト＆処方箋（右）」の明快2カラムで整理。",
        "【Slide 4】3本柱を番号付き横帯ストリップで整列させ、各施策の時期・担当・KPIを見やすく揃えています。",
        "【Slide 5】投資配分の整理表＋ROIハイライト＋承認依頼の3ブロック構成。そのまま稟議資料として回覧できます。"
      ],
      xrays: [
        [
          { x: 35, y: 44, type: "good", label: "落ち着いた配色", text: "定番の青を避けフォレストグリーン×オーカーで品格確保" },
          { x: 76, y: 76, type: "good", label: "マスター再現性", text: "単純な図形構成のみでPowerPoint編集時に一切崩れない" }
        ],
        [
          { x: 34, y: 56, type: "good", label: "標準チャート互換", text: "PPTXネイティブ棒グラフとして再編集できるクリーン構造" },
          { x: 76, y: 56, type: "good", label: "明確な情報階層", text: "数値＋前期比＋一言解説を2カラムでバランス良く配置" }
        ],
        [
          { x: 30, y: 54, type: "good", label: "左右対比構造", text: "左＝定量データ、右＝解決アプローチで論理が追いやすい" },
          { x: 74, y: 74, type: "good", label: "実務の安全マージン", text: "十分な余白設定で日本語フォント差による文字溢れを防止" }
        ],
        [
          { x: 50, y: 54, type: "good", label: "水平ストリップ", text: "縦3カードではなく横帯3段にして日本語文章の可読性を向上" },
          { x: 82, y: 36, type: "good", label: "時期タグ統一", text: "Q1〜Q4の担当・目標を右端列に揃え視線移動を最小化" }
        ],
        [
          { x: 34, y: 50, type: "good", label: "編集可能テーブル", text: "予算内訳を標準表で組み、数字更新時のメンテ性を確保" },
          { x: 74, y: 66, type: "good", label: "論点網羅力", text: "GPT-6.2 Astraの論理構成力で承認事項の抜け漏れを防止" }
        ]
      ]
    },
    {
      id: "gemini-infographic",
      number: "07",
      name: "Gemini 4 Argon / NotebookLM × インフォグラフィック図解",
      shortName: "07. Gemini 4 / NotebookLM 図解風",
      model: "Gemini 4 Argon / NotebookLM",
      skill: "Gemini Canvas / NotebookLM Slide Studio",
      format: "Google Slides / ビジュアルPDF",
      categories: ["visual", "business"],
      badgeText: "図解力・ソース要約最強",
      isBaseline: false,
      overallScore: 4.6,
      scores: {
        design: 91,
        typography: 87,
        editable: 82,
        consistency: 86
      },
      summary:
        "長文PDF・議事録・複数ドキュメントを読み込ませ、出典根拠（Source）を保ちながら「読む前に図で直感理解できる」インフォグラフィック調へ変換。Google Slidesへのワンクリック書き出しも強力。",
      verdict:
        "大量の一次資料からストーリーと図解を一気に起こす初動スピードは随一。ファネル図・フロー矢印・ピクト図解など視覚のわかりやすさが抜群。",
      bestFor: "大量PDF/論文/調査レポートの要約スライド化、研修・説明会、Google Workspace運用",
      cautions: [
        "NotebookLMの画像ベース生成スライドは細かなテキスト修正がしづらいため、編集が必要ならGemini Canvas → Google Slides書き出しを選ぶ",
        "図解要素が増えすぎないよう「1スライド1図解」と明示すると格段に洗練される"
      ],
      installCmd: "# Geminiアプリ（Canvasモード）→「Googleスライドにエクスポート」、または NotebookLM スライド生成",
      prompt:
        "ソース資料の数値根拠をすべて明記しつつ、一目で構造が伝わるインフォグラフィック調の5枚スライドをCanvasで作成してください。\n温かみのあるクリーム背景（#FAF6EE）、コバルト（#1D4E78）×テラコッタ（#D4623B）配色、各スライドに1つの明確な図解（成長フロー・ボトルネック漏斗・3本柱・天秤ROI）を配置してください。",
      skillSnippet:
        "# Gemini Canvas / NotebookLM Visual Diagram Prompt Pattern\n- Grounding: Cite source data explicitly in every slide footer\n- Visual metaphor per slide: 1 distinct diagram (Curve / Funnel / Pillars / Balance)\n- Palette: Warm Cream #FAF6EE + Cobalt #1D4E78 + Terracotta #D4623B\n- Export workflow: Canvas -> Export to Google Slides -> Team polish",
      notes: [
        "【Slide 1】表紙に「現状14.8億 → 2027目標24.0億」の視覚的ブリッジアイコンを据え、全体像を1秒で理解させます。",
        "【Slide 2】4四半期の成長ステップを右肩上がりのステップ図解＋主要KPIバッジで親しみやすく表現。",
        "【Slide 3】導入から定着までの「42日ボトルネック漏斗（ファネル）図」で、どこで時間が溶けているか一目で可視化。",
        "【Slide 4】3本柱（ピラー）が「目標ARR 24億円」の屋根を支える建築インフォグラフィック図解。",
        "【Slide 5】投資¥1.8億 vs リターン+¥9.2億の視覚バランス図解＋ソース根拠フッター付きで納得感を高めます。"
      ],
      xrays: [
        [
          { x: 50, y: 66, type: "good", label: "全体像図解", text: "表紙だけで「現在→課題→2027目標」の物語がひと目で分かる" },
          { x: 78, y: 92, type: "good", label: "出典グラウンディング", text: "参照ソースを明記するNotebookLM/Gemini流の信頼設計" }
        ],
        [
          { x: 38, y: 54, type: "good", label: "ステップ可視化", text: "四半期ごとの飛躍を矢印付きステップ図解で直感化" },
          { x: 78, y: 52, type: "good", label: "温かな図解配色", text: "クリーム地×コバルト×テラコッタで親しみやすく高可読" }
        ],
        [
          { x: 32, y: 54, type: "good", label: "漏斗・時間分解図", text: "42日の内訳を時間ブロック図解にして詰まり箇所を可視化" },
          { x: 74, y: 54, type: "good", label: "要因と解決の紐付け", text: "各ボトルネックに具体的な削減日数見込みを併記" }
        ],
        [
          { x: 50, y: 30, type: "good", label: "ピラー構造図", text: "3大戦略が目標ARR 24億円を支える神殿型インフォグラフィック" },
          { x: 50, y: 78, type: "good", label: "進行タイムライン", text: "下部の時間帯バーで実施順序の重複関係まで一目瞭然" }
        ],
        [
          { x: 34, y: 52, type: "good", label: "投資vsリターン図", text: "1.8億の投入に対して5.1倍のリターンが生まれる構造を視覚化" },
          { x: 75, y: 56, type: "good", label: "承認アクション", text: "番号付きアクションカードで会議の合意形成をスムーズに" }
        ]
      ]
    },
    {
      id: "slidev-marp",
      number: "08",
      name: "Claude Sonnet 5.5 × Slidev / Marp（エンジニア・技術発表）",
      shortName: "08. Slidev / Marp（技術・Markdown）",
      model: "Claude Sonnet 5.5 / Gemini 4 Hydrogen",
      skill: "slidevjs/slidev / Marp CLI Skill",
      format: "Markdown → HTML / PDF / PPTX",
      categories: ["dev", "web"],
      badgeText: "Git管理・テック発表最強",
      isBaseline: false,
      overallScore: 4.6,
      scores: {
        design: 88,
        typography: 91,
        editable: 90,
        consistency: 96
      },
      summary:
        "Markdownファイル1本からスライドをビルドする開発者定番「Slidev / Marp」をAIスキル化。GitでPRレビュー・差分管理でき、システム構成図・YAML戦略定義・ベンチマークバーが恐ろしく綺麗に決まる。",
      verdict:
        "エンジニア・PM・データサイエンティストにとって最高にメンテしやすく、数値更新やPRレビューがコード同様に回る実践ワークフロー。",
      bestFor: "技術カンファレンスLT、設計レビュー、プロダクトロードマップ共有、GitHub Pages公開",
      cautions: [
        "非エンジニアの同僚にPowerPointで直接編集してもらう用途には不向き（PDF配布またはGit運用が前提）",
        "SlidevはNode.js環境、MarpはVS Code拡張またはCLIがあるとプレビューが快適"
      ],
      installCmd: "npm init slidev@latest   # または npx @marp-team/marp-cli slides.md --pdf",
      prompt:
        "Slidev（Markdown）形式で5枚の技術経営レビュー資料を作成してください。\nクリーンなライト背景（#FBFBFD）とダークコードブロック（#161B22）のコントラストを活かし、KPIログ・ボトルネック計測トレース・YAMLロードマップ・システム構成SVGを組み込んでください。",
      skillSnippet:
        "---\nname: slidev-tech-deck\ndescription: Markdown-driven Slidev / Marp deck generator for engineering teams\n---\n- Source of truth: Single slides.md versioned in Git\n- Frontmatter: theme: seriph / aspectRatio: 16/9 / fonts: Plus Jakarta Sans + IBM Plex Mono\n- Visuals: Inline SVG architecture diagrams + syntax-highlighted YAML/JSON specs\n- Export targets: `slidev export` (PDF/PNG) & `slidev build` (SPA)",
      notes: [
        "【Slide 1】ターミナル風メタデータ＋クリーンなダークカバー。技術カンファレンスや社内テックレビューで映えます。",
        "【Slide 2】JSON/メトリクスログ風のKPIブロックと横ベンチマークバーで、エンジニアが一目で数値を把握できます。",
        "【Slide 3】定着42日の遅延を「分散トレーシング（ウォーターフォールスパン）」風に分解表示した開発者ウケ抜群の1枚。",
        "【Slide 4】2027年3大戦略をYAML仕様書＋アーキテクチャパイプラインSVGで定義。そのままIssue化できる明快さ。",
        "【Slide 5】ROI計算シミュレーションをコンソール出力風に明示し、決議3件をGitHub Issueチェックリスト形式で提示。"
      ],
      xrays: [
        [
          { x: 30, y: 26, type: "good", label: "Markdown駆動", text: "Gitブランチ＆PRでレビューできるエンジニア流のスライド設計" },
          { x: 74, y: 66, type: "good", label: "構造化YAML要約", text: "メタデータをコードブロックで端正に整理し知的な印象に" }
        ],
        [
          { x: 32, y: 54, type: "good", label: "CLIメトリクス", text: "モノスペース等幅数字で桁を揃え、成長率を緑ハイライト" },
          { x: 74, y: 54, type: "good", label: "ベンチマークバー", text: "Q1→Q4の伸びをシンプルな高コントラスト横バーで比較" }
        ],
        [
          { x: 50, y: 52, type: "good", label: "トレース風図解", text: "42日の遅延要因をプロファイラ／トレースバーで可視化！" },
          { x: 76, y: 84, type: "good", label: "改善ターゲット", text: "p50/targetの数値を等幅バッジで明記し技術議論に直結" }
        ],
        [
          { x: 32, y: 54, type: "good", label: "YAMLロードマップ", text: "3戦略を仕様書YAML形式で記述し曖昧さをゼロに" },
          { x: 74, y: 54, type: "good", label: "パイプラインSVG", text: "オンボ→スキル基盤→SSOの連携フローを軽量SVGで描画" }
        ],
        [
          { x: 34, y: 52, type: "good", label: "ROI試算ログ", text: "投資・増分・回収月数を検証可能な計算式スタイルで提示" },
          { x: 74, y: 56, type: "good", label: "チェックリスト決議", text: "承認項目をPRチェックリスト風に整理し担当・期限を明確化" }
        ]
      ]
    }
  ];

  window.AISlideData = window.AISlideData || {};
  window.AISlideData.SLIDE_TOPICS = SLIDE_TOPICS;
  window.AISlideData.COMPARE_PRESETS = COMPARE_PRESETS;
  window.AISlideData.DECKS_META = DECKS_META;
})();
