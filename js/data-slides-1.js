/* ==========================================================================
   AI Slide Lab — Live 960x540px Slide Deck HTML/SVG (Decks 01–04, 20 Slides)
   ========================================================================== */
(function () {
  "use strict";

  const SLIDES_1 = {
    /* ----------------------------------------------------------------------
       DECK 01: BASELINE — 素のプロンプト（Skillなし / AIっぽい典型例）
       ---------------------------------------------------------------------- */
    baseline: [
      // S1: Cover
      `<div class="sl s-base is-cover">
        <div class="b-badge">2026年 Q4 事業報告 ＆ 2027年戦略提案</div>
        <h1 class="b-cover-title">Synapse Flow<br>Q4 事業成長レビューと2027年戦略</h1>
        <p class="b-cover-sub">ARR 14.8億円を達成。2027年は「定着率向上」を軸に24億円のさらなる成長を目指します。</p>
        <div class="b-cover-meta">経営企画・事業開発部 ｜ 2026年12月 経営会議資料</div>
      </div>`,

      // S2: KPI (Typical AI rounded cards without chart)
      `<div class="sl s-base">
        <div class="b-head">
          <h2 class="b-title">Q4 業績ハイライト：<span>大幅成長</span>を達成</h2>
          <span class="b-page">2 / 5</span>
        </div>
        <div class="b-kpi-grid">
          <div class="b-card b-card-center">
            <div class="b-icon-circle">¥</div>
            <div class="b-big-num">14.8億</div>
            <div class="b-card-label">ARR（年間経常収益）</div>
            <div class="b-card-desc">前年同期比 +164%の急成長を実現</div>
          </div>
          <div class="b-card b-card-center">
            <div class="b-icon-circle">社</div>
            <div class="b-big-num">1,240</div>
            <div class="b-card-label">導入企業数</div>
            <div class="b-card-desc">前期比 +310社と新規獲得が好調</div>
          </div>
          <div class="b-card b-card-center">
            <div class="b-icon-circle">%</div>
            <div class="b-big-num">128%</div>
            <div class="b-card-label">NRR（売上継続率）</div>
            <div class="b-card-desc">既存顧客のアップセルが順調</div>
          </div>
          <div class="b-card b-card-center">
            <div class="b-icon-circle">↓</div>
            <div class="b-big-num">1.1%</div>
            <div class="b-card-label">月次チャーン率</div>
            <div class="b-card-desc">低解約率を維持し事業基盤が安定</div>
          </div>
        </div>
        <div class="b-two-grid" style="margin-bottom:14px;">
          <div class="b-card">
            <div class="b-card-label">四半期ごとの成長推移</div>
            <div class="b-card-desc" style="margin-top:6px;">・Q1：6.8億円 → Q2：9.1億円<br>・Q3：11.7億円 → Q4：14.8億円（全期で過去最高を更新）</div>
          </div>
          <div class="b-card">
            <div class="b-card-label">好調の背景とポイント</div>
            <div class="b-card-desc" style="margin-top:6px;">・AIナレッジ統合ニーズの急拡大により引き合いが増加<br>・エンタープライズ導入が全体の22%まで拡大</div>
          </div>
        </div>
        <div class="b-summary-box"><strong>まとめ：</strong>Q4は全主要KPIで目標を上回る結果となり、2027年に向けた強固な土台が整いました。</div>
      </div>`,

      // S3: Problem (Same equal cards, no visual weighting)
      `<div class="sl s-base">
        <div class="b-head">
          <h2 class="b-title">現在の課題：定着まで平均<span>42日</span>かかる要因</h2>
          <span class="b-page">3 / 5</span>
        </div>
        <div class="b-three-grid" style="margin-bottom:16px;">
          <div class="b-card">
            <div class="b-icon-circle">1</div>
            <div class="b-big-num" style="font-size:28px;">48%</div>
            <div class="b-card-label">ツール分断・情報散在</div>
            <div class="b-card-desc" style="margin-top:8px;">Slack・Notion・PDFなどの既存ツールを行き来する必要があり、検索に平均19分/回のロスが発生しています。</div>
          </div>
          <div class="b-card">
            <div class="b-icon-circle">2</div>
            <div class="b-big-num" style="font-size:28px;">31%</div>
            <div class="b-card-label">AI出力品質の属人化</div>
            <div class="b-card-desc" style="margin-top:8px;">プロンプトの書き方が担当者ごとに異なるため、資料や要約の品質に大きなばらつきが生じています。</div>
          </div>
          <div class="b-card">
            <div class="b-icon-circle">3</div>
            <div class="b-big-num" style="font-size:28px;">21%</div>
            <div class="b-card-label">承認・セキュリティ待ち</div>
            <div class="b-card-desc" style="margin-top:8px;">社内ルールに沿ったテンプレートや監査対応が未整備のため、情報システム部門での差し戻しが多発しています。</div>
          </div>
        </div>
        <div class="b-summary-box"><strong>課題の総括：</strong>導入スピードに対して現場定着（42日）がボトルネックとなっており、オンボーディング体験の刷新が急務です。</div>
      </div>`,

      // S4: Strategy (Again identical 3 cards, no timeline visual)
      `<div class="sl s-base">
        <div class="b-head">
          <h2 class="b-title">2027年 <span>3大戦略</span>と実行ロードマップ</h2>
          <span class="b-page">4 / 5</span>
        </div>
        <div class="b-three-grid" style="margin-bottom:16px;">
          <div class="b-card">
            <div class="b-icon-circle">①</div>
            <div class="b-card-label" style="font-size:15px;margin-bottom:8px;">オンボーディング自動化</div>
            <div class="b-card-desc">・実施時期：Q1〜Q2<br>・担当：CS ＆ プロダクト部<br>・内容：主要ツール自動接続と初期設定ウィザードを導入<br>・目標：定着期間を42日→14日へ短縮</div>
          </div>
          <div class="b-card">
            <div class="b-icon-circle">②</div>
            <div class="b-card-label" style="font-size:15px;margin-bottom:8px;">業種別AIスキル標準搭載</div>
            <div class="b-card-desc">・実施時期：Q2〜Q3<br>・担当：AI基盤チーム<br>・内容：営業・企画向けスキルと出力テンプレートを内蔵<br>・目標：出力品質の均一化と利用率向上</div>
          </div>
          <div class="b-card">
            <div class="b-icon-circle">③</div>
            <div class="b-card-label" style="font-size:15px;margin-bottom:8px;">エンタープライズパック拡充</div>
            <div class="b-card-desc">・実施時期：Q3〜Q4<br>・担当：エンタープライズ営業部<br>・内容：SSO・権限監査・審査用チェックリストを標準化<br>・目標：大型案件比率を22%→40%へ拡大</div>
          </div>
        </div>
        <div class="b-summary-box"><strong>2027年ゴール：</strong>3つの施策を順次展開し、期末ARR 24.0億円の達成を目指します。</div>
      </div>`,

      // S5: ROI (Flat cards, weak hierarchy)
      `<div class="sl s-base">
        <div class="b-head">
          <h2 class="b-title">投資対効果（<span>ROI</span>）と本日の承認事項</h2>
          <span class="b-page">5 / 5</span>
        </div>
        <div class="b-two-grid" style="margin-bottom:14px;">
          <div class="b-card">
            <div class="b-icon-circle">¥</div>
            <div class="b-card-label" style="font-size:15px;">追加投資とリターン試算</div>
            <div class="b-card-desc" style="margin-top:10px;font-size:13px;line-height:1.75;">
              ・追加投資総額：<strong>1.8億円</strong>（開発0.9億 / CS 0.5億 / マーケ0.4億）<br>
              ・12ヶ月後の増分ARR：<strong>+9.2億円</strong>（目標ARR 24.0億円）<br>
              ・投資回収期間：<strong>4.6ヶ月</strong><br>
              ・ROI（投資利益率）：<strong>5.1倍</strong>
            </div>
          </div>
          <div class="b-card">
            <div class="b-icon-circle">✓</div>
            <div class="b-card-label" style="font-size:15px;">本日決議いただきたい3事項</div>
            <div class="b-card-desc" style="margin-top:10px;font-size:13px;line-height:1.8;">
              1. Q1 開発予算 0.9億円の執行承認<br>
              2. AIスキル基盤チーム 3名の増員採用枠承認<br>
              3. 2027年1月開始のパイロット導入企業10社の選定
            </div>
          </div>
        </div>
        <div class="b-summary-box"><strong>ご承認のお願い：</strong>上記3点をご承認いただき、1月より速やかに2027年戦略の実行フェーズへ移行いたします。</div>
      </div>`
    ],

    /* ----------------------------------------------------------------------
       DECK 02: EDITORIAL — Claude Opus 5.5 x guizang-ppt-skill (雑誌風)
       ---------------------------------------------------------------------- */
    "guizang-editorial": [
      // S1: Editorial Magazine Cover
      `<div class="sl s-edit">
        <div class="e-topbar">
          <span>SYNAPSE FLOW · QUARTERLY REPORT</span>
          <span>ISSUE 04 / DEC 2026</span>
        </div>
        <div class="e-cover-grid">
          <div>
            <div class="e-cover-issue">Q4 GROWTH REVIEW &amp; 2027 STRATEGY</div>
            <h1 class="e-cover-h1">成長の次章は、<br>現場の「定着」から。</h1>
            <p class="e-cover-lead">
              ARR 14.8億円（前年比+164%）を達成したSynapse Flow。<br>
              導入後42日の壁を越え、2027年ARR 24億円へ到達するための3つの戦略と投資計画を報告する。
            </p>
          </div>
          <div class="e-cover-aside">
            <div>
              <div style="font-size:11px;color:#6f6a60;letter-spacing:0.08em;margin-bottom:8px;">Q4 ENDING ARR</div>
              <div class="e-cover-num">14.8<span style="font-size:24px;color:#1a1917;margin-left:4px;">億円</span></div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:12px;color:#c43a27;margin-top:8px;">+164% YoY · NRR 128%</div>
            </div>
            <div style="font-size:11.5px;color:#5f5a51;line-height:1.7;">
              経営企画・事業開発部<br>
              Executive Board Briefing<br>
              2026.12.05
            </div>
          </div>
        </div>
      </div>`,

      // S2: Editorial KPI + Clean SVG Area Chart
      `<div class="sl s-edit">
        <div class="e-topbar">
          <span>01 / PERFORMANCE HIGHLIGHTS</span>
          <span class="e-accent">Q4 2026</span>
        </div>
        <h2 class="e-h2">年間経常収益は14.8億円へ到達。<br>高い継続率が成長の質を裏付ける。</h2>
        <div class="e-split">
          <div>
            <div style="font-size:11px;letter-spacing:0.1em;color:#6f6a60;margin-bottom:6px;">ANNUAL RECURRING REVENUE</div>
            <div class="e-hero-stat">14.8<span>億円</span></div>
            <div style="font-size:13px;color:#c43a27;font-weight:600;margin-top:6px;">前年同期比 +164%（4四半期連続で過去最高）</div>
            <div class="e-stat-row">
              <div>
                <div class="e-stat-label">導入企業数</div>
                <div class="e-stat-val">1,240<span style="font-size:11px;font-weight:400;">社</span></div>
                <div style="font-size:10.5px;color:#6f6a60;">前期比 +310社</div>
              </div>
              <div>
                <div class="e-stat-label">NRR</div>
                <div class="e-stat-val">128%</div>
                <div style="font-size:10.5px;color:#6f6a60;">既存拡大が牽引</div>
              </div>
              <div>
                <div class="e-stat-label">月次チャーン</div>
                <div class="e-stat-val">1.1%</div>
                <div style="font-size:10.5px;color:#6f6a60;">低解約を維持</div>
              </div>
            </div>
          </div>
          <div style="padding-left:16px;">
            <div style="font-size:11px;color:#6f6a60;letter-spacing:0.06em;margin-bottom:10px;">QUARTERLY ARR TRAJECTORY（単位：億円）</div>
            <svg viewBox="0 0 430 240" width="100%" height="235">
              <defs>
                <linearGradient id="edArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#c43a27" stop-opacity="0.16"/>
                  <stop offset="100%" stop-color="#c43a27" stop-opacity="0.01"/>
                </linearGradient>
              </defs>
              <line x1="28" y1="200" x2="404" y2="200" stroke="#1a1917" stroke-opacity="0.22" stroke-width="1"/>
              <line x1="28" y1="120" x2="404" y2="120" stroke="#1a1917" stroke-opacity="0.08" stroke-dasharray="3 4"/>
              <line x1="28" y1="45" x2="404" y2="45" stroke="#1a1917" stroke-opacity="0.08" stroke-dasharray="3 4"/>
              <path d="M56 146 L162 119 L268 86 L374 44 L374 200 L56 200 Z" fill="url(#edArea)"/>
              <path d="M56 146 L162 119 L268 86 L374 44" fill="none" stroke="#1a1917" stroke-width="2"/>
              <circle cx="56" cy="146" r="4" fill="#f5f2eb" stroke="#1a1917" stroke-width="2"/>
              <circle cx="162" cy="119" r="4" fill="#f5f2eb" stroke="#1a1917" stroke-width="2"/>
              <circle cx="268" cy="86" r="4" fill="#f5f2eb" stroke="#1a1917" stroke-width="2"/>
              <circle cx="374" cy="44" r="6.5" fill="#c43a27"/>
              <text x="56" y="133" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" fill="#4f4b43">6.8</text>
              <text x="162" y="106" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" fill="#4f4b43">9.1</text>
              <text x="268" y="73" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" fill="#4f4b43">11.7</text>
              <text x="374" y="28" text-anchor="middle" font-family="IBM Plex Mono" font-size="14" font-weight="700" fill="#c43a27">14.8億</text>
              <text x="56" y="222" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#6f6a60">26 Q1</text>
              <text x="162" y="222" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#6f6a60">26 Q2</text>
              <text x="268" y="222" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#6f6a60">26 Q3</text>
              <text x="374" y="222" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#1a1917">26 Q4</text>
            </svg>
          </div>
        </div>
        <div class="e-footer">
          <span>Synapse Flow Executive Review</span>
          <span>02 / 05</span>
        </div>
      </div>`,

      // S3: Editorial Problem Analysis (No cards, hairline rules + proportional bars)
      `<div class="sl s-edit">
        <div class="e-topbar">
          <span>02 / BOTTLENECK DIAGNOSIS</span>
          <span>ONBOARDING FRICTION</span>
        </div>
        <div style="display:grid;grid-template-columns:0.82fr 1.28fr;gap:46px;flex:1;align-items:center;">
          <div>
            <div style="font-size:11px;letter-spacing:0.1em;color:#6f6a60;margin-bottom:8px;">TIME TO ADOPTION</div>
            <div class="e-serif" style="font-size:74px;font-weight:700;line-height:1;color:#c43a27;">42<span style="font-size:26px;color:#1a1917;margin-left:4px;">日間</span></div>
            <p style="margin-top:18px;font-size:14px;line-height:1.75;color:#4f4b43;">
              契約獲得のスピードに対し、顧客の現場定着には平均6週間を要している。遅延の8割は「ツール分断」と「AI品質の属人化」に集中している。
            </p>
          </div>
          <div class="e-list-rule">
            <div class="e-rule-item">
              <div class="e-rule-pct">48%</div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:4px;">ツール分断と情報散在</div>
                <div style="height:4px;background:rgba(26,25,23,0.1);margin-bottom:7px;"><div style="width:96%;height:100%;background:#c43a27;"></div></div>
                <div style="font-size:12.5px;color:#555046;">Slack・Notion・PDFの往復により、1回の業務あたり平均19分の検索ロスが発生。</div>
              </div>
            </div>
            <div class="e-rule-item">
              <div class="e-rule-pct" style="color:#1a1917;">31%</div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:4px;">AI出力品質の属人化</div>
                <div style="height:4px;background:rgba(26,25,23,0.1);margin-bottom:7px;"><div style="width:62%;height:100%;background:#1a1917;"></div></div>
                <div style="font-size:12.5px;color:#555046;">担当者ごとのプロンプト熟練度に依存し、生成される資料の精度が均一にならない。</div>
              </div>
            </div>
            <div class="e-rule-item">
              <div class="e-rule-pct" style="color:#706b61;">21%</div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:4px;">承認・セキュリティ審査の停滞</div>
                <div style="height:4px;background:rgba(26,25,23,0.1);margin-bottom:7px;"><div style="width:42%;height:100%;background:#8c867b;"></div></div>
                <div style="font-size:12.5px;color:#555046;">監査ログ・標準テンプレートの不足により、エンタープライズ導入で差し戻しが多発。</div>
              </div>
            </div>
          </div>
        </div>
        <div class="e-footer">
          <span>顧客120社オンボーディング実測データ（2026年Q3–Q4）</span>
          <span>03 / 05</span>
        </div>
      </div>`,

      // S4: Editorial Horizontal Timeline (Zero cards)
      `<div class="sl s-edit">
        <div class="e-topbar">
          <span>03 / 2027 STRATEGIC ROADMAP</span>
          <span class="e-accent">TARGET: ARR ¥24.0B</span>
        </div>
        <h2 class="e-h2">3つの構造改革をQ1から順次投下し、<br>定着速度と単価を同時に引き上げる。</h2>
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;">
          <svg viewBox="0 0 856 54" width="100%" height="54" style="margin-bottom:14px;">
            <line x1="12" y1="26" x2="844" y2="26" stroke="#1a1917" stroke-opacity="0.25" stroke-width="1.5"/>
            <line x1="12" y1="26" x2="290" y2="26" stroke="#c43a27" stroke-width="3"/>
            <circle cx="12" cy="26" r="5" fill="#c43a27"/>
            <circle cx="290" cy="26" r="5" fill="#1a1917"/>
            <circle cx="575" cy="26" r="5" fill="#1a1917"/>
            <circle cx="844" cy="26" r="5" fill="#c43a27"/>
            <text x="12" y="13" font-family="IBM Plex Mono" font-size="11" font-weight="600" fill="#c43a27">Q1–Q2 2027</text>
            <text x="290" y="13" font-family="IBM Plex Mono" font-size="11" font-weight="600" fill="#1a1917">Q2–Q3 2027</text>
            <text x="575" y="13" font-family="IBM Plex Mono" font-size="11" font-weight="600" fill="#1a1917">Q3–Q4 2027</text>
            <text x="844" y="13" text-anchor="end" font-family="IBM Plex Mono" font-size="11" font-weight="600" fill="#c43a27">FY END</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:34px;">
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#c43a27;margin-bottom:6px;">PILLAR 01 · CS ＆ プロダクト部</div>
              <div class="e-serif" style="font-size:20px;font-weight:700;margin-bottom:10px;">オンボーディング自動化</div>
              <p style="font-size:12.5px;line-height:1.7;color:#555046;margin-bottom:14px;">主要SaaSの自動接続と初期テンプレート生成を内蔵し、初日から現場が使える環境を構築。</p>
              <div style="padding-top:10px;border-top:1px solid rgba(26,25,23,0.16);font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:600;">定着期間 <span class="e-accent">42日 → 14日</span></div>
            </div>
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6f6a60;margin-bottom:6px;">PILLAR 02 · AI基盤チーム</div>
              <div class="e-serif" style="font-size:20px;font-weight:700;margin-bottom:10px;">業種別AIスキル標準搭載</div>
              <p style="font-size:12.5px;line-height:1.7;color:#555046;margin-bottom:14px;">営業・企画・法務ごとの検証済みSKILLとデザイン規律を標準実装し、属人化を解消。</p>
              <div style="padding-top:10px;border-top:1px solid rgba(26,25,23,0.16);font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:600;">出力品質 <span style="color:#1a1917;">チーム標準化</span></div>
            </div>
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6f6a60;margin-bottom:6px;">PILLAR 03 · ENT営業部</div>
              <div class="e-serif" style="font-size:20px;font-weight:700;margin-bottom:10px;">エンタープライズパック拡充</div>
              <p style="font-size:12.5px;line-height:1.7;color:#555046;margin-bottom:14px;">SSO・詳細監査ログ・情シス審査キットを標準化し、大企業導入のリードタイムを半減。</p>
              <div style="padding-top:10px;border-top:1px solid rgba(26,25,23,0.16);font-family:'IBM Plex Mono',monospace;font-size:13px;font-weight:600;">大型案件比率 <span class="e-accent">22% → 40%</span></div>
            </div>
          </div>
        </div>
        <div class="e-footer">
          <span>2027 Strategic Execution Plan</span>
          <span>04 / 05</span>
        </div>
      </div>`,

      // S5: Editorial ROI Proportional Contrast + Decision List
      `<div class="sl s-edit">
        <div class="e-topbar">
          <span>04 / INVESTMENT &amp; DECISION</span>
          <span class="e-accent">ROI 5.1×</span>
        </div>
        <div style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:48px;flex:1;align-items:center;">
          <div>
            <div style="font-size:11px;letter-spacing:0.1em;color:#6f6a60;margin-bottom:8px;">RETURN ON INVESTMENT</div>
            <div class="e-serif" style="font-size:58px;font-weight:700;line-height:1;margin-bottom:6px;">5.1<span class="e-accent" style="font-size:32px;margin-left:3px;">×</span></div>
            <div style="font-size:13px;color:#555046;margin-bottom:24px;">投資回収期間 <strong>4.6ヶ月</strong> ／ 12ヶ月後 目標ARR <strong>24.0億円</strong></div>
            <div style="display:grid;gap:14px;">
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
                  <span>追加投資総額（開発0.9 / CS 0.5 / マーケ0.4）</span>
                  <strong class="mono">¥1.8億</strong>
                </div>
                <div style="height:14px;background:rgba(26,25,23,0.08);"><div style="width:19.5%;height:100%;background:#1a1917;"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px;">
                  <span>12ヶ月後の増分ARRインパクト</span>
                  <strong class="mono" style="color:#c43a27;">+¥9.2億</strong>
                </div>
                <div style="height:14px;background:rgba(26,25,23,0.08);"><div style="width:100%;height:100%;background:#c43a27;"></div></div>
              </div>
            </div>
          </div>
          <div style="border-left:1px solid rgba(26,25,23,0.18);padding-left:36px;">
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.1em;color:#c43a27;margin-bottom:16px;">DECISIONS REQUESTED TODAY</div>
            <div style="display:grid;gap:18px;">
              <div style="padding-bottom:14px;border-bottom:1px solid rgba(26,25,23,0.14);">
                <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6f6a60;">01 / BUDGET</div>
                <div style="font-size:15px;font-weight:700;margin-top:3px;">Q1 開発予算 ¥0.9億円の執行承認</div>
              </div>
              <div style="padding-bottom:14px;border-bottom:1px solid rgba(26,25,23,0.14);">
                <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6f6a60;">02 / HIRING</div>
                <div style="font-size:15px;font-weight:700;margin-top:3px;">AIスキル基盤チーム 3名の増員承認</div>
              </div>
              <div>
                <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6f6a60;">03 / PILOT</div>
                <div style="font-size:15px;font-weight:700;margin-top:3px;">1月パイロット導入企業 10社の選定</div>
              </div>
            </div>
          </div>
        </div>
        <div class="e-footer">
          <span>Approval unlocks immediate Q1 kickoff</span>
          <span>05 / 05</span>
        </div>
      </div>`
    ],

    /* ----------------------------------------------------------------------
       DECK 03: SWISS GRID — Claude Sonnet 5.5 x guizang-ppt-skill (スイス風)
       ---------------------------------------------------------------------- */
    "guizang-swiss": [
      // S1: Swiss Dark Cover
      `<div class="sl s-swiss is-cover">
        <div class="sw-bar">
          <span>SYNAPSE FLOW / BOARD DECK</span>
          <span>2026 Q4 — 2027</span>
          <span class="sw-red-block">01 / 05</span>
        </div>
        <div class="sw-cover-main">
          <div style="display:flex;flex-direction:column;justify-content:space-between;">
            <h1 class="sw-cover-h1">SYNAPSE FLOW<br>Q4 GROWTH &amp;<br><span class="sw-red">2027 STRATEGY</span></h1>
            <p style="font-size:15px;color:#c8c8c2;max-width:490px;line-height:1.65;">
              ARR 14.8億円（+164% YoY）を達成。現場定着42日のボトルネックを解消し、2027年ARR 24億円へ拡張する実行計画。
            </p>
          </div>
          <div style="border-left:1px solid #3a3a37;padding-left:24px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:10.5px;color:#999993;margin-bottom:8px;">EXECUTIVE METRIC</div>
              <div class="sw-num-xl" style="color:#ffffff;">¥14.8B</div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:12px;color:#e1261c;margin-top:8px;">+164% YOY · 1,240 COS</div>
            </div>
            <div style="border-top:1px solid #3a3a37;padding-top:14px;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#999993;line-height:1.7;">
              DEPT: STRATEGY &amp; BIZDEV<br>
              DATE: 2026-12-05<br>
              STATUS: FOR APPROVAL
            </div>
          </div>
        </div>
      </div>`,

      // S2: Swiss 2x2 Grid with Geometric Bar Chart
      `<div class="sl s-swiss">
        <div class="sw-bar">
          <span>02 / Q4 KPI PERFORMANCE</span>
          <span>FY2026 ACTUALS</span>
          <span class="sw-red-block">+164% YOY</span>
        </div>
        <div class="sw-grid-2">
          <div class="sw-cell">
            <span class="sw-label">ANNUAL RECURRING REVENUE</span>
            <div class="sw-num-xl" style="margin:10px 0;">14.8<span style="font-size:22px;margin-left:3px;">億円</span></div>
            <div style="font-size:12.5px;color:#333;">全4四半期連続で過去最高を更新。Q1比 2.18倍の規模へ到達。</div>
          </div>
          <div class="sw-cell">
            <span class="sw-label">QUARTERLY ARR PROGRESSION (¥100M)</span>
            <svg viewBox="0 0 380 140" width="100%" height="132" style="margin-top:6px;">
              <line x1="10" y1="116" x2="370" y2="116" stroke="#111111" stroke-width="1.5"/>
              <rect x="26" y="72" width="60" height="44" fill="#111111"/>
              <rect x="114" y="56" width="60" height="60" fill="#111111"/>
              <rect x="202" y="39" width="60" height="77" fill="#111111"/>
              <rect x="290" y="18" width="60" height="98" fill="#e1261c"/>
              <text x="56" y="65" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#111">6.8</text>
              <text x="144" y="49" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#111">9.1</text>
              <text x="232" y="32" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#111">11.7</text>
              <text x="320" y="12" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#e1261c">14.8</text>
              <text x="56" y="132" text-anchor="middle" font-family="IBM Plex Mono" font-size="10.5" fill="#555">Q1</text>
              <text x="144" y="132" text-anchor="middle" font-family="IBM Plex Mono" font-size="10.5" fill="#555">Q2</text>
              <text x="232" y="132" text-anchor="middle" font-family="IBM Plex Mono" font-size="10.5" fill="#555">Q3</text>
              <text x="320" y="132" text-anchor="middle" font-family="IBM Plex Mono" font-size="10.5" font-weight="700" fill="#e1261c">Q4</text>
            </svg>
          </div>
          <div class="sw-cell" style="flex-direction:row;align-items:center;gap:28px;">
            <div>
              <span class="sw-label">ACTIVE ACCOUNTS</span>
              <div style="font-size:38px;font-weight:800;letter-spacing:-0.03em;margin-top:4px;">1,240<span style="font-size:16px;">社</span></div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#e1261c;">+310 QoQ</div>
            </div>
            <div style="border-left:1px solid #111;padding-left:24px;">
              <span class="sw-label">NET RETENTION</span>
              <div style="font-size:38px;font-weight:800;letter-spacing:-0.03em;margin-top:4px;">128%</div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:11.5px;color:#555;">EXPANSION LED</div>
            </div>
          </div>
          <div class="sw-cell" style="background:#111111;color:#f4f4f0;">
            <span class="sw-label" style="color:#a1a19a;">MONTHLY CHURN / TAKEAWAY</span>
            <div style="font-size:36px;font-weight:800;color:#e1261c;margin:4px 0;">1.1%</div>
            <div style="font-size:12px;color:#d6d6d0;">低チャーン×高NRRでユニットエコノミクス確立。次期焦点は導入後定着の高速化。</div>
          </div>
        </div>
      </div>`,

      // S3: Swiss Proportional Width Grid (48 : 31 : 21)
      `<div class="sl s-swiss">
        <div class="sw-bar">
          <span>03 / BOTTLENECK STRUCTURE</span>
          <span>AVG ADOPTION: 42 DAYS</span>
          <span class="sw-red-block">3 ROOT CAUSES</span>
        </div>
        <h2 class="sw-h2">現場定着まで平均42日。セル幅で示す3大遅延要因の占有率。</h2>
        <div style="display:grid;grid-template-columns:48fr 31fr 21fr;border-top:2px solid #111;border-left:1px solid #111;flex:1;">
          <div class="sw-cell" style="background:#111111;color:#f4f4f0;">
            <div>
              <span class="sw-label" style="color:#e1261c;">CAUSE 01 · PRIMARY</span>
              <div class="sw-num-xl" style="color:#e1261c;margin:10px 0;">48%</div>
              <div style="font-size:19px;font-weight:800;margin-bottom:10px;">ツール分断・情報散在</div>
              <p style="font-size:13px;line-height:1.65;color:#d4d4ce;">Slack・Notion・PDFを横断する手作業が残り、1業務あたり平均19分の検索ロスが定着を阻害。</p>
            </div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;border-top:1px solid #333;padding-top:10px;">IMPACT: -19 MIN / TASK</div>
          </div>
          <div class="sw-cell">
            <div>
              <span class="sw-label">CAUSE 02</span>
              <div class="sw-num-xl" style="margin:10px 0;">31%</div>
              <div style="font-size:17px;font-weight:800;margin-bottom:10px;">AI出力品質の属人化</div>
              <p style="font-size:12.5px;line-height:1.6;color:#3f3f3a;">プロンプト設計が個人任せとなり、資料品質のばらつきが手戻りを誘発。</p>
            </div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;border-top:1px solid #111;padding-top:10px;">FIX: BUILT-IN SKILLS</div>
          </div>
          <div class="sw-cell" style="background:#eaeae4;">
            <div>
              <span class="sw-label">CAUSE 03</span>
              <div style="font-size:40px;font-weight:800;line-height:1;margin:10px 0;">21%</div>
              <div style="font-size:15px;font-weight:800;margin-bottom:8px;">承認・審査待ち</div>
              <p style="font-size:11.5px;line-height:1.55;color:#4a4a44;">SSO・監査資料不足による情シス差し戻し。</p>
            </div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:10px;border-top:1px solid #111;padding-top:10px;">FIX: ENT PACK</div>
          </div>
        </div>
      </div>`,

      // S4: Swiss Architectural 3-Column + Timeline Strip
      `<div class="sl s-swiss">
        <div class="sw-bar">
          <span>04 / 2027 STRATEGIC PILLARS</span>
          <span>EXECUTION PLAN</span>
          <span class="sw-red-block">GOAL ¥24.0B</span>
        </div>
        <div class="sw-grid-3" style="margin-bottom:14px;">
          <div class="sw-cell">
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:28px;font-weight:700;color:#e1261c;">01</div>
              <div style="font-size:18px;font-weight:800;margin:8px 0;">オンボーディング自動化</div>
              <p style="font-size:12px;color:#3f3f3a;line-height:1.6;">主要SaaS自動連携と初期ウィザードにより導入初日から業務投入。</p>
            </div>
            <div style="border-top:1px solid #111;padding-top:10px;">
              <div class="sw-label">OWNER: CS ＆ PRODUCT</div>
              <div style="font-size:16px;font-weight:800;margin-top:4px;">定着 <span class="sw-red">42日 → 14日</span></div>
            </div>
          </div>
          <div class="sw-cell">
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:28px;font-weight:700;">02</div>
              <div style="font-size:18px;font-weight:800;margin:8px 0;">業種別AIスキル標準化</div>
              <p style="font-size:12px;color:#3f3f3a;line-height:1.6;">職種別SKILLと出力ルールを製品内蔵し、誰が使っても高品質を維持。</p>
            </div>
            <div style="border-top:1px solid #111;padding-top:10px;">
              <div class="sw-label">OWNER: AI PLATFORM</div>
              <div style="font-size:16px;font-weight:800;margin-top:4px;">品質ばらつき <span class="sw-red">撤廃</span></div>
            </div>
          </div>
          <div class="sw-cell">
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:28px;font-weight:700;">03</div>
              <div style="font-size:18px;font-weight:800;margin:8px 0;">ENTパック拡充</div>
              <p style="font-size:12px;color:#3f3f3a;line-height:1.6;">SSO・監査ログ・セキュリティ審査キット標準提供で大型案件加速。</p>
            </div>
            <div style="border-top:1px solid #111;padding-top:10px;">
              <div class="sw-label">OWNER: ENT SALES</div>
              <div style="font-size:16px;font-weight:800;margin-top:4px;">大型比率 <span class="sw-red">22% → 40%</span></div>
            </div>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(4,1fr);border:1px solid #111;font-family:'IBM Plex Mono',monospace;font-size:11px;">
          <div style="padding:8px 12px;background:#e1261c;color:#fff;font-weight:700;">Q1: PILLAR 01 START</div>
          <div style="padding:8px 12px;border-left:1px solid #111;background:#111;color:#fff;">Q2: 01 RELEASE / 02 START</div>
          <div style="padding:8px 12px;border-left:1px solid #111;">Q3: 02 RELEASE / 03 START</div>
          <div style="padding:8px 12px;border-left:1px solid #111;">Q4: 03 SCALE → ¥24.0B</div>
        </div>
      </div>`,

      // S5: Swiss ROI & Approval Grid
      `<div class="sl s-swiss">
        <div class="sw-bar">
          <span>05 / ROI &amp; APPROVAL</span>
          <span>BOARD RESOLUTION</span>
          <span class="sw-red-block">ROI 5.1×</span>
        </div>
        <div class="sw-grid-2">
          <div class="sw-cell" style="background:#111111;color:#f4f4f0;">
            <span class="sw-label" style="color:#a1a19a;">12-MONTH RETURN MULTIPLE</span>
            <div style="font-size:84px;font-weight:800;line-height:0.95;color:#e1261c;letter-spacing:-0.04em;">5.1×</div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;border-top:1px solid #333;padding-top:14px;">
              <div>
                <div style="font-family:'IBM Plex Mono',monospace;font-size:10px;color:#999;">INCREMENTAL ARR</div>
                <div style="font-size:24px;font-weight:800;">+¥9.2億</div>
              </div>
              <div>
                <div style="font-family:'IBM Plex Mono',monospace;font-size:10px;color:#999;">PAYBACK PERIOD</div>
                <div style="font-size:24px;font-weight:800;">4.6ヶ月</div>
              </div>
            </div>
          </div>
          <div style="display:grid;grid-template-rows:auto 1fr;border-right:1px solid #111;border-bottom:1px solid #111;">
            <div style="padding:18px 20px;border-bottom:1px solid #111;">
              <span class="sw-label">INVESTMENT ALLOCATION · TOTAL ¥1.8B</span>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px;">
                <div style="border-top:3px solid #e1261c;padding-top:6px;"><div style="font-size:11px;color:#555;">開発</div><strong style="font-size:19px;">¥0.9億</strong></div>
                <div style="border-top:3px solid #111;padding-top:6px;"><div style="font-size:11px;color:#555;">CS体制</div><strong style="font-size:19px;">¥0.5億</strong></div>
                <div style="border-top:3px solid #777;padding-top:6px;"><div style="font-size:11px;color:#555;">マーケ</div><strong style="font-size:19px;">¥0.4億</strong></div>
              </div>
            </div>
            <div style="padding:18px 20px;display:flex;flex-direction:column;justify-content:center;gap:12px;">
              <span class="sw-label" style="color:#e1261c;">REQUIRED RESOLUTIONS</span>
              <div style="font-size:13.5px;font-weight:700;">[ 1 ] Q1 開発予算 ¥0.9億円の執行承認</div>
              <div style="font-size:13.5px;font-weight:700;">[ 2 ] AIスキルチーム 3名の増員承認</div>
              <div style="font-size:13.5px;font-weight:700;">[ 3 ] 1月パイロット導入 10社の選定</div>
            </div>
          </div>
        </div>
      </div>`
    ],

    /* ----------------------------------------------------------------------
       DECK 04: FRONTEND SLIDES — Claude Opus 5.5 x frontend-slides (キーノートHTML)
       ---------------------------------------------------------------------- */
    "frontend-slides": [
      // S1: Carbon Keynote Cover
      `<div class="sl s-front">
        <div class="fr-bg-glow"></div>
        <div class="fr-top">
          <span>SYNAPSE FLOW · KEYNOTE DECK</span>
          <span class="fr-teal">2026 Q4 → 2027</span>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;position:relative;z-index:2;">
          <div style="font-family:'IBM Plex Mono',monospace;font-size:12px;color:#2dd4bf;letter-spacing:0.12em;margin-bottom:14px;">QUARTERLY GROWTH &amp; STRATEGY</div>
          <h1 class="fr-h1">ARR 14.8億円の先へ。<br>「定着14日」で24億円を獲る。</h1>
          <p style="font-size:15px;color:#9aa7b4;max-width:600px;line-height:1.7;">
            前年比+164%の急拡大を支えたプロダクト力を、2027年はオンボーディング自動化とAIスキル標準搭載で全社標準へ引き上げます。
          </p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;position:relative;z-index:2;">
          <div class="fr-panel" style="padding:14px 18px;">
            <div class="fr-muted">Q4 ENDING ARR</div>
            <div style="font-size:24px;font-weight:800;margin-top:3px;">¥14.8億 <span class="fr-teal" style="font-size:13px;">+164%</span></div>
          </div>
          <div class="fr-panel" style="padding:14px 18px;">
            <div class="fr-muted">2027 TARGET ARR</div>
            <div style="font-size:24px;font-weight:800;margin-top:3px;">¥24.0億 <span class="fr-amber" style="font-size:13px;">+¥9.2億</span></div>
          </div>
          <div class="fr-panel" style="padding:14px 18px;">
            <div class="fr-muted">PROJECTED ROI</div>
            <div style="font-size:24px;font-weight:800;margin-top:3px;">5.1× <span style="font-size:12px;color:#9aa7b4;">回収 4.6ヶ月</span></div>
          </div>
        </div>
      </div>`,

      // S2: Keynote Bezier Curve SVG + KPI Stack
      `<div class="sl s-front">
        <div class="fr-bg-glow"></div>
        <div class="fr-top">
          <span>02 / GROWTH VELOCITY</span>
          <span>Q1–Q4 FY2026</span>
        </div>
        <h2 class="fr-h2">全指標が加速度的に拡大。ARRは1年で<span class="fr-teal">2.18倍</span>へ。</h2>
        <div class="fr-grid-2">
          <div class="fr-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="font-size:12px;color:#9aa7b4;">四半期ARR推移（億円）</span>
              <span class="fr-teal mono" style="font-size:12px;font-weight:600;">YoY +164%</span>
            </div>
            <svg viewBox="0 0 460 250" width="100%" height="240">
              <defs>
                <linearGradient id="frArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.34"/>
                  <stop offset="100%" stop-color="#14b8a6" stop-opacity="0"/>
                </linearGradient>
              </defs>
              <line x1="20" y1="210" x2="440" y2="210" stroke="rgba(244,246,248,0.14)"/>
              <line x1="20" y1="145" x2="440" y2="145" stroke="rgba(244,246,248,0.06)"/>
              <line x1="20" y1="80" x2="440" y2="80" stroke="rgba(244,246,248,0.06)"/>
              <path d="M55 152 C110 144, 130 132, 175 122 C225 110, 250 96, 295 82 C345 66, 375 50, 415 36 L415 210 L55 210 Z" fill="url(#frArea)"/>
              <path d="M55 152 C110 144, 130 132, 175 122 C225 110, 250 96, 295 82 C345 66, 375 50, 415 36" fill="none" stroke="#2dd4bf" stroke-width="3"/>
              <circle cx="55" cy="152" r="4.5" fill="#0f1419" stroke="#2dd4bf" stroke-width="2.5"/>
              <circle cx="175" cy="122" r="4.5" fill="#0f1419" stroke="#2dd4bf" stroke-width="2.5"/>
              <circle cx="295" cy="82" r="4.5" fill="#0f1419" stroke="#2dd4bf" stroke-width="2.5"/>
              <circle cx="415" cy="36" r="7" fill="#2dd4bf"/>
              <rect x="355" y="4" width="90" height="24" rx="5" fill="#14b8a6"/>
              <text x="400" y="20" text-anchor="middle" font-family="IBM Plex Mono" font-size="11.5" font-weight="700" fill="#0f1419">¥14.8億</text>
              <text x="55" y="138" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#9aa7b4">6.8</text>
              <text x="175" y="108" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#9aa7b4">9.1</text>
              <text x="295" y="68" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#9aa7b4">11.7</text>
              <text x="55" y="232" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#8b98a5">Q1</text>
              <text x="175" y="232" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#8b98a5">Q2</text>
              <text x="295" y="232" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" fill="#8b98a5">Q3</text>
              <text x="415" y="232" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#f4f6f8">Q4</text>
            </svg>
          </div>
          <div style="display:grid;gap:12px;">
            <div class="fr-panel" style="padding:16px 18px;display:flex;justify-content:space-between;align-items:center;">
              <div><div class="fr-muted">導入企業数</div><div style="font-size:30px;font-weight:800;">1,240<span style="font-size:14px;">社</span></div></div>
              <span class="fr-teal mono" style="font-size:12px;background:rgba(20,184,166,0.14);padding:4px 9px;border-radius:5px;">+310 QoQ</span>
            </div>
            <div class="fr-panel" style="padding:16px 18px;display:flex;justify-content:space-between;align-items:center;">
              <div><div class="fr-muted">NRR（売上継続率）</div><div style="font-size:30px;font-weight:800;">128%</div></div>
              <span class="fr-amber mono" style="font-size:12px;background:rgba(245,158,11,0.14);padding:4px 9px;border-radius:5px;">Top Decile</span>
            </div>
            <div class="fr-panel" style="padding:16px 18px;display:flex;justify-content:space-between;align-items:center;">
              <div><div class="fr-muted">月次チャーン率</div><div style="font-size:30px;font-weight:800;">1.1%</div></div>
              <span class="mono" style="font-size:11.5px;color:#9aa7b4;">安定低水準</span>
            </div>
          </div>
        </div>
      </div>`,

      // S3: Keynote Donut Ring + Root Cause Breakdown
      `<div class="sl s-front">
        <div class="fr-top">
          <span>03 / ADOPTION FRICTION</span>
          <span class="fr-amber">BOTTLENECK: 42 DAYS</span>
        </div>
        <h2 class="fr-h2">定着42日の壁を分解。約8割が「分断」と「属人化」。</h2>
        <div style="display:grid;grid-template-columns:0.86fr 1.14fr;gap:24px;flex:1;align-items:center;">
          <div class="fr-panel" style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;">
            <svg viewBox="0 0 240 240" width="228" height="228">
              <circle cx="120" cy="120" r="82" fill="none" stroke="#232d38" stroke-width="24"/>
              <circle cx="120" cy="120" r="82" fill="none" stroke="#14b8a6" stroke-width="24" stroke-dasharray="247 515" stroke-dashoffset="0" transform="rotate(-90 120 120)"/>
              <circle cx="120" cy="120" r="82" fill="none" stroke="#f59e0b" stroke-width="24" stroke-dasharray="160 515" stroke-dashoffset="-247" transform="rotate(-90 120 120)"/>
              <circle cx="120" cy="120" r="82" fill="none" stroke="#64748b" stroke-width="24" stroke-dasharray="108 515" stroke-dashoffset="-407" transform="rotate(-90 120 120)"/>
              <text x="120" y="114" text-anchor="middle" font-family="Plus Jakarta Sans" font-size="38" font-weight="800" fill="#f4f6f8">42日</text>
              <text x="120" y="138" text-anchor="middle" font-family="Noto Sans JP" font-size="11.5" fill="#9aa7b4">平均定着リードタイム</text>
            </svg>
          </div>
          <div style="display:grid;gap:14px;">
            <div class="fr-panel" style="padding:16px 20px;display:grid;grid-template-columns:72px 1fr;gap:14px;align-items:center;">
              <div style="font-size:28px;font-weight:800;color:#2dd4bf;">48%</div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:3px;">ツール分断・情報散在</div>
                <div class="fr-muted">Slack・Notion・PDFを往復し、平均19分/回の検索ロスが発生。</div>
              </div>
            </div>
            <div class="fr-panel" style="padding:16px 20px;display:grid;grid-template-columns:72px 1fr;gap:14px;align-items:center;">
              <div style="font-size:28px;font-weight:800;color:#fbbf24;">31%</div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:3px;">AIプロンプト・品質の属人化</div>
                <div class="fr-muted">担当者ごとに成果物の出来栄えが異なり、チーム標準化が進まない。</div>
              </div>
            </div>
            <div class="fr-panel" style="padding:16px 20px;display:grid;grid-template-columns:72px 1fr;gap:14px;align-items:center;">
              <div style="font-size:28px;font-weight:800;color:#94a3b8;">21%</div>
              <div>
                <div style="font-weight:700;font-size:15px;margin-bottom:3px;">社内承認・セキュリティ審査待ち</div>
                <div class="fr-muted">監査証跡と標準テンプレート不足による差し戻しで初動が遅延。</div>
              </div>
            </div>
          </div>
        </div>
      </div>`,

      // S4: Keynote Connected 3-Step Strategy + Progress Comparison
      `<div class="sl s-front">
        <div class="fr-top">
          <span>04 / 2027 STRATEGIC ARCHITECTURE</span>
          <span class="fr-teal">3 CONNECTED PILLARS</span>
        </div>
        <h2 class="fr-h2">3段階の製品進化で「速く定着し、大きく広がる」構造へ。</h2>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:18px;flex:1;">
          <div class="fr-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <span class="mono fr-teal" style="font-size:11px;font-weight:700;">Q1 — Q2</span>
                <span class="mono" style="font-size:10.5px;color:#8b98a5;">CS ＆ Product</span>
              </div>
              <div style="font-size:18px;font-weight:700;margin-bottom:8px;">01. オンボ自動化</div>
              <p class="fr-muted" style="line-height:1.65;">主要ツール自動同期と初期テンプレート構築で検索ロスを解消。</p>
            </div>
            <div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(244,246,248,0.1);">
              <div class="fr-muted" style="font-size:11px;">定着日数ターゲット</div>
              <div style="font-size:20px;font-weight:800;margin-top:2px;">42日 → <span class="fr-teal">14日</span></div>
            </div>
          </div>
          <div class="fr-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <span class="mono fr-amber" style="font-size:11px;font-weight:700;">Q2 — Q3</span>
                <span class="mono" style="font-size:10.5px;color:#8b98a5;">AI Platform</span>
              </div>
              <div style="font-size:18px;font-weight:700;margin-bottom:8px;">02. 業種別AIスキル内蔵</div>
              <p class="fr-muted" style="line-height:1.65;">職種特化SKILLとデザイン規律を標準搭載し、誰が作っても高品質化。</p>
            </div>
            <div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(244,246,248,0.1);">
              <div class="fr-muted" style="font-size:11px;">プロダクト目標</div>
              <div style="font-size:20px;font-weight:800;margin-top:2px;"><span class="fr-amber">出力品質の均一化</span></div>
            </div>
          </div>
          <div class="fr-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <span class="mono fr-teal" style="font-size:11px;font-weight:700;">Q3 — Q4</span>
                <span class="mono" style="font-size:10.5px;color:#8b98a5;">Enterprise Sales</span>
              </div>
              <div style="font-size:18px;font-weight:700;margin-bottom:8px;">03. ENT監査パック</div>
              <p class="fr-muted" style="line-height:1.65;">SSO・監査ログ・情シス審査パッケージでエンタープライズ開拓加速。</p>
            </div>
            <div style="margin-top:16px;padding-top:12px;border-top:1px solid rgba(244,246,248,0.1);">
              <div class="fr-muted" style="font-size:11px;">大型案件比率</div>
              <div style="font-size:20px;font-weight:800;margin-top:2px;">22% → <span class="fr-teal">40%</span></div>
            </div>
          </div>
        </div>
        <div class="fr-panel" style="padding:12px 18px;display:flex;align-items:center;justify-content:space-between;gap:16px;">
          <span class="mono" style="font-size:11.5px;color:#9aa7b4;">ADOPTION SPEED IMPACT</span>
          <div style="flex:1;height:10px;background:#232d38;border-radius:99px;overflow:hidden;position:relative;">
            <div style="width:33%;height:100%;background:#14b8a6;border-radius:99px;"></div>
          </div>
          <span class="mono fr-teal" style="font-size:12px;font-weight:700;">-67% FASTER (14 DAYS)</span>
        </div>
      </div>`,

      // S5: Keynote ROI Bridge + Decision CTA
      `<div class="sl s-front">
        <div class="fr-bg-glow"></div>
        <div class="fr-top">
          <span>05 / CAPITAL ALLOCATION &amp; APPROVAL</span>
          <span class="fr-teal">ROI 5.1× · PAYBACK 4.6 MO</span>
        </div>
        <h2 class="fr-h2">¥1.8億の戦略投資で、<span class="fr-teal">12ヶ月後に+¥9.2億</span>のARRを創出。</h2>
        <div class="fr-grid-2">
          <div class="fr-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-size:12px;color:#9aa7b4;">投資 vs 12ヶ月後ARRブリッジ（億円）</div>
            <svg viewBox="0 0 430 220" width="100%" height="215">
              <line x1="20" y1="184" x2="410" y2="184" stroke="rgba(244,246,248,0.15)"/>
              <rect x="42" y="160" width="68" height="24" rx="4" fill="#f59e0b"/>
              <text x="76" y="152" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#fbbf24">¥1.8億</text>
              <text x="76" y="204" text-anchor="middle" font-family="Noto Sans JP" font-size="11" fill="#9aa7b4">追加投資</text>

              <rect x="166" y="64" width="76" height="120" rx="4" fill="#14b8a6"/>
              <text x="204" y="54" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" font-weight="700" fill="#2dd4bf">+¥9.2億</text>
              <text x="204" y="204" text-anchor="middle" font-family="Noto Sans JP" font-size="11" fill="#9aa7b4">増分ARR</text>

              <rect x="298" y="24" width="84" height="160" rx="4" fill="#23303d" stroke="#2dd4bf" stroke-width="1.5"/>
              <text x="340" y="16" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" font-weight="700" fill="#f4f6f8">¥24.0億</text>
              <text x="340" y="204" text-anchor="middle" font-family="Noto Sans JP" font-size="11" fill="#f4f6f8">2027目標ARR</text>
            </svg>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#9aa7b4;">内訳：開発 ¥0.9億 / CS体制 ¥0.5億 / マーケ ¥0.4億</div>
          </div>
          <div class="fr-panel" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;color:#2dd4bf;margin-bottom:14px;">ACTION ITEMS FOR APPROVAL</div>
              <div style="display:grid;gap:14px;">
                <div style="padding:12px 14px;background:#0f1419;border-radius:8px;border:1px solid rgba(244,246,248,0.08);">
                  <div class="mono fr-amber" style="font-size:10.5px;">DECISION 01 · IMMEDIATE</div>
                  <div style="font-size:14px;font-weight:700;margin-top:3px;">Q1 開発予算 ¥0.9億円の承認</div>
                </div>
                <div style="padding:12px 14px;background:#0f1419;border-radius:8px;border:1px solid rgba(244,246,248,0.08);">
                  <div class="mono fr-teal" style="font-size:10.5px;">DECISION 02 · Q1 HIRING</div>
                  <div style="font-size:14px;font-weight:700;margin-top:3px;">AIスキルチーム 3名の増員承認</div>
                </div>
                <div style="padding:12px 14px;background:#0f1419;border-radius:8px;border:1px solid rgba(244,246,248,0.08);">
                  <div class="mono" style="font-size:10.5px;color:#9aa7b4;">DECISION 03 · JAN 2027</div>
                  <div style="font-size:14px;font-weight:700;margin-top:3px;">1月パイロット導入 10社の選定</div>
                </div>
              </div>
            </div>
            <div style="font-size:11.5px;color:#9aa7b4;padding-top:10px;border-top:1px solid rgba(244,246,248,0.08);">承認後、1月第2週よりパイロット実装を開始</div>
          </div>
        </div>
      </div>`
    ]
  };

  window.AISlideData = window.AISlideData || {};
  window.AISlideData.SLIDES_HTML = Object.assign(window.AISlideData.SLIDES_HTML || {}, SLIDES_1);
})();
