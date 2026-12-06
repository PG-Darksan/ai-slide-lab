/* ==========================================================================
   AI Slide Lab — Live 960x540px Slide Deck HTML/SVG (Decks 05–08, 20 Slides)
   ========================================================================== */
(function () {
  "use strict";

  const SLIDES_2 = {
    /* ----------------------------------------------------------------------
       DECK 05: CONSULTING — Claude Sonnet 5.5 x 社内禁止ルールSKILL.md (戦略コンサル流)
       ---------------------------------------------------------------------- */
    "consulting-skill": [
      // S1: Executive Consulting Cover
      `<div class="sl s-cons is-cover">
        <div class="co-cover-side">
          <div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;letter-spacing:0.12em;color:#93b4dc;margin-bottom:10px;">BOARD BRIEFING</div>
            <div style="font-size:18px;font-weight:700;line-height:1.4;">Synapse Flow<br>事業戦略レビュー</div>
          </div>
          <div style="font-size:11.5px;color:#cbd5e1;line-height:1.8;">
            対象：取締役会・経営会議<br>
            作成：経営企画・事業開発部<br>
            日付：2026年12月5日<br>
            区分：決議事項あり（P.5）
          </div>
        </div>
        <div class="co-cover-main">
          <div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:600;color:#d95f02;letter-spacing:0.08em;margin-bottom:12px;">Q4 ACTUALS &amp; FY2027 GROWTH PLAN</div>
            <h1 style="font-size:34px;font-weight:700;line-height:1.3;color:#12284c;margin-bottom:18px;">
              Q4 ARRは14.8億円を達成。<br>2027年は「定着短縮」への集中投資で<br>ARR 24.0億円を狙う
            </h1>
            <div style="width:64px;height:3px;background:#d95f02;"></div>
          </div>
          <div style="border-top:1px solid #cbd5e1;padding-top:16px;">
            <div style="font-size:11px;font-weight:700;color:#12284c;margin-bottom:6px;">エグゼクティブ・サマリー（本資料の結論）</div>
            <p style="font-size:12.5px;color:#334155;line-height:1.7;">
              ① Q4はARR 14.8億（+164%）・NRR 128%と高効率成長を達成。<br>
              ② 次の制約は導入後「定着まで42日」のボトルネック（ツール分断48%・品質属人化31%）。<br>
              ③ 2027年に¥1.8億を投下し、3大施策で増分ARR +¥9.2億（ROI 5.1× / 回収4.6ヶ月）を実現する。
            </p>
          </div>
        </div>
      </div>`,

      // S2: Action Title + Bar Chart with Growth Arrow + Compact KPI Table
      `<div class="sl s-cons">
        <div class="co-header">
          <div class="co-kicker"><span>01 / Q4 業績ハイライト</span><span>P.2 / 5</span></div>
          <h2 class="co-action-title">Q4 ARRは14.8億円（前年比+164%）へ到達し、NRR 128%・チャーン1.1%の高効率成長を維持</h2>
        </div>
        <div style="display:grid;grid-template-columns:1.12fr 0.88fr;gap:26px;flex:1;align-items:center;">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:#12284c;margin-bottom:6px;">四半期ARR推移（2026年 Q1–Q4、単位：億円）</div>
            <svg viewBox="0 0 440 245" width="100%" height="238">
              <line x1="36" y1="204" x2="416" y2="204" stroke="#12284c" stroke-width="1.2"/>
              <line x1="36" y1="148" x2="416" y2="148" stroke="#e2e8f0" stroke-dasharray="3 3"/>
              <line x1="36" y1="92" x2="416" y2="92" stroke="#e2e8f0" stroke-dasharray="3 3"/>
              <line x1="36" y1="36" x2="416" y2="36" stroke="#e2e8f0" stroke-dasharray="3 3"/>
              <rect x="64" y="132" width="58" height="72" fill="#8ea3bd"/>
              <rect x="154" y="108" width="58" height="96" fill="#5e7ba1"/>
              <rect x="244" y="80" width="58" height="124" fill="#2c4e7c"/>
              <rect x="334" y="48" width="58" height="156" fill="#12284c"/>
              <path d="M93 116 Q220 50 356 32" fill="none" stroke="#d95f02" stroke-width="2" stroke-dasharray="4 3"/>
              <polygon points="362,31 351,27 353,37" fill="#d95f02"/>
              <rect x="180" y="34" width="112" height="22" rx="3" fill="#fff5ee" stroke="#d95f02" stroke-width="1"/>
              <text x="236" y="49" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#d95f02">YoY +164%</text>
              <text x="93" y="125" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#334155">6.8</text>
              <text x="183" y="101" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#334155">9.1</text>
              <text x="273" y="73" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#12284c">11.7</text>
              <text x="363" y="41" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" font-weight="700" fill="#d95f02">14.8</text>
              <text x="93" y="222" text-anchor="middle" font-size="11" fill="#475569">26 Q1</text>
              <text x="183" y="222" text-anchor="middle" font-size="11" fill="#475569">26 Q2</text>
              <text x="273" y="222" text-anchor="middle" font-size="11" fill="#475569">26 Q3</text>
              <text x="363" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#12284c">26 Q4</text>
            </svg>
          </div>
          <div>
            <div style="font-size:11.5px;font-weight:700;color:#12284c;margin-bottom:8px;">主要SaaS KPI サマリー（2026 Q4実績）</div>
            <table class="co-table">
              <thead>
                <tr><th>指標</th><th>実績</th><th>評価・変化</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>ARR</strong></td><td class="mono" style="font-weight:700;color:#d95f02;">¥14.8億</td><td>前年比 +164%</td></tr>
                <tr><td><strong>導入企業数</strong></td><td class="mono" style="font-weight:700;">1,240社</td><td>前期比 +310社</td></tr>
                <tr><td><strong>NRR</strong></td><td class="mono" style="font-weight:700;">128%</td><td>既存拡張が牽引</td></tr>
                <tr><td><strong>月次チャーン</strong></td><td class="mono" style="font-weight:700;">1.1%</td><td>低解約水準を維持</td></tr>
              </tbody>
            </table>
            <div style="margin-top:14px;padding:10px 12px;background:#f8fafc;border-top:2px solid #12284c;font-size:11.5px;color:#334155;line-height:1.6;">
              <strong>So What：</strong>プロダクト競争力と継続率は極めて健全。次期の成長上限を決める変数は「新規導入後の現場定着速度」へ移行した。
            </div>
          </div>
        </div>
        <div class="co-footnote">
          <span>出所：社内CRM・請求管理システム（2026年11月末確定値）</span>
          <span>Synapse Flow Confidential</span>
        </div>
      </div>`,

      // S3: 2x2 Strategic Matrix + 100% Stacked Bar + Cause Table
      `<div class="sl s-cons">
        <div class="co-header">
          <div class="co-kicker"><span>02 / 課題とボトルネック診断</span><span>P.3 / 5</span></div>
          <h2 class="co-action-title">導入後定着に平均42日を要し、遅延の79%は「ツール分断（48%）」と「AI品質属人化（31%）」が占める</h2>
        </div>
        <div style="display:grid;grid-template-columns:0.92fr 1.08fr;gap:24px;flex:1;align-items:center;">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:#12284c;margin-bottom:6px;">定着阻害要因 優先度マトリクス（影響度 × 発生頻度）</div>
            <svg viewBox="0 0 370 250" width="100%" height="240">
              <rect x="44" y="16" width="308" height="196" fill="#f8fafc" stroke="#cbd5e1"/>
              <line x1="198" y1="16" x2="198" y2="212" stroke="#94a3b8" stroke-dasharray="3 3"/>
              <line x1="44" y1="114" x2="352" y2="114" stroke="#94a3b8" stroke-dasharray="3 3"/>
              <rect x="198" y="16" width="154" height="98" fill="#fff5ee"/>
              <text x="344" y="32" text-anchor="end" font-size="10" font-weight="700" fill="#d95f02">最優先対処領域</text>
              <circle cx="276" cy="64" r="26" fill="#d95f02" fill-opacity="0.92"/>
              <text x="276" y="61" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">ツール分断</text>
              <text x="276" y="74" text-anchor="middle" font-family="IBM Plex Mono" font-size="10" fill="#fff">48%</text>
              <circle cx="226" cy="92" r="21" fill="#12284c"/>
              <text x="226" y="89" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">品質属人化</text>
              <text x="226" y="101" text-anchor="middle" font-family="IBM Plex Mono" font-size="9.5" fill="#fff">31%</text>
              <circle cx="122" cy="76" r="19" fill="#64748b"/>
              <text x="122" y="73" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">承認待ち</text>
              <text x="122" y="85" text-anchor="middle" font-family="IBM Plex Mono" font-size="9" fill="#fff">21%</text>
              <text x="198" y="232" text-anchor="middle" font-size="10.5" font-weight="700" fill="#12284c">発生頻度（低 → 高）</text>
              <text x="16" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#12284c" transform="rotate(-90 16 114)">遅延影響度（小 → 大）</text>
            </svg>
          </div>
          <div style="display:grid;gap:14px;">
            <div>
              <div style="font-size:11.5px;font-weight:700;color:#12284c;margin-bottom:6px;">定着42日の要因構成比（n = 導入120社）</div>
              <div style="display:flex;height:28px;width:100%;overflow:hidden;font-family:'IBM Plex Mono',monospace;font-size:11px;font-weight:700;color:#fff;">
                <div style="width:48%;background:#d95f02;display:flex;align-items:center;justify-content:center;">48% ツール分断</div>
                <div style="width:31%;background:#12284c;display:flex;align-items:center;justify-content:center;">31% 品質属人化</div>
                <div style="width:21%;background:#64748b;display:flex;align-items:center;justify-content:center;">21% 承認</div>
              </div>
            </div>
            <table class="co-table" style="font-size:11.5px;">
              <thead><tr><th style="width:28%;white-space:nowrap;">遅延要因</th><th style="width:48%;">実態と業務ロス</th><th style="width:24%;white-space:nowrap;">2027年対策</th></tr></thead>
              <tbody>
                <tr><td style="white-space:nowrap;"><strong>① ツール分断</strong></td><td>Slack/Notion横断で19分/回ロス</td><td style="white-space:nowrap;">柱① 自動連携</td></tr>
                <tr><td style="white-space:nowrap;"><strong>② 品質属人化</strong></td><td>プロンプト習熟度で精度が乖離</td><td style="white-space:nowrap;">柱② スキル内蔵</td></tr>
                <tr><td style="white-space:nowrap;"><strong>③ 承認・審査</strong></td><td>監査ログ未整備で差し戻し多発</td><td style="white-space:nowrap;">柱③ ENTパック</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="co-footnote">
          <span>出所：2026年Q3–Q4 新規導入企業120社オンボーディング実測ログ</span>
          <span>Synapse Flow Confidential</span>
        </div>
      </div>`,

      // S4: Full Gantt Chart Execution Table
      `<div class="sl s-cons">
        <div class="co-header">
          <div class="co-kicker"><span>03 / 2027年 3大戦略 ＆ 実行ロードマップ</span><span>P.4 / 5</span></div>
          <h2 class="co-action-title">Q1から3本柱を連続投入し、定着期間を42日→14日、大型案件比率を22%→40%へ引き上げる</h2>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;">
          <table class="co-table" style="font-size:11.5px;">
            <thead>
              <tr>
                <th style="width:17%;">戦略柱</th>
                <th style="width:27%;">主要施策</th>
                <th style="width:13%;">責任部署</th>
                <th style="width:6%;text-align:center;">Q1</th>
                <th style="width:6%;text-align:center;">Q2</th>
                <th style="width:6%;text-align:center;">Q3</th>
                <th style="width:6%;text-align:center;">Q4</th>
                <th style="width:19%;">定量的KPI目標</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>柱① オンボ自動化</strong></td>
                <td>Slack/Notion自動同期・初期設定ウィザード構築</td>
                <td>CS ＆ プロダクト</td>
                <td colspan="2" style="padding:8px 4px;"><div style="height:18px;background:#d95f02;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;">Q1–Q2 開発・展開</div></td>
                <td></td>
                <td></td>
                <td><strong class="co-orange">定着 42日 → 14日</strong><br><span style="font-size:10px;color:#64748b;">検索ロス19分を解消</span></td>
              </tr>
              <tr>
                <td><strong>柱② 業種別AIスキル</strong></td>
                <td>営業・企画向け検証済みSKILL＆出力規律を標準内蔵</td>
                <td>AI基盤チーム</td>
                <td></td>
                <td colspan="2" style="padding:8px 4px;"><div style="height:18px;background:#12284c;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;">Q2–Q3 実装・標準化</div></td>
                <td></td>
                <td><strong>出力品質の均一化</strong><br><span style="font-size:10px;color:#64748b;">週次アクティブ率+28pt</span></td>
              </tr>
              <tr>
                <td><strong>柱③ ENTパック拡充</strong></td>
                <td>SSO・詳細監査ログ・情シス審査キット標準提供</td>
                <td>ENT営業部</td>
                <td></td>
                <td></td>
                <td colspan="2" style="padding:8px 4px;"><div style="height:18px;background:#2c4e7c;color:#fff;font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;">Q3–Q4 営業拡大</div></td>
                <td><strong class="co-orange">大型比率 22% → 40%</strong><br><span style="font-size:10px;color:#64748b;">審査期間を50%短縮</span></td>
              </tr>
            </tbody>
          </table>
          <div style="margin-top:16px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;border-top:1px solid #cbd5e1;padding-top:12px;font-size:11.5px;">
            <div><strong style="color:#12284c;">マイルストーン 1（3月末）：</strong>パイロット10社で定着14日以内を実証完了</div>
            <div><strong style="color:#12284c;">マイルストーン 2（9月末）：</strong>業種別AIスキル20種を全契約アカウントへ提供</div>
            <div><strong style="color:#d95f02;">最終到達点（12月末）：</strong>ARR 24.0億円（現行比+9.2億円）を達成</div>
          </div>
        </div>
        <div class="co-footnote">
          <span>備考：柱①の成果が柱②の利用率を高め、柱③の大型受注へ連動する順次設計</span>
          <span>Synapse Flow Confidential</span>
        </div>
      </div>`,

      // S5: Consulting SVG Waterfall Chart + Decision Table
      `<div class="sl s-cons">
        <div class="co-header">
          <div class="co-kicker"><span>04 / 投資対効果（ROI）＆ 本日の決議事項</span><span>P.5 / 5</span></div>
          <h2 class="co-action-title">¥1.8億の追加投資により増分ARR +¥9.2億（ROI 5.1× / 回収4.6ヶ月）を実現。本日3事項の承認を依頼</h2>
        </div>
        <div style="display:grid;grid-template-columns:1.12fr 0.88fr;gap:24px;flex:1;align-items:center;">
          <div>
            <div style="font-size:11.5px;font-weight:700;color:#12284c;margin-bottom:6px;">2027年 目標ARR 24.0億円への積み上げ（ウォーターフォール、億円）</div>
            <svg viewBox="0 0 460 250" width="100%" height="242">
              <line x1="24" y1="206" x2="444" y2="206" stroke="#12284c" stroke-width="1.2"/>
              <rect x="34" y="102" width="58" height="104" fill="#64748b"/>
              <text x="63" y="95" text-anchor="middle" font-family="IBM Plex Mono" font-size="11.5" font-weight="700" fill="#334155">14.8</text>
              <text x="63" y="222" text-anchor="middle" font-size="10" fill="#475569">26 Q4</text>
              <line x1="92" y1="102" x2="118" y2="102" stroke="#94a3b8" stroke-dasharray="2 2"/>

              <rect x="118" y="75" width="56" height="27" fill="#d95f02"/>
              <text x="146" y="68" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#d95f02">+3.8</text>
              <text x="146" y="222" text-anchor="middle" font-size="10" fill="#475569">柱①定着</text>
              <line x1="174" y1="75" x2="200" y2="75" stroke="#94a3b8" stroke-dasharray="2 2"/>

              <rect x="200" y="55" width="56" height="20" fill="#2c4e7c"/>
              <text x="228" y="48" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#12284c">+2.9</text>
              <text x="228" y="222" text-anchor="middle" font-size="10" fill="#475569">柱②スキル</text>
              <line x1="256" y1="55" x2="282" y2="55" stroke="#94a3b8" stroke-dasharray="2 2"/>

              <rect x="282" y="37" width="56" height="18" fill="#4b6b94"/>
              <text x="310" y="30" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#12284c">+2.5</text>
              <text x="310" y="222" text-anchor="middle" font-size="10" fill="#475569">柱③ENT</text>
              <line x1="338" y1="37" x2="366" y2="37" stroke="#94a3b8" stroke-dasharray="2 2"/>

              <rect x="366" y="37" width="62" height="169" fill="#12284c"/>
              <text x="397" y="29" text-anchor="middle" font-family="IBM Plex Mono" font-size="12.5" font-weight="700" fill="#d95f02">24.0億</text>
              <text x="397" y="222" text-anchor="middle" font-size="10" font-weight="700" fill="#12284c">27目標</text>
            </svg>
          </div>
          <div style="display:grid;gap:12px;">
            <table class="co-table">
              <thead><tr><th>投資配分（総額 ¥1.8億）</th><th>金額</th><th>回収・効率</th></tr></thead>
              <tbody>
                <tr><td>プロダクト開発</td><td class="mono">¥0.9億</td><td rowspan="3" style="vertical-align:middle;font-weight:700;color:#d95f02;background:#fff5ee;">ROI 5.1×<br><span style="font-size:10.5px;color:#12284c;">回収 4.6ヶ月</span></td></tr>
                <tr><td>CS定着体制</td><td class="mono">¥0.5億</td></tr>
                <tr><td>ENTマーケ施策</td><td class="mono">¥0.4億</td></tr>
              </tbody>
            </table>
            <div style="border:1.5px solid #12284c;padding:12px 14px;">
              <div style="font-size:11px;font-weight:700;color:#d95f02;margin-bottom:6px;">本日ご承認いただきたい決議事項（3点）</div>
              <ol style="padding-left:18px;font-size:11.5px;line-height:1.7;color:#17202e;">
                <li><strong>Q1 開発予算 ¥0.9億円</strong>の執行承認</li>
                <li><strong>AIスキル基盤チーム 3名</strong>の増員採用承認</li>
                <li><strong>1月パイロット導入 10社</strong>の選定承認</li>
              </ol>
            </div>
          </div>
        </div>
        <div class="co-footnote">
          <span>試算前提：定着短縮による解約減＋アップセル増分（保守ケース）</span>
          <span>Synapse Flow Confidential</span>
        </div>
      </div>`
    ],

    /* ----------------------------------------------------------------------
       DECK 06: GPT-6.2 ASTRA x ChatGPT Slides / 公式pptx Skill (構造化モダンクリーン)
       ---------------------------------------------------------------------- */
    "gpt-modern": [
      // S1: Forest Green Corporate Cover
      `<div class="sl s-gpt is-cover">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;opacity:0.8;">
          <span>SYNAPSE FLOW INC.</span>
          <span class="mono">2026 Q4 REVIEW</span>
        </div>
        <div>
          <div style="width:52px;height:4px;background:#c18824;margin-bottom:20px;"></div>
          <h1 style="font-size:38px;font-weight:700;line-height:1.28;margin-bottom:16px;">Synapse Flow<br>Q4 事業成長レビュー ＆ 2027年戦略提案</h1>
          <p style="font-size:16px;color:#d6e4dd;max-width:650px;line-height:1.65;">
            ARR 14.8億円を達成した成長基盤をもとに、2027年は「現場定着の高速化」と「エンタープライズ展開」でARR 24億円を目指します。
          </p>
        </div>
        <div style="display:flex;justify-content:space-between;border-top:1px solid rgba(255,255,255,0.22);padding-top:16px;font-size:12.5px;color:#cfe0d8;">
          <span>発表：経営企画・事業開発部</span>
          <span>2026年12月5日 ｜ PowerPoint ネイティブ編集対応構成</span>
        </div>
      </div>`,

      // S2: Clean Native-Editable 2-Column KPI & Chart
      `<div class="sl s-gpt">
        <div class="gp-head">
          <h2 class="gp-h2">Q4 業績ハイライト：ARR 14.8億円（前年比+164%）を達成</h2>
          <span class="mono" style="font-size:11px;color:#60726b;">02 / 05</span>
        </div>
        <div style="display:grid;grid-template-columns:1.1fr 0.9fr;gap:22px;flex:1;align-items:stretch;">
          <div class="gp-box" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-size:13px;font-weight:700;color:#1b4d3e;">四半期ARR推移（億円）</div>
            <svg viewBox="0 0 420 220" width="100%" height="212">
              <line x1="28" y1="184" x2="398" y2="184" stroke="#9db2a7" stroke-width="1.2"/>
              <rect x="52" y="116" width="54" height="68" rx="4" fill="#9cc2b2"/>
              <rect x="138" y="92" width="54" height="92" rx="4" fill="#639b86"/>
              <rect x="224" y="66" width="54" height="118" rx="4" fill="#2f705b"/>
              <rect x="310" y="34" width="54" height="150" rx="4" fill="#1b4d3e"/>
              <text x="79" y="108" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#2c443b">6.8</text>
              <text x="165" y="84" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#2c443b">9.1</text>
              <text x="251" y="58" text-anchor="middle" font-family="IBM Plex Mono" font-size="12" font-weight="700" fill="#1b4d3e">11.7</text>
              <text x="337" y="25" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" font-weight="700" fill="#b47818">14.8億</text>
              <text x="79" y="204" text-anchor="middle" font-size="11" fill="#52655e">26 Q1</text>
              <text x="165" y="204" text-anchor="middle" font-size="11" fill="#52655e">26 Q2</text>
              <text x="251" y="204" text-anchor="middle" font-size="11" fill="#52655e">26 Q3</text>
              <text x="337" y="204" text-anchor="middle" font-size="11" font-weight="700" fill="#1b4d3e">26 Q4</text>
            </svg>
            <div style="font-size:11.5px;color:#52655e;">※ PowerPoint標準棒グラフで再編集可能なデータ構造</div>
          </div>
          <div style="display:grid;gap:12px;">
            <div class="gp-box" style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;">
              <div><div style="font-size:11.5px;color:#52655e;">導入企業数</div><div style="font-size:24px;font-weight:700;color:#1b4d3e;">1,240社</div></div>
              <div style="text-align:right;font-size:12px;font-weight:700;color:#b47818;">前期比 +310社</div>
            </div>
            <div class="gp-box" style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;">
              <div><div style="font-size:11.5px;color:#52655e;">NRR（売上継続率）</div><div style="font-size:24px;font-weight:700;color:#1b4d3e;">128%</div></div>
              <div style="text-align:right;font-size:12px;color:#52655e;">既存アカウント拡張</div>
            </div>
            <div class="gp-box" style="display:flex;justify-content:space-between;align-items:center;padding:14px 18px;">
              <div><div style="font-size:11.5px;color:#52655e;">月次チャーン率</div><div style="font-size:24px;font-weight:700;color:#1b4d3e;">1.1%</div></div>
              <div style="text-align:right;font-size:12px;color:#52655e;">安定低解約を維持</div>
            </div>
            <div style="background:#eef4f0;border-radius:8px;padding:12px 15px;font-size:12px;color:#1c2824;">
              <strong>ポイント：</strong>新規獲得と既存拡大が両輪で機能。次は導入後定着のボトルネック解消が焦点。
            </div>
          </div>
        </div>
        <div class="gp-foot"><span>Synapse Flow 2026 Q4 Review</span><span>2</span></div>
      </div>`,

      // S3: Left Quantitative Bar + Right Actionable Diagnosis
      `<div class="sl s-gpt">
        <div class="gp-head">
          <h2 class="gp-h2">課題分析：現場定着まで平均42日を要する3つのボトルネック</h2>
          <span class="mono" style="font-size:11px;color:#60726b;">03 / 05</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:22px;flex:1;">
          <div class="gp-box" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:13px;font-weight:700;color:#1b4d3e;margin-bottom:14px;">定着遅延の主因別比率（計100%）</div>
              <div style="display:grid;gap:18px;">
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;"><strong>1. ツール分断・情報散在</strong><strong class="mono gp-ochre">48%</strong></div>
                  <div style="height:16px;background:#e6ede9;border-radius:4px;"><div style="width:96%;height:100%;background:#1b4d3e;border-radius:4px;"></div></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;"><strong>2. AI出力品質の属人化</strong><strong class="mono">31%</strong></div>
                  <div style="height:16px;background:#e6ede9;border-radius:4px;"><div style="width:62%;height:100%;background:#4a836f;border-radius:4px;"></div></div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;"><strong>3. 承認・セキュリティ審査待ち</strong><strong class="mono">21%</strong></div>
                  <div style="height:16px;background:#e6ede9;border-radius:4px;"><div style="width:42%;height:100%;background:#90b2a5;border-radius:4px;"></div></div>
                </div>
              </div>
            </div>
            <div style="padding-top:12px;border-top:1px solid #dbe5df;font-size:12px;color:#52655e;">
              平均定着リードタイム：<strong style="color:#1b4d3e;font-size:15px;">42日</strong>（2027年目標：14日）
            </div>
          </div>
          <div class="gp-box" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-size:13px;font-weight:700;color:#1b4d3e;margin-bottom:10px;">現場で起きている具体課題と対応方針</div>
            <div style="display:grid;gap:14px;font-size:12.5px;">
              <div style="padding-bottom:12px;border-bottom:1px solid #e6ede9;">
                <div style="font-weight:700;color:#1c2824;">検索ロス平均19分/回（ツール分断）</div>
                <div style="color:#52655e;margin-top:3px;">Slack・Notion・PDFの手動往復を、自動コネクタ連携で一掃。</div>
              </div>
              <div style="padding-bottom:12px;border-bottom:1px solid #e6ede9;">
                <div style="font-weight:700;color:#1c2824;">担当者ごとの出力ばらつき（属人化）</div>
                <div style="color:#52655e;margin-top:3px;">業種別AIスキルと統一テンプレートを製品に標準搭載。</div>
              </div>
              <div>
                <div style="font-weight:700;color:#1c2824;">情シス審査での差し戻し（承認待ち）</div>
                <div style="color:#52655e;margin-top:3px;">SSO・監査ログ・審査チェックシートをパッケージ化。</div>
              </div>
            </div>
          </div>
        </div>
        <div class="gp-foot"><span>Synapse Flow 2026 Q4 Review</span><span>3</span></div>
      </div>`,

      // S4: Horizontal Strips for High Japanese Readability
      `<div class="sl s-gpt">
        <div class="gp-head">
          <h2 class="gp-h2">2027年 3大戦略：定着短縮とエンタープライズ拡大の実行計画</h2>
          <span class="mono" style="font-size:11px;color:#60726b;">04 / 05</span>
        </div>
        <div style="display:grid;gap:14px;flex:1;">
          <div class="gp-box" style="display:grid;grid-template-columns:64px 1.2fr 0.85fr;gap:18px;align-items:center;">
            <div style="width:48px;height:48px;border-radius:8px;background:#1b4d3e;color:#fff;font-family:'IBM Plex Mono',monospace;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center;">01</div>
            <div>
              <div style="font-size:16px;font-weight:700;color:#1b4d3e;">オンボーディング自動化</div>
              <div style="font-size:12.5px;color:#4f605a;margin-top:4px;">Slack・Notion・PDFの自動同期と初期設定ウィザードを導入し、検索ロス19分を根本解消。</div>
            </div>
            <div style="border-left:1px solid #dbe5df;padding-left:16px;font-size:12px;">
              <div class="mono" style="color:#b47818;font-weight:700;">Q1–Q2 ｜ CS ＆ プロダクト</div>
              <div style="font-size:14px;font-weight:700;margin-top:4px;">定着 42日 → 14日</div>
            </div>
          </div>
          <div class="gp-box" style="display:grid;grid-template-columns:64px 1.2fr 0.85fr;gap:18px;align-items:center;">
            <div style="width:48px;height:48px;border-radius:8px;background:#2f705b;color:#fff;font-family:'IBM Plex Mono',monospace;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center;">02</div>
            <div>
              <div style="font-size:16px;font-weight:700;color:#1b4d3e;">業種別AIスキル・テンプレ標準搭載</div>
              <div style="font-size:12.5px;color:#4f605a;margin-top:4px;">プロンプト熟練度に依存せず、全メンバーが均一な高品質アウトプットを生成可能に。</div>
            </div>
            <div style="border-left:1px solid #dbe5df;padding-left:16px;font-size:12px;">
              <div class="mono" style="color:#1b4d3e;font-weight:700;">Q2–Q3 ｜ AI基盤チーム</div>
              <div style="font-size:14px;font-weight:700;margin-top:4px;">品質の完全標準化</div>
            </div>
          </div>
          <div class="gp-box" style="display:grid;grid-template-columns:64px 1.2fr 0.85fr;gap:18px;align-items:center;">
            <div style="width:48px;height:48px;border-radius:8px;background:#b47818;color:#fff;font-family:'IBM Plex Mono',monospace;font-size:18px;font-weight:700;display:flex;align-items:center;justify-content:center;">03</div>
            <div>
              <div style="font-size:16px;font-weight:700;color:#1b4d3e;">エンタープライズSSO・監査パック拡充</div>
              <div style="font-size:12.5px;color:#4f605a;margin-top:4px;">大企業向けセキュリティ・監査ログ・承認ワークフローを整備し、単価と受注率を向上。</div>
            </div>
            <div style="border-left:1px solid #dbe5df;padding-left:16px;font-size:12px;">
              <div class="mono" style="color:#1b4d3e;font-weight:700;">Q3–Q4 ｜ ENT営業部</div>
              <div style="font-size:14px;font-weight:700;margin-top:4px;">大型案件 22% → 40%</div>
            </div>
          </div>
        </div>
        <div class="gp-foot"><span>Synapse Flow 2026 Q4 Review</span><span>4</span></div>
      </div>`,

      // S5: Clean Table + Highlight Strip + 3 Approvals
      `<div class="sl s-gpt">
        <div class="gp-head">
          <h2 class="gp-h2">投資対効果（ROI 5.1倍）と本日の承認依頼事項</h2>
          <span class="mono" style="font-size:11px;color:#60726b;">05 / 05</span>
        </div>
        <div style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:22px;flex:1;">
          <div style="display:flex;flex-direction:column;gap:14px;">
            <div class="gp-box" style="background:#1b4d3e;color:#ffffff;border-color:#1b4d3e;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;text-align:center;">
              <div><div style="font-size:11px;opacity:0.8;">12ヶ月増分ARR</div><div style="font-size:24px;font-weight:700;color:#f3c669;">+¥9.2億</div></div>
              <div><div style="font-size:11px;opacity:0.8;">ROI倍率</div><div style="font-size:24px;font-weight:700;">5.1×</div></div>
              <div><div style="font-size:11px;opacity:0.8;">回収期間</div><div style="font-size:24px;font-weight:700;">4.6ヶ月</div></div>
            </div>
            <div class="gp-box" style="flex:1;">
              <div style="font-size:13px;font-weight:700;color:#1b4d3e;margin-bottom:10px;">追加投資内訳（総額 ¥1.8億円）</div>
              <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
                <tr style="border-bottom:1px solid #dbe5df;"><td style="padding:8px 4px;">プロダクト・スキル開発</td><td class="mono" style="text-align:right;font-weight:700;">¥0.9億（50%）</td></tr>
                <tr style="border-bottom:1px solid #dbe5df;"><td style="padding:8px 4px;">CSオンボーディング体制</td><td class="mono" style="text-align:right;font-weight:700;">¥0.5億（28%）</td></tr>
                <tr style="border-bottom:1px solid #dbe5df;"><td style="padding:8px 4px;">ENTマーケティング施策</td><td class="mono" style="text-align:right;font-weight:700;">¥0.4億（22%）</td></tr>
                <tr><td style="padding:9px 4px;font-weight:700;color:#1b4d3e;">2027年 目標ARR</td><td class="mono" style="text-align:right;font-weight:700;color:#b47818;">¥24.0億円</td></tr>
              </table>
            </div>
          </div>
          <div class="gp-box" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div style="font-size:13px;font-weight:700;color:#b47818;margin-bottom:14px;">本日ご承認いただきたい3事項</div>
              <div style="display:grid;gap:14px;">
                <div style="padding:12px 14px;background:#f4f7f5;border-radius:8px;">
                  <div style="font-size:11px;font-weight:700;color:#1b4d3e;">承認 1</div>
                  <div style="font-size:14px;font-weight:700;margin-top:2px;">Q1 開発予算 ¥0.9億円の執行承認</div>
                </div>
                <div style="padding:12px 14px;background:#f4f7f5;border-radius:8px;">
                  <div style="font-size:11px;font-weight:700;color:#1b4d3e;">承認 2</div>
                  <div style="font-size:14px;font-weight:700;margin-top:2px;">AIスキルチーム 3名の増員採用枠承認</div>
                </div>
                <div style="padding:12px 14px;background:#f4f7f5;border-radius:8px;">
                  <div style="font-size:11px;font-weight:700;color:#1b4d3e;">承認 3</div>
                  <div style="font-size:14px;font-weight:700;margin-top:2px;">1月パイロット導入企業 10社の選定</div>
                </div>
              </div>
            </div>
            <div style="font-size:11.5px;color:#52655e;">決議後、直ちにQ1実行プロジェクトをキックオフします。</div>
          </div>
        </div>
        <div class="gp-foot"><span>Synapse Flow 2026 Q4 Review</span><span>5</span></div>
      </div>`
    ],

    /* ----------------------------------------------------------------------
       DECK 07: GEMINI 4 ARGON / NOTEBOOKLM — インフォグラフィック図解スタイル
       ---------------------------------------------------------------------- */
    "gemini-infographic": [
      // S1: Visual Story Flow Cover
      `<div class="sl s-gem">
        <div class="gm-head">
          <span class="gm-pill">VISUAL BRIEF · NOTEBOOKLM / CANVAS</span>
          <span class="mono" style="font-size:11px;color:#6c665a;">DEC 2026</span>
        </div>
        <div style="margin-bottom:18px;">
          <h1 style="font-size:34px;font-weight:700;line-height:1.28;color:#1b3652;margin-bottom:10px;">Synapse Flow 成長ストーリー ＆ 2027年戦略図解</h1>
          <p style="font-size:14px;color:#4f565e;">現在地・課題・突破口・投資リターンを「1スライド1図解」で直感的に俯瞰するボードブリーフ</p>
        </div>
        <div style="flex:1;display:flex;align-items:center;">
          <svg viewBox="0 0 872 205" width="100%" height="200">
            <rect x="4" y="20" width="246" height="162" rx="14" fill="#ffffff" stroke="#1d4e78" stroke-width="2"/>
            <text x="26" y="50" font-size="11" font-weight="700" fill="#1d4e78">STEP 1 · 2026 Q4 実績</text>
            <text x="26" y="102" font-family="Plus Jakarta Sans" font-size="40" font-weight="800" fill="#1b3652">¥14.8億</text>
            <text x="26" y="130" font-size="12.5" font-weight="700" fill="#3f7d58">YoY +164% · 1,240社</text>
            <text x="26" y="156" font-size="11.5" fill="#5e656d">NRR 128% / チャーン 1.1%</text>

            <path d="M262 101 L298 101" stroke="#d4623b" stroke-width="3"/>
            <polygon points="304,101 292,94 292,108" fill="#d4623b"/>

            <rect x="312" y="20" width="246" height="162" rx="14" fill="#fff5ef" stroke="#d4623b" stroke-width="2"/>
            <text x="334" y="50" font-size="11" font-weight="700" fill="#d4623b">STEP 2 · 解消すべき壁</text>
            <text x="334" y="102" font-family="Plus Jakarta Sans" font-size="40" font-weight="800" fill="#d4623b">定着 42日</text>
            <text x="334" y="130" font-size="12.5" font-weight="700" fill="#1f2428">ツール分断 48% ・ 属人化 31%</text>
            <text x="334" y="156" font-size="11.5" fill="#5e656d">→ 3大施策で14日へ短縮</text>

            <path d="M570 101 L606 101" stroke="#1d4e78" stroke-width="3"/>
            <polygon points="612,101 600,94 600,108" fill="#1d4e78"/>

            <rect x="620" y="20" width="248" height="162" rx="14" fill="#1d4e78"/>
            <text x="642" y="50" font-size="11" font-weight="700" fill="#f5c969">STEP 3 · 2027年 ゴール</text>
            <text x="642" y="102" font-family="Plus Jakarta Sans" font-size="40" font-weight="800" fill="#ffffff">¥24.0億</text>
            <text x="642" y="130" font-size="12.5" font-weight="700" fill="#8ce0b3">投資¥1.8億 → 増分 +¥9.2億</text>
            <text x="642" y="156" font-size="11.5" fill="#d3e3f0">ROI 5.1倍 / 回収 4.6ヶ月</text>
          </svg>
        </div>
        <div class="gm-source">
          <span>Source Grounding: 2026 Q4 CRM実績ログ・顧客120社定着調査・FY2027財務試算モデル</span>
          <span>1 / 5</span>
        </div>
      </div>`,

      // S2: Ascending Step Infographic + Side Metric Badges
      `<div class="sl s-gem">
        <div class="gm-head">
          <div>
            <span class="gm-pill">GROWTH TRAJECTORY</span>
            <h2 class="gm-h2">4四半期連続の階段成長でARR 14.8億円へ到達</h2>
          </div>
          <span class="mono" style="font-size:12px;font-weight:700;color:#d4623b;">YoY +164%</span>
        </div>
        <div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:20px;flex:1;align-items:center;">
          <div class="gm-card" style="height:100%;display:flex;align-items:center;">
            <svg viewBox="0 0 490 250" width="100%" height="240">
              <path d="M58 175 L168 140 L278 100 L398 48" fill="none" stroke="#d4623b" stroke-width="2.5" stroke-dasharray="5 4"/>
              <polygon points="406,44 393,43 398,55" fill="#d4623b"/>
              <rect x="28" y="160" width="90" height="62" rx="8" fill="#cfe0ee"/>
              <text x="73" y="187" text-anchor="middle" font-family="IBM Plex Mono" font-size="16" font-weight="700" fill="#1b3652">¥6.8億</text>
              <text x="73" y="209" text-anchor="middle" font-size="11" fill="#4f5f70">2026 Q1</text>

              <rect x="138" y="132" width="90" height="90" rx="8" fill="#8fb5d4"/>
              <text x="183" y="164" text-anchor="middle" font-family="IBM Plex Mono" font-size="16" font-weight="700" fill="#1b3652">¥9.1億</text>
              <text x="183" y="186" text-anchor="middle" font-size="10.5" fill="#1b3652">+34% QoQ</text>
              <text x="183" y="209" text-anchor="middle" font-size="11" fill="#1b3652">2026 Q2</text>

              <rect x="248" y="96" width="90" height="126" rx="8" fill="#3a72a1"/>
              <text x="293" y="134" text-anchor="middle" font-family="IBM Plex Mono" font-size="17" font-weight="700" fill="#ffffff">¥11.7億</text>
              <text x="293" y="156" text-anchor="middle" font-size="10.5" fill="#dbeafe">+29% QoQ</text>
              <text x="293" y="209" text-anchor="middle" font-size="11" fill="#e2eef8">2026 Q3</text>

              <rect x="358" y="54" width="104" height="168" rx="8" fill="#1d4e78"/>
              <rect x="372" y="22" width="76" height="22" rx="11" fill="#d4623b"/>
              <text x="410" y="37" text-anchor="middle" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#fff">過去最高</text>
              <text x="410" y="102" text-anchor="middle" font-family="IBM Plex Mono" font-size="20" font-weight="700" fill="#ffffff">¥14.8億</text>
              <text x="410" y="126" text-anchor="middle" font-size="11" fill="#f5c969">+26% QoQ</text>
              <text x="410" y="209" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">2026 Q4</text>
            </svg>
          </div>
          <div style="display:grid;gap:12px;">
            <div class="gm-card" style="display:flex;align-items:center;gap:14px;">
              <div style="width:44px;height:44px;border-radius:10px;background:#e6f0f7;color:#1d4e78;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:18px;">🏢</div>
              <div><div style="font-size:11px;color:#6c665a;">導入企業数</div><div style="font-size:23px;font-weight:800;color:#1b3652;">1,240社 <span style="font-size:12px;color:#3f7d58;">+310</span></div></div>
            </div>
            <div class="gm-card" style="display:flex;align-items:center;gap:14px;">
              <div style="width:44px;height:44px;border-radius:10px;background:#fcece6;color:#d4623b;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:18px;">📈</div>
              <div><div style="font-size:11px;color:#6c665a;">売上継続率 NRR</div><div style="font-size:23px;font-weight:800;color:#d4623b;">128%</div></div>
            </div>
            <div class="gm-card" style="display:flex;align-items:center;gap:14px;">
              <div style="width:44px;height:44px;border-radius:10px;background:#e8f3ec;color:#3f7d58;font-weight:800;display:flex;align-items:center;justify-content:center;font-size:18px;">🛡</div>
              <div><div style="font-size:11px;color:#6c665a;">月次チャーン率</div><div style="font-size:23px;font-weight:800;color:#3f7d58;">1.1%</div></div>
            </div>
          </div>
        </div>
        <div class="gm-source">
          <span>Source: 2026 Q1–Q4 Billing Ledger / 2026年11月集計</span>
          <span>2 / 5</span>
        </div>
      </div>`,

      // S3: 42-Day Time Decomposition Funnel Infographic
      `<div class="sl s-gem">
        <div class="gm-head">
          <div>
            <span class="gm-pill" style="background:#d4623b;">BOTTLENECK MAP</span>
            <h2 class="gm-h2">定着まで「42日間」の正体：どこで時間が止まっているか</h2>
          </div>
          <span class="mono" style="font-size:12px;font-weight:700;color:#1d4e78;">TARGET: 14日</span>
        </div>
        <div class="gm-card" style="flex:1;display:flex;flex-direction:column;justify-content:space-between;">
          <svg viewBox="0 0 830 170" width="100%" height="168">
            <rect x="6" y="24" width="388" height="96" rx="10" fill="#d4623b"/>
            <text x="24" y="54" font-size="12" font-weight="700" fill="#ffe6dc">① ツール分断・情報散在（48%）</text>
            <text x="24" y="92" font-family="Plus Jakarta Sans" font-size="30" font-weight="800" fill="#ffffff">約 20日間</text>
            <text x="210" y="90" font-size="12" fill="#fff0ea">平均19分/回の検索ロス</text>

            <rect x="404" y="24" width="250" height="96" rx="10" fill="#1d4e78"/>
            <text x="420" y="54" font-size="12" font-weight="700" fill="#cde4f7">② AI品質の属人化（31%）</text>
            <text x="420" y="92" font-family="Plus Jakarta Sans" font-size="30" font-weight="800" fill="#ffffff">約 13日間</text>

            <rect x="664" y="24" width="160" height="96" rx="10" fill="#5e7688"/>
            <text x="678" y="54" font-size="11.5" font-weight="700" fill="#e2ebf0">③ 承認待ち（21%）</text>
            <text x="678" y="92" font-family="Plus Jakarta Sans" font-size="28" font-weight="800" fill="#ffffff">約 9日間</text>

            <line x1="6" y1="142" x2="824" y2="142" stroke="#1b3652" stroke-width="2"/>
            <rect x="290" y="130" width="250" height="24" rx="12" fill="#faf6ee" stroke="#1b3652" stroke-width="1.5"/>
            <text x="415" y="146" text-anchor="middle" font-size="12" font-weight="700" fill="#1b3652">合計：導入から現場定着まで 平均 42日間</text>
          </svg>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;">
            <div style="background:#fff5ef;padding:12px 14px;border-radius:8px;font-size:12px;">
              <strong style="color:#d4623b;">打ち手①（-16日短縮）</strong><br>Slack/Notion自動接続＆初期ウィザードで初日から横断検索。
            </div>
            <div style="background:#eef5fa;padding:12px 14px;border-radius:8px;font-size:12px;">
              <strong style="color:#1d4e78;">打ち手②（-8日短縮）</strong><br>検証済み業種別AIスキルを標準内蔵し手戻りを排除。
            </div>
            <div style="background:#f0f4f1;padding:12px 14px;border-radius:8px;font-size:12px;">
              <strong style="color:#3f7d58;">打ち手③（-4日短縮）</strong><br>SSO・監査ログ・情シス審査パックで承認を即通過。
            </div>
          </div>
        </div>
        <div class="gm-source">
          <span>Source: オンボーディング所要日数分解ログ（2026年Q3–Q4, n=120社）</span>
          <span>3 / 5</span>
        </div>
      </div>`,

      // S4: Temple Pillars Infographic Diagram
      `<div class="sl s-gem">
        <div class="gm-head">
          <div>
            <span class="gm-pill" style="background:#3f7d58;">2027 ARCHITECTURE</span>
            <h2 class="gm-h2">3本の戦略ピラーで「目標ARR 24億円」を支える</h2>
          </div>
          <span class="mono" style="font-size:11px;color:#6c665a;">Q1 → Q4 2027</span>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;gap:12px;">
          <div style="background:#1d4e78;color:#ffffff;border-radius:10px;padding:14px 22px;display:flex;justify-content:space-between;align-items:center;">
            <span style="font-size:13px;font-weight:700;letter-spacing:0.04em;">2027年 到達ゴール</span>
            <span style="font-size:24px;font-weight:800;color:#f5c969;">ARR 24.0億円（現行比 +9.2億円）</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:14px;flex:1;">
            <div class="gm-card" style="display:flex;flex-direction:column;justify-content:space-between;border-top:5px solid #d4623b;">
              <div>
                <div class="mono" style="font-size:11px;font-weight:700;color:#d4623b;">PILLAR 01 · Q1–Q2</div>
                <div style="font-size:17px;font-weight:700;color:#1b3652;margin:6px 0;">オンボーディング自動化</div>
                <p style="font-size:12px;color:#4f565e;line-height:1.6;">主要SaaS自動連携＋初期テンプレ自動生成で導入初週に価値実感。</p>
              </div>
              <div style="background:#fff5ef;padding:8px 10px;border-radius:6px;font-size:12px;font-weight:700;color:#d4623b;">定着 42日 → 14日（CS/PdM）</div>
            </div>
            <div class="gm-card" style="display:flex;flex-direction:column;justify-content:space-between;border-top:5px solid #1d4e78;">
              <div>
                <div class="mono" style="font-size:11px;font-weight:700;color:#1d4e78;">PILLAR 02 · Q2–Q3</div>
                <div style="font-size:17px;font-weight:700;color:#1b3652;margin:6px 0;">業種別AIスキル標準化</div>
                <p style="font-size:12px;color:#4f565e;line-height:1.6;">営業・企画・法務の標準SKILLを搭載し、プロンプト属人化を解消。</p>
              </div>
              <div style="background:#eef5fa;padding:8px 10px;border-radius:6px;font-size:12px;font-weight:700;color:#1d4e78;">出力品質均一化（AI基盤）</div>
            </div>
            <div class="gm-card" style="display:flex;flex-direction:column;justify-content:space-between;border-top:5px solid #3f7d58;">
              <div>
                <div class="mono" style="font-size:11px;font-weight:700;color:#3f7d58;">PILLAR 03 · Q3–Q4</div>
                <div style="font-size:17px;font-weight:700;color:#1b3652;margin:6px 0;">ENT SSO・監査パック</div>
                <p style="font-size:12px;color:#4f565e;line-height:1.6;">大企業向け権限管理・監査ログ・審査キットで大型受注を拡大。</p>
              </div>
              <div style="background:#e8f3ec;padding:8px 10px;border-radius:6px;font-size:12px;font-weight:700;color:#3f7d58;">大型比率 22%→40%（ENT営業）</div>
            </div>
          </div>
        </div>
        <div class="gm-source">
          <span>Source: 2027年事業計画ドラフト v2.4</span>
          <span>4 / 5</span>
        </div>
      </div>`,

      // S5: Visual Investment vs Return Comparison + Approval Steps
      `<div class="sl s-gem">
        <div class="gm-head">
          <div>
            <span class="gm-pill" style="background:#d4623b;">ROI &amp; DECISION</span>
            <h2 class="gm-h2">投資¥1.8億 → 増分ARR +¥9.2億（ROI 5.1倍）と承認事項</h2>
          </div>
          <span class="mono" style="font-size:12px;font-weight:700;color:#3f7d58;">回収 4.6ヶ月</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;flex:1;">
          <div class="gm-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-size:13px;font-weight:700;color:#1b3652;">投資 vs リターン視覚対比</div>
            <svg viewBox="0 0 380 185" width="100%" height="182">
              <circle cx="88" cy="112" r="38" fill="#d4623b"/>
              <text x="88" y="108" text-anchor="middle" font-family="IBM Plex Mono" font-size="14" font-weight="700" fill="#fff">¥1.8億</text>
              <text x="88" y="126" text-anchor="middle" font-size="10" fill="#ffe7de">追加投資</text>
              <path d="M138 112 L182 112" stroke="#1b3652" stroke-width="2.5"/>
              <polygon points="190,112 178,105 178,119" fill="#1b3652"/>
              <text x="160" y="98" text-anchor="middle" font-family="IBM Plex Mono" font-size="13" font-weight="700" fill="#d4623b">5.1×</text>
              <circle cx="282" cy="94" r="76" fill="#1d4e78"/>
              <text x="282" y="88" text-anchor="middle" font-family="IBM Plex Mono" font-size="22" font-weight="700" fill="#f5c969">+¥9.2億</text>
              <text x="282" y="112" text-anchor="middle" font-size="11.5" fill="#ffffff">12ヶ月増分ARR</text>
              <text x="282" y="132" text-anchor="middle" font-size="10.5" fill="#c7dff2">目標総額 ¥24.0億</text>
            </svg>
            <div style="font-size:11.5px;color:#5e656d;">投資内訳：開発 ¥0.9億 ／ CS ¥0.5億 ／ マーケ ¥0.4億</div>
          </div>
          <div class="gm-card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div style="font-size:13px;font-weight:700;color:#d4623b;">本日決議いただきたい3ステップ</div>
            <div style="display:grid;gap:12px;">
              <div style="display:flex;gap:12px;align-items:center;padding:10px 12px;background:#faf6ee;border-radius:8px;">
                <span style="width:28px;height:28px;border-radius:50%;background:#1d4e78;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:12px;">1</span>
                <div style="font-size:13.5px;font-weight:700;">Q1 開発予算 ¥0.9億円の執行承認</div>
              </div>
              <div style="display:flex;gap:12px;align-items:center;padding:10px 12px;background:#faf6ee;border-radius:8px;">
                <span style="width:28px;height:28px;border-radius:50%;background:#1d4e78;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:12px;">2</span>
                <div style="font-size:13.5px;font-weight:700;">AIスキルチーム 3名の増員承認</div>
              </div>
              <div style="display:flex;gap:12px;align-items:center;padding:10px 12px;background:#faf6ee;border-radius:8px;">
                <span style="width:28px;height:28px;border-radius:50%;background:#d4623b;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:12px;">3</span>
                <div style="font-size:13.5px;font-weight:700;">1月パイロット導入 10社の選定</div>
              </div>
            </div>
            <div style="font-size:11.5px;color:#3f7d58;font-weight:600;">✓ 承認と同時に1月パイロット展開へ移行</div>
          </div>
        </div>
        <div class="gm-source">
          <span>Source: FY2027 ROI Simulation Sheet (Conservative Case)</span>
          <span>5 / 5</span>
        </div>
      </div>`
    ],

    /* ----------------------------------------------------------------------
       DECK 08: SLIDEV / MARP — エンジニア・技術発表スタイル
       ---------------------------------------------------------------------- */
    "slidev-marp": [
      // S1: Markdown / Terminal Cover
      `<div class="sl s-dev is-cover">
        <div style="display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#8b949e;margin-bottom:28px;">
          <span>synapse-flow / docs / q4-2026-review.md</span>
          <span style="color:#56d364;">● branch: strategy/fy2027</span>
        </div>
        <div style="display:grid;grid-template-columns:1.2fr 0.8fr;gap:32px;flex:1;align-items:center;">
          <div>
            <div style="font-family:'IBM Plex Mono',monospace;font-size:12px;color:#79c0ff;margin-bottom:10px;"># Q4 REVIEW &amp; 2027 ARCHITECTURE</div>
            <h1 style="font-size:38px;font-weight:800;line-height:1.22;letter-spacing:-0.025em;margin-bottom:16px;">Synapse Flow<br>ARR ¥14.8B → ¥24.0B</h1>
            <p style="font-size:14px;color:#9ca3af;line-height:1.7;">
              オンボーディング自動化・業種別AIスキル内蔵・ENT監査パックの3本柱で、現場定着42日を14日へ短縮する2027年計画。
            </p>
          </div>
          <div class="dv-code" style="border:1px solid #30363d;background:#0d1117;"><span class="dv-com">---</span>
<span class="dv-kw">deck</span>: <span class="dv-str">synapse-q4-2026</span>
<span class="dv-kw">arr_q4</span>: <span class="dv-num">14.8e8</span>   <span class="dv-ok"># +164% YoY</span>
<span class="dv-kw">accounts</span>: <span class="dv-num">1240</span>
<span class="dv-kw">nrr</span>: <span class="dv-str">"128%"</span>
<span class="dv-kw">target_2027</span>: <span class="dv-num">24.0e8</span>
<span class="dv-kw">roi</span>: <span class="dv-str">"5.1x (4.6mo)"</span>
<span class="dv-com">---</span></div>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#8b949e;border-top:1px solid #30363d;padding-top:12px;">
          <span>Built with Slidev / Markdown · Git-versioned Deck</span>
          <span>slide 1 / 5</span>
        </div>
      </div>`,

      // S2: CLI Metrics Log + High-Contrast Benchmark Bars
      `<div class="sl s-dev">
        <div class="dv-head">
          <div>
            <div class="dv-path">## 01. q4_metrics.log</div>
            <h2 class="dv-h2">Q4 業績メトリクス：ARR 14.8億円・YoY +164%</h2>
          </div>
          <span class="mono" style="font-size:11px;padding:3px 8px;background:#e0f2fe;color:#0369a1;border-radius:4px;">STATUS: EXCEEDED</span>
        </div>
        <div style="display:grid;grid-template-columns:0.95fr 1.05fr;gap:22px;flex:1;align-items:center;">
          <div class="dv-code"><span class="dv-com">$ synapse metrics --quarter 2026-Q4</span>

<span class="dv-kw">ARR</span>           <span class="dv-num">¥14.8億</span>   <span class="dv-ok">(+164% YoY)</span>
<span class="dv-kw">ACCOUNTS</span>      <span class="dv-num">1,240社</span>   <span class="dv-ok">(+310 QoQ)</span>
<span class="dv-kw">NRR</span>           <span class="dv-num">128.0%</span>    <span class="dv-ok">[PASS &gt;120%]</span>
<span class="dv-kw">CHURN_MONTHLY</span> <span class="dv-num">1.1%</span>      <span class="dv-ok">[PASS &lt;1.5%]</span>
<span class="dv-kw">ADOPTION_P50</span>  <span class="dv-num">42 days</span>   <span style="color:#f85149;">[BOTTLENECK]</span></div>
          <div style="display:grid;gap:14px;">
            <div style="font-family:'IBM Plex Mono',monospace;font-size:11.5px;font-weight:600;color:#475569;">QUARTERLY ARR BENCHMARK (億円)</div>
            <div style="display:grid;gap:12px;">
              <div>
                <div style="display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:12px;margin-bottom:4px;"><span>2026-Q1</span><strong>6.8億</strong></div>
                <div style="height:20px;background:#e2e8f0;border-radius:4px;"><div style="width:46%;height:100%;background:#64748b;border-radius:4px;"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:12px;margin-bottom:4px;"><span>2026-Q2</span><strong>9.1億</strong></div>
                <div style="height:20px;background:#e2e8f0;border-radius:4px;"><div style="width:61%;height:100%;background:#475569;border-radius:4px;"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:12px;margin-bottom:4px;"><span>2026-Q3</span><strong>11.7億</strong></div>
                <div style="height:20px;background:#e2e8f0;border-radius:4px;"><div style="width:79%;height:100%;background:#0284c7;border-radius:4px;"></div></div>
              </div>
              <div>
                <div style="display:flex;justify-content:space-between;font-family:'IBM Plex Mono',monospace;font-size:12px;margin-bottom:4px;"><strong>2026-Q4</strong><strong style="color:#0284c7;">14.8億 (+164%)</strong></div>
                <div style="height:20px;background:#e2e8f0;border-radius:4px;"><div style="width:100%;height:100%;background:#161b22;border-radius:4px;"></div></div>
              </div>
            </div>
          </div>
        </div>
        <div class="dv-foot"><span>synapse-flow/q4-2026-review.md</span><span>2 / 5</span></div>
      </div>`,

      // S3: Distributed Tracing Style Bottleneck Span View
      `<div class="sl s-dev">
        <div class="dv-head">
          <div>
            <div class="dv-path">## 02. adoption_trace.span</div>
            <h2 class="dv-h2">定着42日の遅延プロファイル（分散トレース形式）</h2>
          </div>
          <span class="mono" style="font-size:11px;padding:3px 8px;background:#fee2e2;color:#b91c1c;border-radius:4px;">TOTAL: 42.0 DAYS</span>
        </div>
        <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;">
          <div style="background:#161b22;color:#e6edf3;border-radius:10px;padding:18px 20px;font-family:'IBM Plex Mono',monospace;">
            <div style="display:flex;justify-content:space-between;font-size:10.5px;color:#8b949e;padding-bottom:10px;border-bottom:1px solid #30363d;margin-bottom:14px;">
              <span>SPAN / BOTTLENECK CAUSE</span>
              <span>0d ──────────── 14d (TARGET) ──────────── 28d ──────────── 42d</span>
            </div>
            <div style="display:grid;gap:14px;font-size:11.5px;">
              <div style="display:grid;grid-template-columns:240px 1fr;gap:12px;align-items:center;">
                <span><strong style="color:#ff7b72;">[48%]</strong> tool.fragmentation</span>
                <div style="background:#21262d;height:22px;border-radius:4px;position:relative;">
                  <div style="position:absolute;left:0%;width:48%;height:100%;background:#f85149;border-radius:4px;display:flex;align-items:center;padding-left:8px;font-size:10.5px;color:#fff;font-weight:700;">20.2d (検索ロス 19m/回)</div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:240px 1fr;gap:12px;align-items:center;">
                <span><strong style="color:#ffa657;">[31%]</strong> ai.prompt_variance</span>
                <div style="background:#21262d;height:22px;border-radius:4px;position:relative;">
                  <div style="position:absolute;left:48%;width:31%;height:100%;background:#d29922;border-radius:4px;display:flex;align-items:center;padding-left:8px;font-size:10.5px;color:#161b22;font-weight:700;">13.0d (出力属人化)</div>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:240px 1fr;gap:12px;align-items:center;">
                <span><strong style="color:#79c0ff;">[21%]</strong> sec.approval_queue</span>
                <div style="background:#21262d;height:22px;border-radius:4px;position:relative;">
                  <div style="position:absolute;left:79%;width:21%;height:100%;background:#388bfd;border-radius:4px;display:flex;align-items:center;padding-left:8px;font-size:10.5px;color:#fff;font-weight:700;">8.8d (審査待ち)</div>
                </div>
              </div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;font-size:12px;">
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;"><strong>Root Cause 1:</strong> Slack/Notion/PDFのAPI未統合</div>
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;"><strong>Root Cause 2:</strong> 共有SKILL.md・評価基準の欠如</div>
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:6px;background:#fff;"><strong>Root Cause 3:</strong> SSO/監査証跡の手動提出コスト</div>
          </div>
        </div>
        <div class="dv-foot"><span>target_p50: 14.0 days (-66.7%)</span><span>3 / 5</span></div>
      </div>`,

      // S4: YAML Strategy Spec + Pipeline SVG
      `<div class="sl s-dev">
        <div class="dv-head">
          <div>
            <div class="dv-path">## 03. roadmap_2027.yaml</div>
            <h2 class="dv-h2">2027年 3大戦略：仕様定義 ＆ 実行パイプライン</h2>
          </div>
          <span class="mono" style="font-size:11px;color:#0284c7;">v2027.0-rc1</span>
        </div>
        <div style="display:grid;grid-template-columns:1.08fr 0.92fr;gap:20px;flex:1;align-items:center;">
          <div class="dv-code"><span class="dv-kw">pillars</span>:
  - <span class="dv-kw">id</span>: <span class="dv-str">P1_AUTO_ONBOARDING</span>
    <span class="dv-kw">window</span>: <span class="dv-str">"Q1–Q2"</span>  <span class="dv-com"># CS &amp; Product</span>
    <span class="dv-kw">target</span>: <span class="dv-ok">"adoption 42d -&gt; 14d"</span>

  - <span class="dv-kw">id</span>: <span class="dv-str">P2_VERTICAL_AI_SKILLS</span>
    <span class="dv-kw">window</span>: <span class="dv-str">"Q2–Q3"</span>  <span class="dv-com"># AI Platform</span>
    <span class="dv-kw">target</span>: <span class="dv-ok">"standardized quality"</span>

  - <span class="dv-kw">id</span>: <span class="dv-str">P3_ENTERPRISE_AUDIT</span>
    <span class="dv-kw">window</span>: <span class="dv-str">"Q3–Q4"</span>  <span class="dv-com"># ENT Sales</span>
    <span class="dv-kw">target</span>: <span class="dv-ok">"ent_ratio 22% -&gt; 40%"</span></div>
          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:16px;">
            <div class="mono" style="font-size:11px;color:#64748b;margin-bottom:10px;">SYSTEM VALUE PIPELINE</div>
            <svg viewBox="0 0 360 230" width="100%" height="220">
              <rect x="16" y="10" width="328" height="46" rx="6" fill="#e0f2fe" stroke="#0284c7"/>
              <text x="32" y="30" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#0369a1">01. Auto Connectors (Q1–Q2)</text>
              <text x="32" y="47" font-size="11" fill="#334155">Slack / Notion / PDF 自動同期 → 定着14日</text>
              <line x1="180" y1="56" x2="180" y2="76" stroke="#64748b" stroke-width="2"/>
              <polygon points="180,82 174,73 186,73" fill="#64748b"/>

              <rect x="16" y="84" width="328" height="46" rx="6" fill="#f1f5f9" stroke="#334155"/>
              <text x="32" y="104" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#0f172a">02. Built-in SKILL Engine (Q2–Q3)</text>
              <text x="32" y="121" font-size="11" fill="#334155">業種別SKILL＆規律テンプレ → 品質均一化</text>
              <line x1="180" y1="130" x2="180" y2="150" stroke="#64748b" stroke-width="2"/>
              <polygon points="180,156 174,147 186,147" fill="#64748b"/>

              <rect x="16" y="158" width="328" height="54" rx="6" fill="#161b22"/>
              <text x="32" y="180" font-family="IBM Plex Mono" font-size="11" font-weight="700" fill="#56d364">03. ENT SSO &amp; Audit Pack (Q3–Q4)</text>
              <text x="32" y="199" font-size="11.5" fill="#e6edf3">大型案件比率 40% → ARR ¥24.0億円</text>
            </svg>
          </div>
        </div>
        <div class="dv-foot"><span>git tag: fy2027-plan</span><span>4 / 5</span></div>
      </div>`,

      // S5: Verifiable ROI Console + PR Checklist Approvals
      `<div class="sl s-dev">
        <div class="dv-head">
          <div>
            <div class="dv-path">## 04. roi_decision.sh</div>
            <h2 class="dv-h2">ROI 試算検証（5.1×）＆ 本日の承認チェックリスト</h2>
          </div>
          <span class="mono" style="font-size:11px;padding:3px 8px;background:#dcfce7;color:#166534;border-radius:4px;">READY TO MERGE</span>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;flex:1;align-items:center;">
          <div class="dv-code" style="padding:20px 22px;line-height:1.78;"><span class="dv-com"># Investment Breakdown</span>
<span class="dv-kw">budget_dev</span>    = <span class="dv-num">0.9</span>  <span class="dv-com"># 億円</span>
<span class="dv-kw">budget_cs</span>     = <span class="dv-num">0.5</span>  <span class="dv-com"># 億円</span>
<span class="dv-kw">budget_mkt</span>    = <span class="dv-num">0.4</span>  <span class="dv-com"># 億円</span>
<span class="dv-kw">total_invest</span>  = <span class="dv-num">1.8</span>  <span class="dv-com"># 億円</span>

<span class="dv-com"># 12-Month Forecast</span>
<span class="dv-kw">delta_arr</span>     = <span class="dv-ok">+9.2</span> <span class="dv-com"># 億円</span>
<span class="dv-kw">target_arr</span>    = <span class="dv-ok">24.0</span> <span class="dv-com"># 億円</span>
<span class="dv-kw">roi_multiple</span>  = <span class="dv-ok">5.1x</span>
<span class="dv-kw">payback</span>       = <span class="dv-str">"4.6 months"</span></div>
          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between;">
            <div>
              <div class="mono" style="font-size:11.5px;font-weight:700;color:#0284c7;margin-bottom:14px;">BOARD APPROVAL CHECKLIST</div>
              <div style="display:grid;gap:14px;font-size:13px;">
                <div style="display:flex;gap:10px;align-items:flex-start;padding-bottom:12px;border-bottom:1px solid #f1f5f9;">
                  <span class="mono" style="color:#0284c7;font-weight:700;">[ ]</span>
                  <div><strong>Q1 開発予算 ¥0.9億円の執行承認</strong><div style="font-size:11px;color:#64748b;">owner: VP Eng · due: Dec 2026</div></div>
                </div>
                <div style="display:flex;gap:10px;align-items:flex-start;padding-bottom:12px;border-bottom:1px solid #f1f5f9;">
                  <span class="mono" style="color:#0284c7;font-weight:700;">[ ]</span>
                  <div><strong>AIスキル基盤チーム 3名の増員承認</strong><div style="font-size:11px;color:#64748b;">owner: HR / AI Lead · due: Q1 2027</div></div>
                </div>
                <div style="display:flex;gap:10px;align-items:flex-start;">
                  <span class="mono" style="color:#0284c7;font-weight:700;">[ ]</span>
                  <div><strong>1月パイロット導入 10社の選定</strong><div style="font-size:11px;color:#64748b;">owner: CS Director · due: Jan 2027</div></div>
                </div>
              </div>
            </div>
            <div class="mono" style="font-size:11px;color:#166534;background:#f0fdf4;padding:8px 10px;border-radius:5px;">$ approve --all &amp;&amp; start --pilot 2027-01</div>
          </div>
        </div>
        <div class="dv-foot"><span>EOF · Thank you for reviewing</span><span>5 / 5</span></div>
      </div>`
    ]
  };

  window.AISlideData = window.AISlideData || {};
  window.AISlideData.SLIDES_HTML = Object.assign(window.AISlideData.SLIDES_HTML || {}, SLIDES_2);
})();
