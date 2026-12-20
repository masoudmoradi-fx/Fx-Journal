"use strict";
"use strict";
const { useState, useEffect, useMemo, useRef } = React;
const UI_PATCH_CSS = "/* ===================================================================\n   v12 — animated intro, pro login, breathing room, per-page identity\n   =================================================================== */\n\n/* ---- Intro: price line + glowing dot drives to the logo ---- */\n.sp-chart { position: absolute; left: 0; right: 0; top: 50%; width: 100%; max-width: 720px; margin: 0 auto; height: auto; transform: translateY(-50%); pointer-events: none; overflow: visible; }\n.sp-line { fill: none; stroke: url(#spg); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: spDraw 1.5s cubic-bezier(.45,0,.2,1) .15s forwards; }\n@keyframes spDraw { to { stroke-dashoffset: 0; } }\n.sp-c { fill: rgba(138,92,246,.13); transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0); animation: spRise .7s cubic-bezier(.16,1,.3,1) var(--d) forwards; }\n@keyframes spRise { to { transform: scaleY(1); } }\n.sp-dot { opacity: 0; animation: spDot 1.65s linear .15s both; }\n@keyframes spDot { 0% { opacity: 0; } 2% { opacity: 1; } 92% { opacity: 1; } 100% { opacity: 0; } }\n.sp-ping { transform-box: fill-box; transform-origin: center; opacity: 0; animation: spPing 1s cubic-bezier(.2,.8,.2,1) 1.5s both; }\n@keyframes spPing { 0% { opacity: .9; transform: scale(1); } 100% { opacity: 0; transform: scale(16); } }\n\n/* ---- Login: brand hero, moving market backdrop, glass card, tabs ---- */\n.lg-bg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; opacity: .55; }\n.lg-bar { fill: rgba(138,92,246,.10); transform-box: fill-box; transform-origin: 50% 100%; animation: lgBar 6s ease-in-out var(--d) infinite; }\n@keyframes lgBar { 0%, 100% { transform: scaleY(1); } 50% { transform: scaleY(.8); } }\n.lg-bgline { fill: none; stroke: url(#lgbg); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: lgDraw 9s ease-in-out infinite; }\n@keyframes lgDraw { 0% { stroke-dashoffset: 1; opacity: 1; } 55% { stroke-dashoffset: 0; opacity: 1; } 85% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }\n.lg-hero { display: flex; flex-direction: column; align-items: center; text-align: center; margin: 4px 0 22px; opacity: 0; transform: translateY(-16px); transition: opacity .8s ease .05s, transform .9s cubic-bezier(.16,1,.3,1) .05s; }\n.lg-root.on .lg-hero { opacity: 1; transform: none; }\n.lg-logo { filter: drop-shadow(0 16px 30px rgba(120,90,255,.42)); animation: lgFloat 5s ease-in-out infinite; }\n.lg-logo .tm-b { transform-box: fill-box; transform-origin: 50% 100%; animation: btBar 2.6s ease-in-out infinite; }\n.lg-logo .tm-b2 { animation-delay: .15s; } .lg-logo .tm-b3 { animation-delay: .3s; }\n@keyframes lgFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }\n.lg-name { margin-top: 14px; font: 700 34px/1 Poppins, Inter, system-ui, sans-serif; letter-spacing: -.01em; color: #fff; direction: ltr; }\n.lg-name i { font-style: normal; color: #FFAA28; }\n.lg-tag { margin-top: 9px; font-size: 14px; color: rgba(255,255,255,.62); }\n.lg-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 16px; }\n.lg-chips span { padding: 6px 13px; border-radius: 99px; background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.12); font-size: 11.5px; color: rgba(255,255,255,.78); }\n@media (max-height: 780px) { .lg-chips { display: none; } .lg-hero { margin-bottom: 14px; } .lg-name { font-size: 30px; } }\n\n.au-card { background: linear-gradient(160deg, rgba(255,255,255,.11), rgba(255,255,255,.04)); color: #eef1f7; border: 1px solid rgba(255,255,255,.14); -webkit-backdrop-filter: blur(22px) saturate(160%); backdrop-filter: blur(22px) saturate(160%); box-shadow: 0 30px 80px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.14); }\n.au-sub { color: rgba(255,255,255,.58); }\n.au-field label { color: rgba(255,255,255,.72); }\n.au-field input { background: rgba(255,255,255,.06); border-color: rgba(255,255,255,.16); color: #fff; }\n.au-field input:focus { background: rgba(255,255,255,.1); border-color: var(--lamp); box-shadow: 0 0 0 4px color-mix(in srgb, var(--lamp) 20%, transparent); }\n.au-field input::placeholder { color: rgba(255,255,255,.35); }\n.au-pw button { color: #fff; }\n.au-opts, .au-switch, .au-accept { color: rgba(255,255,255,.62); }\n.au-check input, .au-accept input { accent-color: var(--lamp); }\n.au-card a, .au-accept a { color: var(--lamp); }\n.au-forgot { background: rgba(255,255,255,.06); color: rgba(255,255,255,.75); }\n.au-forgot button { border-color: var(--lamp); color: var(--lamp); }\n.au-err { color: #ff8a8a; }\n.au-btn { background: linear-gradient(135deg, #3A6EFF, #8A5CF6 55%, #FFAA28); color: #fff; box-shadow: 0 12px 28px rgba(120,90,255,.35); }\n.au-note { border-top-color: rgba(255,255,255,.08); color: rgba(255,255,255,.45); }\n.au-note a { color: rgba(255,255,255,.7) !important; }\n.au-tabs { position: relative; display: grid; grid-template-columns: 1fr 1fr; margin: 20px 26px 4px; padding: 4px; border-radius: 14px; background: rgba(255,255,255,.07); }\n.au-tab-ind { position: absolute; top: 4px; bottom: 4px; inset-inline-start: 4px; width: calc(50% - 4px); border-radius: 11px; background: rgba(255,255,255,.15); box-shadow: 0 4px 14px rgba(0,0,0,.25); transition: transform .45s cubic-bezier(.16,1,.3,1); }\n.au-tab-ind.r { transform: translateX(100%); }\nhtml[dir=\"rtl\"] .au-tab-ind.r { transform: translateX(-100%); }\n.au-tabs button { position: relative; z-index: 1; border: 0; background: none; color: rgba(255,255,255,.6); padding: 10px 4px; font: 700 13px/1.2 var(--ui-font); cursor: pointer; transition: color .25s; }\n.au-tabs button.on { color: #fff; }\n.au-meter { display: flex; gap: 5px; margin: -4px 0 12px; }\n.au-meter i { flex: 1; height: 4px; border-radius: 4px; background: rgba(255,255,255,.12); transition: background .3s; }\n.au-meter.s1 i:nth-child(-n+1) { background: #ff6b6b; }\n.au-meter.s2 i:nth-child(-n+2) { background: #ffb347; }\n.au-meter.s3 i { background: #4ce0a0; }\n\n/* ---- Breathing room between cards ---- */\n.ui-app .page-fade .glass-effect:not(.kpi-card):not(.stat-card):not(.kpi-hero):not(.rt-list):not(.qlog) { padding: 22px !important; margin: 0 0 24px !important; }\n.ui-app .page-fade .ss-grid { gap: 24px !important; }\n.ui-app .page-fade > div { margin-bottom: 20px; }\n.ui-app .page-fade .slide .glass-effect > .sec-h:first-child { margin-bottom: 16px; }\n.slide { padding: 8px 18px 44px; }\n.sh { padding: 14px 2px 24px; }\n.kpi-board { gap: 26px; margin-bottom: 32px; }\n.kpi-scroll { gap: 16px; }\n.rt { margin-top: 12px; margin-bottom: 28px; }\n.cc-grid { gap: 16px; }\n.td-card { margin: 0 0 22px; }\n.mm-body { gap: 20px; }\n.tf-body { gap: 16px; }\n.ui-app .stat-card { padding: 16px !important; }\n\n/* ---- Each page has its own identity colour and glow ---- */\n.page-fade { position: relative; --pg: var(--accent-color); }\n.page-fade[data-page=\"1\"] { --pg: #5BB0E8; }\n.page-fade[data-page=\"3\"] { --pg: #6FCF97; }\n.page-fade[data-page=\"4\"] { --pg: #A87FD6; }\n.page-fade::before { content: ''; position: absolute; left: -16px; right: -16px; top: -10px; height: 280px; z-index: -1; pointer-events: none; background: radial-gradient(70% 100% at 50% 0%, color-mix(in srgb, var(--pg) 28%, transparent), transparent 75%); }\n.sh h2 { background: linear-gradient(90deg, var(--fx-text) 30%, color-mix(in srgb, var(--pg) 78%, var(--fx-text))); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }\n.ui-app .subnav button.act svg { color: var(--pg); }\n.ui-app .subnav button.act::after, .dots i.on { background: var(--pg); }\n.ui-app .sec-link::after { color: var(--pg); }\n\n/* ===================================================================\n   v14 — compact cards (charts keep their size), history header, login\n   =================================================================== */\n\n/* Overview */\n.ui-app .kpi-hero.glass-effect { min-height: clamp(260px, 32vh, 310px) !important; }\n.kh-big { font-size: clamp(30px, 9vw, 40px) !important; margin-top: 8px !important; }\n.kh-chart { margin-bottom: -22px; }\n.kpi-board { gap: 12px !important; margin-bottom: 18px !important; }\n.kpi-scroll { gap: 10px !important; }\n.kpi-scroll > .kpi-card { flex: 0 0 min(150px, 44vw) !important; min-height: 138px !important; padding: 11px !important; }\n.kpi-scroll > .kpi-card:nth-child(6), .kpi-scroll > .kpi-card:nth-child(8) { display: none !important; }\n\n/* Analysis / Weeks: the bars stay as they are; the space above and below them shrinks */\n.ui-app .page-fade .pager .slide .glass-effect:not(.kpi-card):not(.stat-card):not(.kpi-hero):not(.rt-list):not(.qlog) { padding: 15px !important; margin-bottom: 14px !important; }\n.pager .slide > .ss-grid + .ss-grid { margin-top: 14px !important; }\n.pager .slide .sec-h { margin: 0 0 6px !important; }\n.pager .slide [style*=\"margin-bottom: 28px\"] { margin-bottom: 6px !important; }\n.pager .slide [style*=\"margin-top: 22px\"] { margin-top: 6px !important; }\n.pager .slide [style*=\"padding: 12px 2px\"] { padding: 6px 2px !important; }\n.pager .slide [style*=\"margin-top: -4px\"] { font-size: 12px !important; margin-bottom: 6px !important; line-height: 1.5 !important; }\n.pager .slide .glass-effect:has([style*=\"minmax(200px, 1fr)\"]) [style*=\"margin-top: -4px\"] { display: none !important; }\n.pager .slide .glass-soft { padding: 8px 11px !important; }\n.pager .slide [style*=\"minmax(260px, 1fr)\"], .pager .slide [style*=\"minmax(200px, 1fr)\"] { gap: 8px !important; }\n.pager .slide [style*=\"minmax(200px, 1fr)\"] { grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)) !important; margin-top: 8px !important; }\n.page-fade[data-page=\"3\"] .stat-card { min-height: 78px !important; padding: 10px !important; }\n.page-fade[data-page=\"3\"] .stat-card div[style*=\"font-size: 21px\"] { font-size: 16px !important; margin-top: 3px !important; }\n\n/* Matrix */\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(1) table td { padding: 8px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(1) table th { padding: 7px 8px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(1) table [style*=\"font-size: 14px\"] { font-size: 11px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(1) table [style*=\"font-size: 13.5px\"] { font-size: 12px !important; }\n\n/* History: the header block (title, buttons, search, filters, dates) is ~35% shorter; the list is taller */\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect { padding: 12px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(1) { margin-bottom: 0 !important; gap: 8px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(1) button { padding: 6px 11px !important; font-size: 12px !important; border-radius: 9px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(2) { margin: 8px 0 8px !important; gap: 6px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(2) input { padding: 7px 12px !important; min-width: 0 !important; height: 38px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(2) button { padding: 5px 11px !important; font-size: 12px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(3) { margin-bottom: 8px !important; gap: 8px !important; flex-wrap: nowrap !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(3) > div { flex: 1; min-width: 0; gap: 4px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .glass-effect > div:nth-child(3) input { width: 100% !important; min-width: 0 !important; height: 32px !important; padding: 3px 7px !important; font-size: 12px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) [style*=\"max-height: 560px\"] { max-height: none !important; overflow: visible !important; gap: 8px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .trade-item { padding: 8px 11px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .trade-item [style*=\"margin-bottom: 8px\"] { margin-bottom: 5px !important; }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .trade-item [style*=\"padding-top: 8px\"] { padding-top: 5px !important; }\n\n/* ---------------- Login / sign-up (from the reference design) ---------------- */\n.lg-root.lg2 { --caramel: #B88A6A; --espresso: #8B5E3C; --espresso-dark: #6E472B; --text-main: #231710; --text-muted: #7a6252; --card-bg: rgba(255,250,245,.58); --card-border: rgba(255,255,255,.72); --input-bg: rgba(255,255,255,.55); --input-focus-bg: rgba(255,255,255,.92); --input-border: rgba(139,94,60,.16); --track: rgba(139,94,60,.15); --lamp: #8B5E3C; color: var(--text-main);\n  background: radial-gradient(circle at 18% 22%, #f4e6d8 0%, transparent 45%), radial-gradient(circle at 82% 78%, #b88a6a 0%, transparent 50%), linear-gradient(135deg, #e8d5c4 0%, #d6b296 52%, #c29572 100%); }\n.lg2-bg { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 0; }\n.lg2-grid { position: absolute; inset: 0; background-image: radial-gradient(rgba(110,71,43,.22) 1.2px, transparent 1.2px); background-size: 26px 26px; -webkit-mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,.9) 0%, rgba(0,0,0,.2) 55%, transparent 82%); mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,.9) 0%, rgba(0,0,0,.2) 55%, transparent 82%); }\n.lg2-halo { position: absolute; left: 50%; top: 50%; width: 560px; height: 560px; margin: -280px 0 0 -280px; border-radius: 50%; background: radial-gradient(circle, rgba(255,232,210,.55) 0%, rgba(184,138,106,.22) 45%, transparent 72%); filter: blur(18px); }\n.lg2-ring { position: absolute; left: 50%; top: 50%; border-radius: 50%; border: 1px solid rgba(139,94,60,.16); }\n.lg2-ring.r1 { width: 500px; height: 500px; margin: -250px 0 0 -250px; border-style: dashed; border-color: rgba(139,94,60,.2); animation: lg2Spin 55s linear infinite; }\n.lg2-ring.r2 { width: 640px; height: 640px; margin: -320px 0 0 -320px; border-color: rgba(255,248,240,.35); box-shadow: inset 0 0 40px rgba(255,255,255,.15); }\n@keyframes lg2Spin { to { transform: rotate(360deg); } }\n.lg2-orb { position: absolute; border-radius: 50%; background: radial-gradient(circle at 32% 28%, #fff7f0 0%, #e7c7ad 28%, #b88a6a 68%, #8b5e3c 100%); box-shadow: 0 28px 55px rgba(94,58,36,.25), inset -10px -12px 24px rgba(102,62,34,.28), inset 10px 10px 22px rgba(255,255,255,.65); animation: lg2Float 9s ease-in-out infinite; }\n.lg2-orb.o1 { width: 118px; height: 118px; top: 16%; left: 10%; }\n.lg2-orb.o2 { width: 165px; height: 165px; bottom: 8%; right: 12%; animation-delay: -3s; }\n.lg2-orb.o3 { width: 72px; height: 72px; top: 18%; right: 16%; animation-delay: -5.5s; opacity: .92; }\n@keyframes lg2Float { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(8px, -14px); } }\n@media (max-width: 520px) { .lg2-orb.o1 { width: 84px; height: 84px; left: -14px; } .lg2-orb.o2 { width: 120px; height: 120px; right: -30px; } .lg2-orb.o3 { display: none; } .lg2-ring.r2 { display: none; } }\n\n.lg2-stage { position: relative; z-index: 2; min-height: 100%; display: grid; place-items: center; padding: calc(64px + env(safe-area-inset-top, 0px)) 20px calc(28px + env(safe-area-inset-bottom, 0px)); }\n.lg2-card { position: relative; width: 100%; max-width: 390px; padding: 30px 28px 20px; border-radius: 28px; background: var(--card-bg); border: 1.5px solid var(--card-border); -webkit-backdrop-filter: blur(24px); backdrop-filter: blur(24px); box-shadow: 0 30px 70px rgba(72,42,22,.18), inset 0 1px 0 rgba(255,255,255,.85); opacity: 0; transform: translateY(26px) scale(.97); transition: opacity .7s ease .12s, transform .8s cubic-bezier(.16,1,.3,1) .12s; }\n.lg-root.on .lg2-card { opacity: 1; transform: none; }\n.lg2-card.shake { animation: lgShake .45s; }\n.lg2-brandrow { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; direction: ltr; }\n.lg2-brand { width: 44px; height: 44px; border-radius: 13px; display: grid; place-items: center; font: 800 21px Poppins, Inter, sans-serif; color: #fff; background: linear-gradient(145deg, var(--caramel), var(--espresso)); box-shadow: 0 10px 22px rgba(139,94,60,.35); }\n.lg2-word { font: 700 22px Poppins, Inter, sans-serif; letter-spacing: -.01em; color: var(--text-main); }\n.lg2-word i { font-style: normal; color: var(--espresso); }\n.lg2-card h1, .lg2 .otp-card h1 { font-size: 28px; font-weight: 800; letter-spacing: -.02em; line-height: 1.25; color: var(--text-main); margin: 0 0 6px; }\n.lg2-sub { font-size: 14px; color: var(--text-muted); margin: 0 0 22px; line-height: 1.7; }\n.lg2-field { position: relative; margin-bottom: 14px; }\n.lg2-field input { width: 100%; height: 58px; padding: 20px 16px 6px; border-radius: 15px; border: 1.5px solid var(--input-border); background: var(--input-bg); color: var(--text-main); font: 500 15px var(--ui-font, Inter, sans-serif); outline: none; transition: all .2s ease; }\n.lg2-field.has-eye input { padding-inline-end: 46px; }\n.lg2-field input:focus { background: var(--input-focus-bg); border-color: var(--espresso); box-shadow: 0 0 0 3px rgba(184,138,106,.22); }\n.lg2-field label { position: absolute; inset-inline-start: 16px; top: 50%; transform: translateY(-50%); font-size: 14px; color: var(--text-muted); pointer-events: none; transition: all .18s ease; }\n.lg2-field input:focus + label, .lg2-field input:not(:placeholder-shown) + label { top: 16px; font-size: 11px; font-weight: 600; color: var(--espresso); }\n.lg2-eye { position: absolute; inset-inline-end: 12px; top: 50%; transform: translateY(-50%); border: 0; background: transparent; cursor: pointer; color: var(--text-muted); width: 32px; height: 32px; border-radius: 8px; display: grid; place-items: center; transition: color .15s, background .15s; }\n.lg2-eye:hover { color: var(--espresso); background: rgba(139,94,60,.08); }\n.lg2-eye svg { width: 18px; height: 18px; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }\n.lg2-so { max-height: 0; opacity: 0; overflow: hidden; transition: max-height .3s ease, opacity .25s ease; }\n.lg2-card.is-signup .lg2-so { max-height: 90px; opacity: 1; }\n.lg2-meter { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: -4px 2px 14px; }\n.lg2-bar { height: 4px; border-radius: 999px; background: var(--track); transition: background .25s ease; }\n.lg2-bar.on { background: linear-gradient(90deg, var(--caramel), var(--espresso)); }\n.lg2-accept { display: flex; align-items: flex-start; gap: 8px; margin: 0 0 12px; font-size: 12px; line-height: 1.8; color: var(--text-muted); cursor: pointer; }\n.lg2-accept input, .lg2-check input { accent-color: var(--espresso); flex: none; }\n.lg2-accept input { margin-top: 5px; }\n.lg2-opts { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin: 0 0 16px; font-size: 12px; color: var(--text-muted); }\n.lg2-check { display: flex; align-items: center; gap: 6px; cursor: pointer; }\n.lg2-card a { color: var(--espresso-dark); font-weight: 700; cursor: pointer; text-decoration: underline; text-underline-offset: 3px; }\n.lg2-forgot { font-size: 12px; line-height: 1.8; color: var(--text-muted); background: rgba(139,94,60,.08); padding: 12px; border-radius: 12px; margin-bottom: 14px; }\n.lg2-forgot button { display: block; margin-top: 8px; padding: 8px 12px; border: 1px solid var(--espresso); color: var(--espresso-dark); background: transparent; border-radius: 9px; font: inherit; font-size: 12px; cursor: pointer; }\n.lg2-err { font-size: 12.5px; color: #b3322f; margin: 0 0 12px; line-height: 1.7; }\n.lg2-btn { width: 100%; height: 52px; border: 0; border-radius: 15px; cursor: pointer; color: #fff; font: 700 15px var(--ui-font, Inter, sans-serif); letter-spacing: .01em; background: linear-gradient(135deg, var(--caramel) 0%, var(--espresso) 100%); box-shadow: 0 12px 26px rgba(139,94,60,.32); display: flex; align-items: center; justify-content: center; gap: 8px; transition: transform .15s ease, box-shadow .2s ease, opacity .2s ease; }\n.lg2-btn:hover { transform: translateY(-1px); box-shadow: 0 16px 30px rgba(139,94,60,.4); }\n.lg2-btn:active { transform: scale(.99); }\n.lg2-btn:disabled { opacity: .85; cursor: default; }\n.lg2-spin { width: 18px; height: 18px; border: 2.5px solid rgba(255,255,255,.35); border-top-color: #fff; border-radius: 50%; display: none; animation: spin .7s linear infinite; }\n.lg2-btn.loading .lg2-spin { display: inline-block; }\n.lg2-btn.loading .lg2-btn-t { display: none; }\n.lg2-divider { display: flex; align-items: center; gap: 12px; margin: 18px 0 14px; font-size: 12px; color: var(--text-muted); }\n.lg2-divider::before, .lg2-divider::after { content: \"\"; flex: 1; height: 1px; background: rgba(139,94,60,.16); }\n.lg2-google { width: 100%; height: 48px; border-radius: 14px; border: 1.5px solid rgba(139,94,60,.16); background: rgba(255,255,255,.65); color: var(--text-main); font: 600 14px var(--ui-font, Inter, sans-serif); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 10px; transition: background .18s, border-color .18s, transform .15s; }\n.lg2-google:hover { background: rgba(255,255,255,.92); border-color: rgba(139,94,60,.32); transform: translateY(-1px); }\n.lg2-switch { text-align: center; margin-top: 18px; font-size: 13px; color: var(--text-muted); }\n.lg2-note { margin-top: 16px; padding-top: 12px; border-top: 1px solid rgba(139,94,60,.12); text-align: center; font-size: 11.5px; color: var(--text-muted); }\n.lg2-note a { font-weight: 600; }\n.lg-root.lg2 .lg-lang { color: var(--text-main); background: rgba(255,255,255,.55); border-color: rgba(139,94,60,.2); }\n\n/* Verification-code card, same language as the login card */\n.lg2 .otp-card { width: 100%; max-width: 390px; margin: 0; padding: 30px 28px 24px; text-align: start; color: var(--text-main); background: var(--card-bg); border: 1.5px solid var(--card-border); -webkit-backdrop-filter: blur(24px); backdrop-filter: blur(24px); box-shadow: 0 30px 70px rgba(72,42,22,.18), inset 0 1px 0 rgba(255,255,255,.85); }\n.lg2 .otp-desc { color: var(--text-muted); font-size: 13.5px; line-height: 1.8; margin: 0 0 22px; }\n.lg2 .otp-desc b { color: var(--text-main); }\n.lg2 .otp-row { justify-content: space-between; gap: 6px; }\n.lg2 .otp-row input { flex: 1; width: auto; min-width: 0; max-width: 52px; height: 58px; border-radius: 15px; border: 1.5px solid var(--input-border); background: var(--input-bg); color: var(--text-main); caret-color: var(--espresso); }\n.lg2 .otp-row input:focus { background: var(--input-focus-bg); border-color: var(--espresso); box-shadow: 0 0 0 3px rgba(184,138,106,.22); }\n.lg2 .otp-row input.filled { border-color: rgba(139,94,60,.45); }\n.lg2 .otp-row::after { border-color: var(--espresso); }\n.lg2 .otp-btn { height: 52px; border-radius: 15px; color: #fff; background: linear-gradient(135deg, var(--caramel), var(--espresso)); box-shadow: 0 12px 26px rgba(139,94,60,.32); }\n.lg2 .otp-foot button { color: var(--espresso-dark); font-weight: 700; }\n.lg2 .otp-foot button:disabled { color: var(--text-muted); }\n.lg2 .otp-msg { color: #b3322f; }\n.lg2 .otp-msg.good { color: #2f7d5b; }\n.lg2 .otp-card.err .otp-row input { border-color: #b3322f; box-shadow: none; }\n.lg2 .otp-card.ok { background: rgba(214,238,222,.62); border-color: rgba(60,140,100,.4); }\n.lg2 .otp-card.ok h1 { color: #2f7d5b; }\n.lg2 .otp-card .lg2-brandrow { margin-bottom: 18px; }\n\n/* ---------- Pages (profile, accounts, subscription, exports, appearance, ...) ---------- */\n.pg2 { background: var(--fx-bg, #151922); color: var(--fx-text, #eef1f7); z-index: 1000; }\n.pg2 .td-title { font-size: 16px; font-weight: 800; color: var(--fx-text, #eef1f7); }\n.pg2 .td-round { background: color-mix(in srgb, var(--fx-text, #fff) 12%, transparent); color: var(--fx-text, #fff); }\n.pg2-body { padding: 6px 16px calc(40px + env(safe-area-inset-bottom, 0px)); }\n.pg2-body .mm-body { padding: 6px 0 12px; }\n.pf2 { display: grid; gap: 14px; }\n.pf2-hero { display: flex; align-items: center; gap: 14px; }\n.pf2-id { min-width: 0; flex: 1; display: flex; flex-direction: column; align-items: flex-start; }\n.pf2 .pf-name { font-size: 18px; max-width: 100%; }\n.pf2-stats { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }\n.pf2-card { padding: 14px; border-radius: 20px; background: color-mix(in srgb, var(--fx-text) 5%, transparent); }\n.pf2-badges { display: flex; flex-wrap: wrap; gap: 8px; }\n.pf2-b { width: 40px; height: 40px; border-radius: 13px; display: grid; place-items: center; font-size: 20px; background: color-mix(in srgb, var(--fx-text) 6%, transparent); filter: grayscale(1); opacity: .4; }\n.pf2-b.on { filter: none; opacity: 1; background: color-mix(in srgb, var(--accent-color) 16%, transparent); }\n.pf2 .sb-pf { margin: 0; }\n.pf2-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }\n.pf2-actions button { padding: 12px 6px; border-radius: 14px; border: 0; background: color-mix(in srgb, var(--fx-text) 8%, transparent); color: inherit; font-size: 12.5px; font-weight: 700; cursor: pointer; }\n.pf2-actions .danger { color: var(--fx-neg); }\n.page-fade[data-page=\"4\"] .pager > .slide:nth-child(2) .sec-h { font-size: 13px !important; }\n";
(function () { try { const s = document.createElement('style'); s.id = 'ui-patch'; s.textContent = UI_PATCH_CSS; document.head.appendChild(s); } catch (e) { } })();
const { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell, PieChart, Pie, Legend, ComposedChart } = Recharts;
const EMOJI_LEAD = /^(?:[\p{Extended_Pictographic}\u2726\u2605]\uFE0F?\u200d?\s*)+/u;
(function () {
    const orig = React.createElement, HEAD = /(^|\s)(tf-h|pf-h|ah-total-h|ah-sec)(\s|$)/;
    React.createElement = function (type, props) {
        const kids = Array.prototype.slice.call(arguments, 2);
        if (props && typeof props.className === 'string' && HEAD.test(props.className))
            for (let i = 0; i < kids.length; i++) if (typeof kids[i] === 'string') kids[i] = kids[i].replace(EMOJI_LEAD, '');
        return orig.apply(React, [type, props].concat(kids));
    };
})();
try { for (const k of ['Bar', 'Area', 'Line']) { const T = Recharts[k]; if (T && T.defaultProps) T.defaultProps = Object.assign({}, T.defaultProps, { animationDuration: 1100, animationEasing: 'ease-out', animationBegin: 120 }); } } catch (e) { }
const SB_URL = 'https://ukhqzgvhbdrtkzpokrvk.supabase.co';
const SB_KEY = 'sb_publishable_KQhud6UbQqcRvhkb1sXStw_Uon9XyX3';
let sb = null;
try { if (window.supabase) sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }); } catch (e) { sb = null; }
function h32(str) { let x = 5381; for (let i = 0; i < str.length; i++) x = ((x << 5) + x + str.charCodeAt(i)) | 0; return x + ':' + str.length; }
const Cloud = {
    uid: null, timers: {}, status: 'ok', err: '', subs: new Set(),
    setStatus(st, err) { this.status = st; this.err = err || ''; this.subs.forEach(f => { try { f(st, this.err); } catch (e) { } }); },
    ns() { return 'sb:' + this.uid + ':'; },
    dirty() { try { return JSON.parse(localStorage.getItem(this.ns() + '__dirty') || '[]'); } catch (e) { return []; } },
    setDirty(a) { try { localStorage.setItem(this.ns() + '__dirty', JSON.stringify(a)); } catch (e) { } },
    mark(k) { const d = this.dirty(); if (!d.includes(k)) { d.push(k); this.setDirty(d); } },
    unmark(k) { this.setDirty(this.dirty().filter(x => x !== k)); },
    async flush(k) {
        if (!sb || !this.uid) return;
        const v = localStorage.getItem(this.ns() + k);
        if (v === null) {
            this.unmark(k);
            if (!this.dirty().length) this.setStatus('ok');
            return;
        }
        if (typeof navigator !== 'undefined' && navigator.onLine === false) { this.setStatus('offline'); throw new Error('offline'); }
        let error = null, out = v, merged = false;
        try {
            // If another device wrote to this key since this device's last sync, its data must not be silently overwritten
            const cur = await sb.from('user_data').select('value').eq('user_id', this.uid).eq('key', k).maybeSingle();
            if (cur.error) throw cur.error;
            if (cur.data && cur.data.value != null) {
                const sh = h32(String(cur.data.value)), base = localStorage.getItem(this.ns() + '__base:' + k);
                if (sh !== base && sh !== h32(v) && k === 'journal-trades') {
                    try {
                        const sv = JSON.parse(cur.data.value), lv = JSON.parse(v), ids = new Set(lv.map(t => t.id));
                        const extra = sv.filter(t => !ids.has(t.id));
                        if (extra.length) { out = JSON.stringify(lv.concat(extra)); merged = true; }
                    } catch (e0) { }
                }
            }
            const r = await sb.from('user_data').upsert({ user_id: this.uid, key: k, value: out, updated_at: new Date().toISOString() });
            error = r.error;
        }
        catch (e) { error = e; }
        if (!error) {
            try { localStorage.setItem(this.ns() + '__base:' + k, h32(out)); } catch (e1) { }
            if (merged) {
                try { localStorage.setItem(this.ns() + k, out); } catch (e2) { }
                setTimeout(() => { try { window.alert('A newer trade was logged on another device; both were merged. The page will reload.'); } catch (e3) { } location.reload(); }, 400);
            }
        }
        if (error) {
            this.setStatus(/row-level security|42501|violates/i.test(String((error.code || '') + ' ' + (error.message || ''))) ? 'locked' : 'error', error.message || '');
            throw error;
        }
        this.unmark(k);
        if (!this.dirty().length) this.setStatus('ok');
    },
    queue(k) { this.mark(k); this.setStatus('pending'); clearTimeout(this.timers[k]); this.timers[k] = setTimeout(() => { this.flush(k).catch(() => { }); }, 700); },
    async retry() {
        const d = this.dirty();
        if (!d.length) { this.setStatus('ok'); return true; }
        this.setStatus('pending');
        let ok = true;
        for (const k of d) { try { await this.flush(k); } catch (e) { ok = false; } }
        return ok;
    },
    hook() {
        if (this._h) return;
        this._h = true;
        window.addEventListener('online', () => { if (this.uid) this.retry(); });
        window.addEventListener('offline', () => { if (this.uid) this.setStatus('offline'); });
        setInterval(() => { if (this.uid && this.status !== 'locked' && this.dirty().length && navigator.onLine !== false) this.retry(); }, 30000);
    },
    async enter(u) {
        this.uid = u.id; storage.ns = u.ns;
        this.hook();
        if (!sb) return;
        try {
            const { data, error } = await sb.from('user_data').select('key,value').eq('user_id', this.uid);
            if (error) throw error;
            const dirty = this.dirty();
            data.forEach(r => { if (!dirty.includes(r.key)) { localStorage.setItem(this.ns() + r.key, r.value); try { localStorage.setItem(this.ns() + '__base:' + r.key, h32(String(r.value))); } catch (e) { } } });
            const asked = localStorage.getItem(this.ns() + '__mig');
            if (!asked && !data.some(r => r.key === 'journal-trades') && localStorage.getItem('journal-trades')) {
                localStorage.setItem(this.ns() + '__mig', '1');
                if (window.confirm('Previous data from this device was found. Move it to your new account?')) {
                    const keys = [];
                    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('journal-')) keys.push(k); }
                    keys.forEach(k => { localStorage.setItem(this.ns() + k, localStorage.getItem(k)); this.mark(k); });
                }
            }
            for (const k of this.dirty()) await this.flush(k);
            this.setStatus(this.dirty().length ? 'pending' : 'ok');
        }
        catch (e) { if (this.status === 'ok') this.setStatus('error', (e && e.message) || ''); }
    },
    leave() { this.uid = null; storage.ns = ''; this.status = 'ok'; this.err = ''; }
};
const storage = {
    ns: '',
    async get(key) {
        const v = localStorage.getItem(this.ns + key);
        return v !== null ? { value: v } : null;
    },
    async set(key, value) {
        localStorage.setItem(this.ns + key, value);
        if (Cloud.uid && key.startsWith('journal-')) Cloud.queue(key);
        return { value };
    }
};
const Icon = ({ children, size = 16, color = 'currentColor', className }) => (React.createElement("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: className }, children));
const Plus = (p) => React.createElement(Icon, { ...p },
    React.createElement("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
    React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" }));
const X = (p) => React.createElement(Icon, { ...p },
    React.createElement("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
    React.createElement("line", { x1: "6", y1: "6", x2: "18", y2: "18" }));
const Edit = (p) => React.createElement(Icon, { ...p },
    React.createElement("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
    React.createElement("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" }));
const TrendingUp = (p) => React.createElement(Icon, { ...p },
    React.createElement("polyline", { points: "23 6 13.5 15.5 8.5 10.5 1 18" }),
    React.createElement("polyline", { points: "17 6 23 6 23 12" }));
const TrendingDown = (p) => React.createElement(Icon, { ...p },
    React.createElement("polyline", { points: "23 18 13.5 8.5 8.5 13.5 1 6" }),
    React.createElement("polyline", { points: "17 18 23 18 23 12" }));
const Trash2 = (p) => React.createElement(Icon, { ...p },
    React.createElement("polyline", { points: "3 6 5 6 21 6" }),
    React.createElement("path", { d: "M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" }),
    React.createElement("path", { d: "M10 11v6" }),
    React.createElement("path", { d: "M14 11v6" }),
    React.createElement("path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" }));
const Loader2 = (p) => React.createElement(Icon, { ...p },
    React.createElement("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }));
const Award = (p) => React.createElement(Icon, { ...p },
    React.createElement("circle", { cx: "12", cy: "8", r: "7" }),
    React.createElement("polyline", { points: "8.21 13.89 7 23 12 20 17 23 15.79 13.88" }));
const Target = (p) => React.createElement(Icon, { ...p },
    React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
    React.createElement("circle", { cx: "12", cy: "12", r: "6" }),
    React.createElement("circle", { cx: "12", cy: "12", r: "2" }));
const MoreVertical = (p) => React.createElement(Icon, { ...p },
    React.createElement("circle", { cx: "12", cy: "12", r: "1.3", fill: p.color || 'currentColor' }),
    React.createElement("circle", { cx: "12", cy: "5", r: "1.3", fill: p.color || 'currentColor' }),
    React.createElement("circle", { cx: "12", cy: "19", r: "1.3", fill: p.color || 'currentColor' }));
const LockIcon = (p) => React.createElement(Icon, { ...p },
    React.createElement("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2.5" }),
    React.createElement("path", { d: "M8 11V7.5a4 4 0 0 1 8 0V11" }),
    React.createElement("circle", { cx: "12", cy: "16", r: "1.2", fill: p.color || 'currentColor' }));
const Palette = (p) => React.createElement(Icon, { ...p },
    React.createElement("circle", { cx: "13.5", cy: "6.5", r: "1.2", fill: p.color || 'currentColor' }),
    React.createElement("circle", { cx: "17.5", cy: "10.5", r: "1.2", fill: p.color || 'currentColor' }),
    React.createElement("circle", { cx: "8.5", cy: "7.5", r: "1.2", fill: p.color || 'currentColor' }),
    React.createElement("circle", { cx: "6.5", cy: "12.5", r: "1.2", fill: p.color || 'currentColor' }),
    React.createElement("path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1.1a1.6 1.6 0 0 1 1.6-1.6h2c3 0 5.5-2.5 5.5-5.5C22 6 17.5 2 12 2z" }));
const Globe = (p) => React.createElement(Icon, { ...p },
    React.createElement("circle", { cx: "12", cy: "12", r: "10" }),
    React.createElement("line", { x1: "2", y1: "12", x2: "22", y2: "12" }),
    React.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" }));
/* Language switch helpers (the language layer lives in i18n.js; without it the button is simply hidden) */
const LANG_FA_NAME = '\u0641\u0627\u0631\u0633\u06cc';
const hasLang = () => typeof window !== 'undefined' && window.TradyarI18n && typeof window.TradyarI18n.toggle === 'function';
const langChipText = () => (window.TradyarI18n && window.TradyarI18n.getLang() === 'fa') ? 'English' : LANG_FA_NAME;
const RotateCcw = (p) => React.createElement(Icon, { ...p },
    React.createElement("polyline", { points: "1 4 1 10 7 10" }),
    React.createElement("path", { d: "M3.51 15a9 9 0 1 0 2.13-9.36L1 10" }));
const Download = (p) => React.createElement(Icon, { ...p },
    React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    React.createElement("polyline", { points: "7 10 12 15 17 10" }),
    React.createElement("line", { x1: "12", y1: "15", x2: "12", y2: "3" }));
const Upload = (p) => React.createElement(Icon, { ...p },
    React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    React.createElement("polyline", { points: "17 8 12 3 7 8" }),
    React.createElement("line", { x1: "12", y1: "3", x2: "12", y2: "15" }));
const AlertTriangle = (p) => React.createElement(Icon, { ...p },
    React.createElement("path", { d: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" }),
    React.createElement("line", { x1: "12", y1: "9", x2: "12", y2: "13" }),
    React.createElement("line", { x1: "12", y1: "17", x2: "12.01", y2: "17" }));
const LayoutDashboard = (p) => React.createElement(Icon, { ...p },
    React.createElement("rect", { x: "3", y: "3", width: "7", height: "9" }),
    React.createElement("rect", { x: "14", y: "3", width: "7", height: "5" }),
    React.createElement("rect", { x: "14", y: "12", width: "7", height: "9" }),
    React.createElement("rect", { x: "3", y: "16", width: "7", height: "5" }));
const Layers = (p) => React.createElement(Icon, { ...p },
    React.createElement("polygon", { points: "12 2 2 7 12 12 22 7 12 2" }),
    React.createElement("polyline", { points: "2 17 12 22 22 17" }),
    React.createElement("polyline", { points: "2 12 12 17 22 12" }));
const CalendarDays = (p) => React.createElement(Icon, { ...p },
    React.createElement("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2", ry: "2" }),
    React.createElement("line", { x1: "16", y1: "2", x2: "16", y2: "6" }),
    React.createElement("line", { x1: "8", y1: "2", x2: "8", y2: "6" }),
    React.createElement("line", { x1: "3", y1: "10", x2: "21", y2: "10" }),
    React.createElement("path", { d: "M8 14h.01" }),
    React.createElement("path", { d: "M12 14h.01" }),
    React.createElement("path", { d: "M16 14h.01" }),
    React.createElement("path", { d: "M8 18h.01" }),
    React.createElement("path", { d: "M12 18h.01" }),
    React.createElement("path", { d: "M16 18h.01" }));
const FileText = (p) => React.createElement(Icon, { ...p },
    React.createElement("path", { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" }),
    React.createElement("polyline", { points: "14 2 14 8 20 8" }),
    React.createElement("line", { x1: "16", y1: "13", x2: "8", y2: "13" }),
    React.createElement("line", { x1: "16", y1: "17", x2: "8", y2: "17" }),
    React.createElement("polyline", { points: "10 9 9 9 8 9" }));
const DEFAULT_THEME = {
    bg: '#1E1A16', bgAlt: '#26211C', bgCard: '#26211C', accent: '#D4A373',
    positive: '#7BBFA4', negative: '#E08C7B', text: '#F2EAD9', navColor: '#8B5E3C', ui: 'glass'
};
const PRESET_THEMES = [
    { name: 'Dark blue-gray', bg: '#14181F', bgAlt: '#1B2029', bgCard: '#1B2029', accent: '#7FA8D6', positive: '#6FBF9F', negative: '#E0867F', text: '#E6EBF2', navColor: '#4C6E96' },
    { name: 'Light blue-gray', bg: '#EEF1F5', bgAlt: '#E5E9EF', bgCard: '#F8FAFC', accent: '#3F6A9B', positive: '#3F7F68', negative: '#B95C55', text: '#1F2A37', navColor: '#3F6A9B' },
    { name: 'Dark forest green', bg: '#121A16', bgAlt: '#18221D', bgCard: '#18221D', accent: '#8DBF8A', positive: '#7FCDAE', negative: '#E08C7B', text: '#E4EDE5', navColor: '#4F7A5A' },
    { name: 'Light forest green', bg: '#F0F4EE', bgAlt: '#E7EDE4', bgCard: '#FAFCF8', accent: '#3F6B47', positive: '#3E7A5C', negative: '#B8605A', text: '#1F2D24', navColor: '#3F6B47' },
];
const TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1'];
const SESSIONS = ['Asian', 'London', 'New York', 'London/NY overlap'];
const SYMBOL_PRESETS = ['XAUUSD', 'EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'NZDUSD', 'USDCAD', 'USDCHF', 'GBPJPY', 'EURJPY', 'US30', 'NAS100', 'BTCUSD'];
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const FULL_DAYS_FA = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const EMOTION_TAGS = ['😌 Calm', '😰 Stressed', '😤 Rushed', '😎 Confident', '😟 Fearful', '😋 Greedy', '😴 Tired', '🧘 Focused'];
function weekdayFaFromDate(dateStr) {
    if (!dateStr)
        return '';
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime()))
        return '';
    return FULL_DAYS_FA[d.getDay()];
}
function toLocalISODate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
}
function weekInfoFromDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    if (isNaN(d.getTime()))
        return null;
    const day = d.getDay();
    const sinceSaturday = (day + 6) % 7; // weeks run Monday to Sunday
    const start = new Date(d);
    start.setDate(d.getDate() - sinceSaturday);
    const end = new Date(start);
    end.setDate(start.getDate() + 6);
    return { key: toLocalISODate(start), start, end };
}
function fmtDateShort(d) {
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}`;
}
function nameInitials(name) {
    const parts = (name || '').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0)
        return '?';
    if (parts.length === 1)
        return parts[0].slice(0, 2);
    return `${parts[0][0]}.${parts[1][0]}`;
}
const DEFAULT_STRATEGIES = ['Order block', 'Supply & demand', 'Price action', 'Breakout', 'Pullback'];
const SYMBOL_MULTIPLIERS = { XAUUSD: 100, EURUSD: 100000, GBPUSD: 100000, US30: 10, NAS100: 10, BTCUSD: 1 };
/* Forex pairs: P/L calculation for every combination of the major currencies (standard lot = 100,000 units) */
const CONTRACT_OVERRIDES = {}; // Contract size per symbol, as set by the user (brokers differ)
const FX_CCY = ['USD', 'EUR', 'GBP', 'AUD', 'NZD', 'CAD', 'CHF', 'JPY', 'SGD', 'HKD', 'SEK', 'NOK', 'MXN', 'PLN', 'TRY', 'ZAR'];
const NUM_KEYS = ['entryPrice', 'stopLoss', 'target', 'exitPrice', 'volume', 'convRate', 'contractSize', 'commission', 'swap', 'riskPercent', 'pnl'];
function normNum(v) {
    return String(v == null ? '' : v)
        .replace(/[\u06F0-\u06F9]/g, c => String(c.charCodeAt(0) - 0x06F0))
        .replace(/[\u0660-\u0669]/g, c => String(c.charCodeAt(0) - 0x0660))
        .replace(/[\u066B\u066C\u060C\u002F,]/g, '.')
        .replace(/\u2212/g, '-');
}
function fxPair(sym) {
    const t = String(sym || '').toUpperCase().replace(/[^A-Z]/g, '');
    if (t.length < 6) return null;
    const b = t.slice(0, 3), q = t.slice(3, 6);
    return FX_CCY.includes(b) && FX_CCY.includes(q) && b !== q ? { base: b, quote: q } : null;
}
// For crosses (e.g. GBPJPY or CADNZD) profit is paid in the second currency, so a rate is needed to convert it to USD
function convHint(sym) {
    const p = fxPair(sym);
    if (!p || p.quote === 'USD' || p.base === 'USD') return null;
    // Currencies usually quoted as USDXXX against the dollar must be inverted.
    // Currencies like EUR/GBP/AUD/NZD usually convert directly through an XXXUSD symbol.
    const usdQuote = ['JPY', 'CAD', 'CHF', 'SGD', 'HKD', 'SEK', 'NOK', 'MXN', 'PLN', 'TRY', 'ZAR'];
    return usdQuote.includes(p.quote)
        ? { pair: 'USD' + p.quote, invert: true }
        : { pair: p.quote + 'USD', invert: false };
}
function defaultContract(sym) {
    const key = String(sym || '').trim().toUpperCase();
    if (fxPair(key) || !key) return 0;
    return CONTRACT_OVERRIDES[key] > 0 ? CONTRACT_OVERRIDES[key] : (Object.prototype.hasOwnProperty.call(SYMBOL_MULTIPLIERS, key) ? SYMBOL_MULTIPLIERS[key] : 0);
}
function pnlSpec(sym, price, conv, custom) {
    const key = String(sym || '').trim().toUpperCase();
    const p = fxPair(key);
    if (!p) {
        // Gold, indices, crypto and any other symbol: value of 1 unit of price movement for 1 lot (in USD)
        const sz = parseFloat(custom) > 0 ? parseFloat(custom) : defaultContract(key);
        return sz > 0 ? { size: sz, toUsd: 1 } : null;
    }
    const size = 100000;
    if (p.quote === 'USD') return { size, toUsd: 1 };
    if (p.base === 'USD') return price > 0 ? { size, toUsd: 1 / price } : null;
    const h = convHint(key), r = parseFloat(conv);
    if (!(r > 0)) return { size, toUsd: null, need: h.pair };
    return { size, toUsd: h.invert ? 1 / r : r };
}
const DEFAULT_ACCOUNTS = [{ id: 'default', name: 'Main account', balance: 1000, currency: 'USD' }];
const PIP_SIZES = {
    EURUSD: 0.0001, GBPUSD: 0.0001, USDJPY: 0.01, EURJPY: 0.01, GBPJPY: 0.01,
    AUDUSD: 0.0001, NZDUSD: 0.0001, USDCAD: 0.0001, USDCHF: 0.0001,
    XAUUSD: 0.01, XAGUSD: 0.01, US30: 1, NAS100: 1, BTCUSD: 1, ETHUSD: 1
};
function pipSizeFor(symbol) {
    const key = String(symbol || '').trim().toUpperCase();
    if (PIP_SIZES[key]) return PIP_SIZES[key];
    const pair = fxPair(key);
    if (pair) return pair.quote === 'JPY' ? 0.01 : 0.0001;
    return 1;
}
function calcPips(t) {
    const e = parseFloat(t.entryPrice), x = parseFloat(t.exitPrice);
    if (!Number.isFinite(e) || !Number.isFinite(x))
        return 0;
    const sign = t.direction === 'Buy' ? 1 : -1;
    return ((x - e) * sign) / pipSizeFor(t.symbol);
}
function calcTradeR(t, balance) {
    const risk = balance > 0 ? balance * ((parseFloat(t.riskPercent) || 1) / 100) : 0;
    return risk ? (Number(t.pnl) || 0) / risk : 0;
}
/* ===== Plan rules, discipline score and prop account monitor ===== */
const DEFAULT_RULES = { riskPct: 1, maxTrades: 3, maxLossStreak: 2 };
const DEFAULT_PROP = { on: false, maxDD: 10, dailyLoss: 5, target: 10, ddType: 'static' };
const ruleOf = (a) => ({ ...DEFAULT_RULES, ...((a && a.rules) || {}) });
const propOf = (a) => ({ ...DEFAULT_PROP, ...((a && a.prop) || {}) });
const RULE_WEIGHTS = { risk: 40, trades: 30, streak: 30 };
const RULE_NAMES = { risk: 'Risk above plan', trades: 'More trades than the daily limit', streak: 'Kept trading after consecutive losses' };
const byDayTime = (a, b) => String(a.date || '').localeCompare(String(b.date || '')) || String(a.time || '23:59').localeCompare(String(b.time || '23:59')) || (Number(a.id) || 0) - (Number(b.id) || 0);
function evalRules(accTrades, cand, rules, excludeId) {
    const same = accTrades.filter(t => t.date === cand.date && t.id !== excludeId).sort(byDayTime);
    let streak = 0;
    same.forEach(t => { const r = resultOf(t); if (r === 'loss') streak++; else if (r === 'win') streak = 0; });
    const risk = parseFloat(cand.riskPercent);
    const breaks = [];
    if (Number.isFinite(risk) && risk > rules.riskPct + 1e-9) breaks.push('risk');
    if (same.length >= rules.maxTrades) breaks.push('trades');
    if (streak >= rules.maxLossStreak) breaks.push('streak');
    const score = Math.max(0, 100 - breaks.reduce((s, k) => s + RULE_WEIGHTS[k], 0));
    return { breaks, score, count: same.length, streak, risk };
}
function propStatus(acc, accTrades, rules) {
    const p = propOf(acc);
    if (!p.on) return null;
    const init = Number(acc && acc.balance) || 0;
    if (init <= 0) return null;
    const sorted = accTrades.slice().sort(byDayTime);
    let eq = init, peak = init;
    sorted.forEach(t => { eq += Number(t.pnl) || 0; peak = Math.max(peak, eq); });
    const today = toLocalISODate(new Date());
    const todayPnl = sorted.filter(t => t.date === today).reduce((s, t) => s + (Number(t.pnl) || 0), 0);
    const losses = sorted.filter(t => (Number(t.pnl) || 0) < 0);
    const avgLoss = losses.length >= 3 ? losses.reduce((s, t) => s - t.pnl, 0) / losses.length : init * rules.riskPct / 100;
    const lvl = (r) => r >= 1 ? 4 : r >= 0.9 ? 3 : r >= 0.75 ? 2 : r >= 0.5 ? 1 : 0;
    const mk = (used, limit) => {
        const ratio = limit > 0 ? used / limit : 0, remain = Math.max(0, limit - used);
        return { used, limit, ratio, level: lvl(ratio), remain, lossesLeft: avgLoss > 0 ? Math.floor(remain / avgLoss) : 0 };
    };
    const dd = mk(Math.max(0, (p.ddType === 'trailing' ? peak : init) - eq), init * p.maxDD / 100);
    const day = mk(Math.max(0, -todayPnl), init * p.dailyLoss / 100);
    const tgtLimit = init * p.target / 100, gain = Math.max(0, eq - init);
    const target = { used: gain, limit: tgtLimit, ratio: tgtLimit > 0 ? gain / tgtLimit : 0 };
    const last = sorted[sorted.length - 1];
    return { p, init, eq, dd, day, target, avgLoss, lastLoss: !!last && (Number(last.pnl) || 0) < 0 };
}
function propMessages(st, riskNow, rules) {
    const out = [];
    const lim = (it, name) => {
        const left = `${money(it.remain)}`, n = it.lossesLeft;
        if (it.level >= 4) out.push({ tone: 'red', text: `${name} limit breached. Don't open new trades, and check your account status against your prop firm's rules.` });
        else if (it.level === 3) out.push({ tone: 'red', text: `You're close to the ${name} red line: only ${left} of room left (about ${fmt(n)} more losses). Now is the time to protect the account, not to win it back; the next opportunity will come.` });
        else if (it.level === 2) out.push({ tone: 'orange', text: `75% of the ${name} limit is used. Take a deep breath: cut your risk and only take first-grade setups. ${left} left until the red line (about ${fmt(n)} losses).` });
        else if (it.level === 1) out.push({ tone: 'yellow', text: `You've reached half of the ${name} limit. Stay calm and follow the plan; you have ${left} before the red line (about ${fmt(n)} losses).` });
    };
    lim(st.dd, 'Total drawdown');
    lim(st.day, 'Daily loss');
    if (st.target.ratio >= 1) out.push({ tone: 'green', text: 'You hit your profit target 🎯 The best move now is to protect the result; no extra trade is needed.' });
    else if (st.target.ratio >= 0.75) out.push({ tone: 'yellow', text: `You're at ${fmt(st.target.ratio * 100)}% of your profit target. The risk of rushing is highest near the finish line; don't raise your risk and don't let one bad trade ruin this run.` });
    if (st.lastLoss && Number.isFinite(riskNow) && riskNow > rules.riskPct + 1e-9)
        out.push({ tone: 'orange', text: 'Your previous trade was a loss and this trade\'s risk is above your plan. Don\'t raise risk after a loss; rushed revenge is the most expensive move.' });
    return out;
}
const TONE_COLORS = (C) => ({ red: C.negative, orange: '#E8A15B', yellow: '#D9B84A', green: C.positive });
function PropAlert({ C, st, rules, compact, riskNow }) {
    const h = React.createElement;
    if (!st) return null;
    const msgs = propMessages(st, riskNow, rules);
    if (compact && !msgs.length) return null;
    const tc = TONE_COLORS(C);
    const lvlColor = (l) => l >= 3 ? C.negative : l === 2 ? '#E8A15B' : l === 1 ? '#D9B84A' : C.positive;
    const bar = (label, it, color) => h('div', { key: label, style: { marginBottom: 12 } },
        h('div', { style: { display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 6, gap: 8 } },
            h('span', null, label),
            h('span', { style: { fontFamily: "'Inter', system-ui, sans-serif", opacity: .8 } }, `${money(it.used)} / ${money(it.limit)}`)),
        h('div', { style: { height: 7, borderRadius: 99, background: `${C.text}14`, overflow: 'hidden' } },
            h('i', { style: { display: 'block', height: '100%', width: Math.min(100, it.ratio * 100) + '%', background: color, borderRadius: 99, transition: 'width .5s' } })));
    return h('div', { className: 'glass-effect', style: { borderRadius: 16, padding: compact ? '12px 14px' : '16px 16px 12px', margin: compact ? '12px 0 0' : '0 0 14px', border: `1px solid ${C.accent}30` } },
        !compact && h('div', { style: { fontSize: 13, fontWeight: 800, marginBottom: 12 } }, 'Prop account monitor'),
        !compact && bar('Total drawdown ' + (st.p.ddType === 'trailing' ? '(trailing)' : '(static)'), st.dd, lvlColor(st.dd.level)),
        !compact && bar('Today\'s loss', st.day, lvlColor(st.day.level)),
        !compact && bar('Progress to profit target', st.target, C.positive),
        msgs.map((m, i) => h('div', { key: i, style: { fontSize: 12.5, lineHeight: 1.9, padding: '9px 11px', borderRadius: 12, marginTop: i || !compact ? 8 : 0, background: `${tc[m.tone]}1c`, borderInlineStart: `3px solid ${tc[m.tone]}` } }, m.text)),
        !compact && h('div', { style: { fontSize: 10.5, opacity: .5, marginTop: 10, lineHeight: 1.7 } }, 'Only closed trades logged in the journal are counted; open trades and floating P/L are not tracked.'));
}
function RuleWarn({ C, ev, rules }) {
    const h = React.createElement;
    if (!ev) return null;
    const txt = (k) => k === 'risk' ? `Risk of ${fmt(ev.risk, 2)}% is above the plan limit (${fmt(rules.riskPct, 2)}%)`
        : k === 'trades' ? `This is trade #${fmt(ev.count + 1)} today; your plan allows ${fmt(rules.maxTrades)} trades per day`
            : `You've had ${fmt(ev.streak)} losses in a row; according to your plan you should have stopped here`;
    const bad = ev.breaks.length > 0, col = bad ? '#E8A15B' : C.positive;
    return h('div', { style: { margin: '12px 0 0', padding: '12px 14px', borderRadius: 14, background: `${col}1a`, border: `1px solid ${col}55`, fontSize: 12.5, lineHeight: 1.9 } },
        h('div', { style: { fontWeight: 800, marginBottom: bad ? 6 : 0 } }, bad ? '⚠️ Plan rules broken on this account' : `✅ Within plan · score ${fmt(ev.score)} / 100`),
        ev.breaks.map(k => h('div', { key: k }, '• ' + txt(k))),
        bad && h('div', { style: { opacity: .7, marginTop: 6, fontSize: 11.5 } }, `This trade's score is ${fmt(ev.score)} out of 100. Logging is not blocked; it is saved with a “Rule broken” tag.`));
}
function DisciplineCard({ C, trades, rules }) {
    const h = React.createElement;
    const scored = trades.filter(t => Array.isArray(t.ruleBreaks));
    const wrap = (...kids) => h('div', { className: 'glass-effect', style: { borderRadius: 14, padding: '26px 24px', marginBottom: 20 } }, h('div', { style: { fontSize: 14, fontWeight: 800, marginBottom: 12 } }, 'Discipline & plan rules'), ...kids);
    const mono = { fontFamily: "'Inter', system-ui, sans-serif" };
    const rulesLine = h('div', { style: { fontSize: 11.5, opacity: .6, lineHeight: 1.9, marginTop: 12 } }, `Current rules for this account: risk up to ${fmt(rules.riskPct, 2)}% · max ${fmt(rules.maxTrades)} trades per day · stop after ${fmt(rules.maxLossStreak)} losses in a row`);
    if (!scored.length)
        return wrap(h('div', { style: { fontSize: 13, opacity: .7, lineHeight: 1.9 } }, 'From now on, every new trade gets a 0–100 score against the rules at that moment, and your discipline report shows up here. Older trades have no score.'), rulesLine);
    const good = scored.filter(t => t.ruleBreaks.length === 0), bad = scored.filter(t => t.ruleBreaks.length > 0);
    const avg = scored.reduce((s, t) => s + (Number(t.ruleScore) || 0), 0) / scored.length;
    const net = (a) => a.reduce((s, t) => s + (Number(t.pnl) || 0), 0);
    const counts = { risk: 0, trades: 0, streak: 0 };
    bad.forEach(t => t.ruleBreaks.forEach(k => { if (k in counts) counts[k]++; }));
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    const col = avg >= 80 ? C.positive : avg >= 60 ? C.accent : C.negative;
    const side = (title, arr, color) => h('div', { style: { flex: 1, padding: '12px 12px', borderRadius: 12, background: `${C.text}08`, minWidth: 0 } },
        h('div', { style: { fontSize: 12, opacity: .7, marginBottom: 6 } }, title),
        h('div', { style: { ...mono, fontSize: 17, fontWeight: 700, color } }, `${net(arr) >= 0 ? '+' : ''}${money(net(arr))}`),
        h('div', { style: { fontSize: 11.5, opacity: .6, marginTop: 4 } }, `${fmt(arr.length)} trades` + (arr.length ? ` · average ${money(net(arr) / arr.length, 1)}` : '')));
    const cost = net(bad);
    return wrap(
        h('div', { style: { display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 } },
            h('b', { style: { ...mono, fontSize: 30, color: col } }, fmt(avg)), h('span', { style: { fontSize: 12.5, opacity: .7 } }, `out of 100 · average score of ${fmt(scored.length)} trades`)),
        h('div', { style: { display: 'flex', gap: 10 } }, side('✅ Within plan', good, C.positive), side('⚠️ Out of rules', bad, cost >= 0 ? C.positive : C.negative)),
        bad.length > 0 && h('div', { style: { marginTop: 14, fontSize: 13, lineHeight: 1.9 } }, 'Most broken: ', h('b', null, RULE_NAMES[top]), ` (${fmt(counts[top])} times)`),
        h('div', { style: { marginTop: 12, padding: '12px 14px', borderRadius: 12, fontSize: 13, lineHeight: 1.9, background: bad.length === 0 ? `${C.positive}1c` : cost < 0 ? `${C.negative}1c` : `${C.accent}1c` } },
            bad.length === 0 ? 'You have no out-of-rule trades; keep it up 👏'
                : cost < 0 ? `Cost of indiscipline: ${money(Math.abs(cost))} — this is what your out-of-rule trades have taken from your account.`
                    : `Out-of-rule trades have made ${money(cost)} so far, but with extra risk; that's luck, not a system. If this continues, you'll pay for it.`),
        rulesLine);
}

const EMPTY_FORM = {
    date: toLocalISODate(new Date()), symbol: 'XAUUSD', customSymbol: '', session: SESSIONS[0], timeframe: '', pnlManual: false, time: '',
    direction: 'Buy', entryPrice: '', stopLoss: '', target: '', exitPrice: '', volume: '', convRate: '', contractSize: '',
    strategy: '', result: 'win', emotion: '', pnl: '', commission: '', swap: '', riskPercent: '1', notes: '', quality: 0, followedPlan: '', mistakes: [],
};

/* Legacy values: older Persian-language entries are mapped to the English values used here */
const LEGACY_VALUES = {"\u062d\u0633\u0627\u0628 \u0627\u0635\u0644\u06cc": "Main account", "\u062e\u0631\u06cc\u062f": "Buy", "\u0641\u0631\u0648\u0634": "Sell", "\u0622\u0633\u06cc\u0627\u06cc\u06cc": "Asian", "\u0644\u0646\u062f\u0646": "London", "\u0646\u06cc\u0648\u06cc\u0648\u0631\u06a9": "New York", "\u0647\u0645\u067e\u0648\u0634\u0627\u0646\u06cc \u0644\u0646\u062f\u0646/\u0646\u06cc\u0648\u06cc\u0648\u0631\u06a9": "London/NY overlap", "\ud83d\ude0c \u0622\u0631\u0627\u0645": "\ud83d\ude0c Calm", "\ud83d\ude30 \u0627\u0633\u062a\u0631\u0633": "\ud83d\ude30 Stressed", "\ud83d\ude24 \u0639\u062c\u0644\u0647": "\ud83d\ude24 Rushed", "\ud83d\ude0e \u0627\u0639\u062a\u0645\u0627\u062f": "\ud83d\ude0e Confident", "\ud83d\ude1f \u062a\u0631\u0633": "\ud83d\ude1f Fearful", "\ud83d\ude0b \u0637\u0645\u0639": "\ud83d\ude0b Greedy", "\ud83d\ude34 \u062e\u0633\u062a\u06af\u06cc": "\ud83d\ude34 Tired", "\ud83e\uddd8 \u0645\u062a\u0645\u0631\u06a9\u0632": "\ud83e\uddd8 Focused", "\u0627\u0631\u062f\u0631 \u0628\u0644\u0627\u06a9": "Order block", "\u0639\u0631\u0636\u0647 \u0648 \u062a\u0642\u0627\u0636\u0627": "Supply & demand", "\u067e\u0631\u0627\u06cc\u0633 \u0627\u06a9\u0634\u0646": "Price action", "\u0628\u0631\u06cc\u06a9\u200c\u0627\u0648\u062a": "Breakout", "\u067e\u0648\u0644\u200c\u0628\u06a9": "Pullback", "\u0648\u0631\u0648\u062f \u0632\u0648\u062f\u0647\u0646\u06af\u0627\u0645": "Early entry", "\u062c\u0627\u0628\u0647\u200c\u062c\u0627\u06cc\u06cc \u0627\u0633\u062a\u0627\u067e": "Moved stop", "\u0644\u0627\u062a \u0632\u06cc\u0627\u062f": "Oversized lot", "\u0628\u062f\u0648\u0646 \u0633\u062a\u0627\u067e": "No setup", "\u0627\u0646\u062a\u0642\u0627\u0645": "Revenge", "\u0646\u0642\u0636 \u0642\u0627\u0646\u0648\u0646": "Rule violation", "\u062e\u0631\u0648\u062c \u0632\u0648\u062f\u0647\u0646\u06af\u0627\u0645": "Early exit", "\u0642\u0627\u0646\u0648\u0646 \u0634\u06a9\u0633\u062a\u0647": "Rule broken", "\u0628\u062f\u0648\u0646 \u0627\u0633\u062a\u0631\u0627\u062a\u0698\u06cc": "No strategy"};
const legacyVal = (v) => (typeof v === 'string' && Object.prototype.hasOwnProperty.call(LEGACY_VALUES, v)) ? LEGACY_VALUES[v] : v;
function normTrade(t) {
    const r = { ...t, direction: legacyVal(t.direction), session: legacyVal(t.session), emotion: legacyVal(t.emotion), strategy: legacyVal(t.strategy) };
    if (Array.isArray(t.mistakes)) r.mistakes = t.mistakes.map(legacyVal);
    return r;
}
function money(n, digits = 0) {
    const v = Number(n) || 0, a = fmt(Math.abs(v), digits);
    return (v < 0 && /[1-9]/.test(a) ? '-' : '') + '$' + a;
}
function fmt(n, digits = 0) {
    const v = Number(n) || 0;
    return v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
function calcRR(entry, sl, tp) {
    const e = parseFloat(entry), s = parseFloat(sl), t = parseFloat(tp);
    if (isNaN(e) || isNaN(s) || isNaN(t))
        return null;
    const risk = Math.abs(e - s);
    const reward = Math.abs(t - e);
    if (risk === 0)
        return null;
    return reward / risk;
}
function rrBucketOf(rr) {
    if (rr < 1)
        return '< 1:1';
    if (rr < 2)
        return '1:1 – 2:1';
    if (rr < 3)
        return '2:1 – 3:1';
    if (rr < 4)
        return '3:1 – 4:1';
    return '4:1+';
}
const RR_BUCKETS = ['< 1:1', '1:1 – 2:1', '2:1 – 3:1', '3:1 – 4:1', '4:1+'];
function resultOf(t) {
    return t.result || (t.pnl > 0 ? 'win' : t.pnl < 0 ? 'loss' : 'be');
}
function computeStats(trades) {
    const total = trades.length;
    const resultWins = trades.filter(t => resultOf(t) === 'win');
    const resultLosses = trades.filter(t => resultOf(t) === 'loss');
    const resultBE = trades.filter(t => resultOf(t) === 'be');
    const pnlWins = trades.filter(t => t.pnl > 0);
    const pnlLosses = trades.filter(t => t.pnl < 0);
    const grossProfit = pnlWins.reduce((s, t) => s + t.pnl, 0);
    const grossLoss = Math.abs(pnlLosses.reduce((s, t) => s + t.pnl, 0));
    const netPnl = trades.reduce((s, t) => s + t.pnl, 0);
    const winRate = total ? (resultWins.length / total) * 100 : 0;
    const winRateExclBE = (resultWins.length + resultLosses.length) ? (resultWins.length / (resultWins.length + resultLosses.length)) * 100 : 0;
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : (grossProfit > 0 ? Infinity : 0);
    const avgWin = pnlWins.length ? grossProfit / pnlWins.length : 0;
    const avgLoss = pnlLosses.length ? grossLoss / pnlLosses.length : 0;
    const expectancy = total ? netPnl / total : 0;
    const best = total ? Math.max(...trades.map(t => t.pnl)) : 0;
    const worst = total ? Math.min(...trades.map(t => t.pnl)) : 0;
    let peak = 0, running = 0, maxDD = 0, trough = 0, maxRunUp = 0;
    const ordered = [...trades].sort((a, b) => {
        const da = `${a.date || ''} ${a.time || '23:59'}`;
        const db = `${b.date || ''} ${b.time || '23:59'}`;
        return da.localeCompare(db) || Number(a.id || 0) - Number(b.id || 0);
    });
    ordered.forEach(t => {
        running += Number(t.pnl) || 0;
        peak = Math.max(peak, running);
        maxDD = Math.max(maxDD, peak - running);
        trough = Math.min(trough, running);
        maxRunUp = Math.max(maxRunUp, running - trough);
    });
    const totalCommission = trades.reduce((s, t) => s + (t.commission || 0), 0);
    const totalSwap = trades.reduce((s, t) => s + (t.swap || 0), 0);
    return {
        total, wins: resultWins.length, losses: resultLosses.length, bes: resultBE.length,
        grossProfit, grossLoss, netPnl, winRate, winRateExclBE, profitFactor,
        avgWin, avgLoss, expectancy, best, worst, maxDD, maxRunUp,
        totalCommission, totalSwap
    };
}
function groupBy(trades, key) {
    const map = {};
    trades.forEach(t => {
        const k = t[key];
        if (!map[k])
            map[k] = [];
        map[k].push(t);
    });
    return Object.entries(map).map(([name, list]) => ({ name, ...computeStats(list) }))
        .sort((a, b) => b.netPnl - a.netPnl);
}
function computeRStats(tradesList, balance) {
    if (!(balance > 0))
        return { totalR: 0, avgWinR: 0, avgLossR: 0, rr: 0 };
    const rs = tradesList.map(t => calcTradeR(t, balance));
    const winRs = rs.filter(r => r > 0);
    const lossRs = rs.filter(r => r < 0).map(r => Math.abs(r));
    const totalR = rs.reduce((a, b) => a + b, 0);
    const avgWinR = winRs.length ? winRs.reduce((a, b) => a + b, 0) / winRs.length : 0;
    const avgLossR = lossRs.length ? lossRs.reduce((a, b) => a + b, 0) / lossRs.length : 0;
    const rr = avgLossR > 0 ? avgWinR / avgLossR : (avgWinR > 0 ? Infinity : 0);
    return { totalR, avgWinR, avgLossR, rr };
}
function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const bigint = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    const r = (bigint >> 16) & 255, g = (bigint >> 8) & 255, b = bigint & 255;
    return `${r},${g},${b}`;
}
function useCountUp(target, duration = 700) {
    const [display, setDisplay] = useState(target);
    const prevRef = useRef(target);
    useEffect(() => {
        const from = prevRef.current;
        const to = target;
        if (from === to)
            return;
        const start = performance.now();
        let raf;
        const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(from + (to - from) * eased);
            if (p < 1)
                raf = requestAnimationFrame(tick);
            else
                prevRef.current = to;
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [target, duration]);
    return display;
}
function createRipple(e, color) {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.6;
    const span = document.createElement('span');
    span.style.position = 'absolute';
    span.style.left = `${e.clientX - rect.left - size / 2}px`;
    span.style.top = `${e.clientY - rect.top - size / 2}px`;
    span.style.width = `${size}px`;
    span.style.height = `${size}px`;
    span.style.borderRadius = '50%';
    span.style.background = color || 'rgba(255,255,255,0.35)';
    span.style.pointerEvents = 'none';
    span.style.transform = 'scale(0)';
    span.style.opacity = '0.6';
    span.style.transition = 'transform 0.55s ease-out, opacity 0.55s ease-out';
    const prevPos = getComputedStyle(btn).position;
    if (prevPos === 'static')
        btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(span);
    requestAnimationFrame(() => { span.style.transform = 'scale(1)'; span.style.opacity = '0'; });
    setTimeout(() => span.remove(), 600);
}
const Logo = ({ size = 38 }) => (React.createElement("div", { className: "animate-glow", style: { width: size, height: size, flexShrink: 0, borderRadius: size * 0.24, overflow: 'hidden' } }, React.createElement(TradyarMark, { size: size, id: 'hd' })));
const ProfileAvatar = ({ size = 38, accent = '#D4A657', name = '' }) => (React.createElement("div", { style: {
        width: size, height: size, borderRadius: '50%', flexShrink: 0,
        background: `linear-gradient(140deg, ${accent} 0%, #6b4a1c 100%)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 3px 10px rgba(0,0,0,0.35), inset 0 1px 1px rgba(255,255,255,0.4), inset 0 -2px 3px rgba(0,0,0,0.3)`,
        fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 700, color: '#1a1206', fontSize: size * 0.36,
    } }, nameInitials(name)));
const GREGORIAN_MONTHS_FA = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WEEKDAY_LETTERS_SAT_FIRST = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
const firstWeekdaySatFirst = (year, month) => (new Date(year, month, 1).getDay() + 6) % 7; // Monday-first calendar
function CustomDatePicker({ value, onChange, C }) {
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const base = value ? new Date(value + 'T00:00:00') : new Date();
    const [viewYear, setViewYear] = useState(base.getFullYear());
    const [viewMonth, setViewMonth] = useState(base.getMonth());
    useEffect(() => {
        const next = value ? new Date(value + 'T00:00:00') : new Date();
        if (!isNaN(next.getTime())) {
            setViewYear(next.getFullYear());
            setViewMonth(next.getMonth());
        }
    }, [value]);
    useEffect(() => {
        const onClick = (e) => { if (ref.current && !ref.current.contains(e.target))
            setOpen(false); };
        document.addEventListener('mousedown', onClick);
        return () => document.removeEventListener('mousedown', onClick);
    }, []);
    const dim = daysInMonth(viewYear, viewMonth);
    const offset = firstWeekdaySatFirst(viewYear, viewMonth);
    const cells = [...Array(offset).fill(null), ...Array.from({ length: dim }, (_, i) => i + 1)];
    const selectDay = (d) => {
        const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        onChange(iso);
        setOpen(false);
    };
    const prevMonth = () => { if (viewMonth === 0) {
        setViewMonth(11);
        setViewYear(y => y - 1);
    }
    else
        setViewMonth(m => m - 1); };
    const nextMonth = () => { if (viewMonth === 11) {
        setViewMonth(0);
        setViewYear(y => y + 1);
    }
    else
        setViewMonth(m => m + 1); };
    const d0 = value ? new Date(value + 'T00:00:00') : null;
    const displayLabel = d0 ? `${d0.getDate()} ${GREGORIAN_MONTHS_FA[d0.getMonth()]} ${d0.getFullYear()}` : 'Select date';
    return (React.createElement("div", { style: { position: 'relative' }, ref: ref },
        React.createElement("button", { type: "button", onClick: () => setOpen(o => !o), style: { width: '100%', textAlign: 'start', background: C.bg, border: `1px solid ${C.text}18`, borderRadius: 8, padding: '10px 12px', color: C.text, fontSize: 13.5, cursor: 'pointer', fontFamily: 'inherit' } }, displayLabel),
        open && (React.createElement("div", { style: { position: 'absolute', zIndex: 400, top: 'calc(100% + 6px)', insetInlineStart: 0, width: 272, background: C.bgCard, border: `1px solid ${C.text}22`, borderRadius: 12, padding: 16, boxShadow: '0 20px 50px rgba(0,0,0,0.5)' } },
            React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 } },
                React.createElement("button", { type: "button", onClick: prevMonth, style: { background: 'none', border: 'none', color: C.text, cursor: 'pointer', fontSize: 17, padding: 4, lineHeight: 1 } }, "\u2039"),
                React.createElement("div", { style: { fontSize: 13, fontWeight: 700, color: C.text } },
                    GREGORIAN_MONTHS_FA[viewMonth],
                    " ",
                    viewYear),
                React.createElement("button", { type: "button", onClick: nextMonth, style: { background: 'none', border: 'none', color: C.text, cursor: 'pointer', fontSize: 17, padding: 4, lineHeight: 1 } }, "\u203A")),
            React.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 6 } }, WEEKDAY_LETTERS_SAT_FIRST.map((l, i) => (React.createElement("div", { key: i, style: { textAlign: 'center', fontSize: 10.5, color: `${C.text}55` } }, l)))),
            React.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 } }, cells.map((d, i) => {
                if (d === null)
                    return React.createElement("div", { key: i });
                const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                const isSelected = iso === value;
                return (React.createElement("button", { key: i, type: "button", onClick: () => selectDay(d), style: {
                        aspectRatio: '1', border: 'none', borderRadius: 8, cursor: 'pointer',
                        background: isSelected ? C.accent : 'transparent',
                        color: isSelected ? C.bg : C.text, fontSize: 12.5, fontWeight: isSelected ? 700 : 400,
                        fontFamily: "'Inter', system-ui, sans-serif",
                    } }, d));
            }))))));
}
function CustomTimePicker({ value, onChange, C }) {
    const [h, m] = (value || '').split(':');
    const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'));
    const minutes = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
    const fld = { flex: 1, background: C.bg, border: `1px solid ${C.text}18`, borderRadius: 8, padding: '10px 8px', color: C.text, fontSize: 13.5 };
    return (React.createElement("div", { style: { display: 'flex', gap: 6, alignItems: 'center' } },
        React.createElement("select", { value: h || '', onChange: e => onChange(`${e.target.value}:${m || '00'}`), style: fld },
            React.createElement("option", { value: "" }, "--"),
            hours.map(hh => React.createElement("option", { key: hh, value: hh }, hh))),
        React.createElement("span", { style: { color: C.text } }, ":"),
        React.createElement("select", { value: m || '', onChange: e => onChange(`${h || '00'}:${e.target.value}`), style: fld },
            React.createElement("option", { value: "" }, "--"),
            minutes.map(mm => React.createElement("option", { key: mm, value: mm }, mm)))));
}
/* ======================================================================
   FX UI v2 — KPI donuts and gauges, profile, three visual styles, color picker, trade entry form
   ====================================================================== */
const $h = React.createElement;
const lumOf = (hex) => { try { const [r, g, b] = hexToRgb(String(hex)).split(',').map(Number); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; } catch (e) { return 0; } };
const clamp01 = (x) => Math.max(0, Math.min(1, Number.isFinite(x) ? x : 0));
function hexToHsl(hex) {
    const [r, g, b] = hexToRgb(String(hex)).split(',').map(n => Number(n) / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
    let hh = 0, s = 0;
    if (d) {
        s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
        hh = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
        hh *= 60;
    }
    return [Math.round(hh), Math.round(s * 100), Math.round(l * 100)];
}
function hslToHex(hh, s, l) {
    s /= 100; l /= 100;
    const k = n => (n + hh / 30) % 12, a = s * Math.min(l, 1 - l);
    const f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    const x = v => Math.round(v * 255).toString(16).padStart(2, '0');
    return '#' + x(f(0)) + x(f(8)) + x(f(4));
}
const isHex6 = (v) => /^#[0-9a-fA-F]{6}$/.test(v || '');
const MONO = "'Inter', system-ui, sans-serif";

/* ---------- Interactive donut ---------- */
function Donut({ size = 92, thickness = 12, segments = [], track, C, centerTop, centerSub, hoverable = true }) {
    const [on, setOn] = useState(false);
    const [act, setAct] = useState(-1);
    useEffect(() => { const t = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(t); }, []);
    const r = (size - thickness - 8) / 2, cx = size / 2, cy = size / 2, circ = 2 * Math.PI * r;
    const total = segments.reduce((s, x) => s + Math.max(0, x.value), 0);
    const live = segments.filter(x => x.value > 0).length;
    const gap = live > 1 ? 2.6 : 0;
    let acc = 0;
    const arcs = segments.map((sg, i) => {
        const frac = total ? Math.max(0, sg.value) / total : 0;
        const len = Math.max(0, frac * circ - (frac > 0 ? gap : 0));
        const off = acc * circ;
        acc += frac;
        const isAct = act === i;
        return $h('circle', {
            key: i, cx, cy, r, fill: 'none', stroke: sg.color, strokeWidth: isAct ? thickness + 4 : thickness,
            strokeDasharray: `${on ? len : 0} ${circ}`, strokeDashoffset: -off, transform: `rotate(-90 ${cx} ${cy})`,
            style: { transition: `stroke-dasharray .95s cubic-bezier(.16,1,.3,1) ${i * 0.09}s, stroke-width .2s, opacity .2s`, cursor: hoverable ? 'pointer' : 'default', opacity: act === -1 || isAct ? 1 : 0.4 },
            onMouseEnter: hoverable ? () => setAct(i) : undefined,
            onMouseLeave: hoverable ? () => setAct(-1) : undefined,
            onClick: hoverable ? (e) => { e.stopPropagation(); setAct(a => a === i ? -1 : i); } : undefined
        });
    });
    const inner = size - 2 * thickness - 8;
    const fitFs = (t, base, k) => Math.min(base, inner * 0.9 / (Math.max(1, String(t || '').length) * k));
    const seg = act >= 0 ? segments[act] : null;
    const top = seg ? (total ? Math.round(seg.value / total * 100) + '%' : '0%') : centerTop;
    const sub = seg ? seg.label : centerSub;
    return $h('svg', { width: size, height: size, viewBox: `0 0 ${size} ${size}`, style: { flexShrink: 0, overflow: 'visible' }, role: 'img' },
        $h('circle', { cx, cy, r, fill: 'none', stroke: track || `${C.text}14`, strokeWidth: thickness }),
        arcs,
        $h('text', { x: cx, y: cy + (sub ? 1 : size * 0.075), textAnchor: 'middle', fill: seg ? seg.color : C.text, style: { fontFamily: MONO, fontSize: fitFs(top, size * 0.205, 0.62), fontWeight: 600, transition: 'fill .2s' } }, top),
        sub ? $h('text', { x: cx, y: cy + size * 0.165, textAnchor: 'middle', fill: `${C.text}99`, style: { fontSize: fitFs(sub, size * 0.108, 0.5), fontFamily: "var(--ui-font)" } }, sub) : null);
}

/* ---------- Half-circle gauge ---------- */
function Gauge({ value, min = -1, max = 1, size = 124, C, centerTop, centerSub }) {
    const [on, setOn] = useState(false);
    useEffect(() => { const t = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(t); }, []);
    const r = size * 0.4, cx = size / 2, cy = size * 0.56, hgt = size * 0.95;
    const pt = (a) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
    const arc = (f0, f1) => { const a0 = Math.PI * (1 - f0), a1 = Math.PI * (1 - f1); const [x0, y0] = pt(a0), [x1, y1] = pt(a1); return `M${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`; };
    const frac = clamp01((value - min) / (max - min));
    const deg = -90 + (on ? frac : 0.5) * 180;
    const zones = [[0, 0.4, C.negative], [0.4, 0.6, C.accent], [0.6, 1, C.positive]];
    return $h('svg', { width: size, height: hgt, viewBox: `0 0 ${size} ${hgt}`, style: { overflow: 'visible', flexShrink: 0 } },
        zones.map(([a, b, c], i) => $h('path', { key: i, d: arc(a + 0.012, b - 0.012), fill: 'none', stroke: c, strokeWidth: size * 0.085, strokeLinecap: 'round', opacity: 0.9 })),
        $h('g', { style: { transformOrigin: `${cx}px ${cy}px`, transform: `rotate(${deg}deg)`, transition: 'transform 1.1s cubic-bezier(.16,1,.3,1)' } },
            $h('line', { x1: cx, y1: cy, x2: cx, y2: cy - r + 4, stroke: C.text, strokeWidth: 2.4, strokeLinecap: 'round' })),
        $h('circle', { cx, cy, r: 5, fill: C.text }),
        $h('text', { x: cx, y: cy + size * 0.21, textAnchor: 'middle', fill: C.text, style: { fontFamily: MONO, fontSize: size * 0.14, fontWeight: 600 } }, centerTop),
        centerSub ? $h('text', { x: cx, y: cy + size * 0.33, textAnchor: 'middle', fill: `${C.text}88`, style: { fontSize: size * 0.09, fontFamily: "var(--ui-font)" } }, centerSub) : null);
}

/* ---------- Sparkline ---------- */
function Spark({ data, color, C, height = 46 }) {
    const [on, setOn] = useState(false);
    useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t); }, []);
    if (!data || data.length < 2)
        return $h('div', { className: 'kpi-sub' }, 'At least 2 trades are needed for the chart');
    const W = 220, H = height, mn = Math.min(...data), mx = Math.max(...data), rg = (mx - mn) || 1;
    const pts = data.map((v, i) => [i / (data.length - 1) * W, H - 4 - (v - mn) / rg * (H - 10)]);
    const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
    const gid = 'spk' + Math.abs(Math.round(data[data.length - 1] * 7 + data.length));
    return $h('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'none', style: { width: '100%', height, display: 'block', marginTop: 8 } },
        $h('defs', null, $h('linearGradient', { id: gid, x1: 0, y1: 0, x2: 0, y2: 1 },
            $h('stop', { offset: '0%', stopColor: color, stopOpacity: 0.35 }), $h('stop', { offset: '100%', stopColor: color, stopOpacity: 0 }))),
        $h('path', { d: d + `L${W} ${H}L0 ${H}Z`, fill: `url(#${gid})`, style: { opacity: on ? 1 : 0, transition: 'opacity 1s .4s' } }),
        $h('path', { d, fill: 'none', stroke: color, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1, strokeDasharray: 1, strokeDashoffset: on ? 0 : 1, style: { transition: 'stroke-dashoffset 1.3s cubic-bezier(.16,1,.3,1)' }, vectorEffect: 'non-scaling-stroke' }));
}

function BarPair({ a, b, C }) {
    const [on, setOn] = useState(false);
    useEffect(() => { const t = setTimeout(() => setOn(true), 80); return () => clearTimeout(t); }, []);
    const mx = Math.max(Math.abs(a.value), Math.abs(b.value), 0.0001);
    const row = (x) => $h('div', { className: 'kpi-bar-row', key: x.label },
        $h('div', { className: 'kpi-bar-head' }, $h('span', null, x.label), $h('b', { style: { color: x.color, fontFamily: MONO } }, x.text)),
        $h('div', { className: 'kpi-bar-track' }, $h('div', { className: 'kpi-bar-fill', style: { width: on ? Math.max(3, Math.abs(x.value) / mx * 100) + '%' : '0%', background: x.color } })));
    return $h('div', { style: { display: 'grid', gap: 9, width: '100%' } }, row(a), row(b));
}

function KCard({ C, title, hint, wide, glow, children }) {
    const [info, setInfo] = useState(false);
    return $h('div', { className: 'kpi-card glass-effect' + (wide ? ' kpi-wide' : ''), style: { '--kg': glow || C.accent } },
        $h('div', { className: 'kpi-top' },
            $h('span', { className: 'kpi-title' }, title),
            $h('button', { type: 'button', className: 'kpi-i', 'aria-label': 'Info', onClick: () => setInfo(v => !v) }, info ? '×' : 'i')),
        info ? $h('div', { className: 'kpi-hint' }, hint) : children);
}
const LegRow = ({ color, label, value }) => $h('div', { className: 'kpi-leg-row' },
    $h('i', { style: { background: color } }), $h('span', null, label), $h('b', null, value));

const ChevronR = (p) => React.createElement(Icon, { ...p }, React.createElement("polyline", { points: "9 18 15 12 9 6" }));
const ChevronD = (p) => React.createElement(Icon, { ...p }, React.createElement("polyline", { points: "6 9 12 15 18 9" }));
const UserIcon = (p) => React.createElement(Icon, { ...p }, React.createElement("circle", { cx: "12", cy: "8", r: "4" }), React.createElement("path", { d: "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" }));
const CardIcon = (p) => React.createElement(Icon, { ...p }, React.createElement("rect", { x: "2", y: "5", width: "20", height: "14", rx: "3" }), React.createElement("line", { x1: "2", y1: "10", x2: "22", y2: "10" }));
const BookIcon = (p) => React.createElement(Icon, { ...p }, React.createElement("path", { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20" }), React.createElement("path", { d: "M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" }));
const ArrowRight = (p) => React.createElement(Icon, { ...p }, React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" }), React.createElement("polyline", { points: "12 5 19 12 12 19" }));
function QuickLog({ onClick }) {
    return $h('button', { type: 'button', className: 'qlog glass-effect', onClick },
        $h('span', { className: 'ql-ic' }, $h(Plus, { size: 22 })),
        $h('span', { className: 'ql-txt' }, $h('b', null, 'Log trade'), $h('small', null, 'Symbol · Entry · Risk')),
        $h('span', { className: 'ql-go' }, $h(ArrowRight, { size: 20 })));
}
const LogOutIcon = (p) => React.createElement(Icon, { ...p }, React.createElement("path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }), React.createElement("polyline", { points: "16 17 21 12 16 7" }), React.createElement("line", { x1: "21", y1: "12", x2: "9", y2: "12" }));

/* ---------- KPI board: one hero card + a swipeable row of metric cards ---------- */
function KpiBoard({ C, stats, rStats, equityCurve, trades, netPnlAnimated, balance, onMore }) {
    const [excl, setExcl] = useState(false);
    const pos = C.positive, neg = C.negative, acc = C.accent;
    const wins = stats.wins, losses = stats.losses, bes = stats.bes || 0;
    const wr = excl ? stats.winRateExclBE : stats.winRate;
    const wrSegs = excl
        ? [{ value: wins, color: pos, label: 'Win' }, { value: losses, color: neg, label: 'Loss' }]
        : [{ value: wins, color: pos, label: 'Win' }, { value: losses, color: neg, label: 'Loss' }, { value: bes, color: acc, label: 'Break-even' }];
    const pf = stats.profitFactor;
    const pfShown = pf === Infinity ? 3 : Math.min(3, pf);
    const pfColor = pf >= 1.5 ? pos : pf >= 1 ? acc : neg;
    const pfText = pf === Infinity ? '∞' : fmt(pf, 2);
    const buys = trades.filter(t => t.direction === 'Buy').length, sells = trades.length - buys;
    const ratio = stats.avgLoss > 0 ? stats.avgWin / stats.avgLoss : (stats.avgWin > 0 ? Infinity : 0);
    const expR = stats.avgLoss > 0 ? stats.expectancy / stats.avgLoss : 0;
    const netColor = stats.netPnl >= 0 ? pos : neg;
    const eq = (equityCurve || []).map(e => e.equity);
    const sgn = (v) => (v >= 0 ? '+' : '');
    const planKnown = trades.filter(t => t.followedPlan === 'yes' || t.followedPlan === 'no');
    const planYes = planKnown.filter(t => t.followedPlan === 'yes').length, planNo = planKnown.length - planYes;
    const planRate = planKnown.length ? planYes / planKnown.length * 100 : null;
    const planColor = planRate === null ? acc : planRate >= 80 ? pos : planRate >= 60 ? acc : neg;
    const scoredT = trades.filter(t => typeof t.ruleScore === 'number');
    const ruleLine = scoredT.length ? $h('div', { className: 'kpi-sub', style: { marginTop: 8 } }, `Plan rule score: ${fmt(scoredT.reduce((x, t) => x + t.ruleScore, 0) / scoredT.length)} / 100`) : null;
    const stat = (l, v) => $h('div', { className: 'kh-stat', key: l }, $h('small', null, l), $h('b', null, v));
    const hero = $h('div', { className: 'kpi-hero glass-effect', style: { '--hg': netColor } },
        $h('div', { className: 'kh-top' },
            $h('span', { className: 'kh-tag' }, $h('i', { style: { background: netColor } }), 'Net P/L'),
            balance > 0 && $h('span', { className: 'kh-chip', style: { color: netColor, background: `${netColor}26` } }, `${sgn(stats.netPnl)}${fmt(stats.netPnl / balance * 100, 1)}%`)),
        $h('div', { className: 'kh-big', style: { color: netColor } }, `${sgn(netPnlAnimated)}${money(netPnlAnimated)}`),
        $h('div', { className: 'kh-sub' }, `Total R ${sgn(rStats.totalR)}${fmt(rStats.totalR, 2)}`),
        $h('div', { className: 'kh-chart' }, $h(Spark, { data: eq, color: netColor, C, height: 124 })),
        $h('div', { className: 'kh-pill' },
            $h('div', { className: 'kh-stats' }, stat('Win rate', `${fmt(stats.winRate, 0)}%`), stat('Profit factor', pfText), stat('Trades', fmt(stats.total))),
            $h('button', { type: 'button', className: 'kh-go', 'aria-label': 'See all', onClick: onMore }, $h(ArrowRight, { size: 20 }))));
    return $h('div', { className: 'kpi-board' }, hero,
        $h('div', { className: 'kpi-scroll' },
            $h(KCard, { C, title: 'Win rate', glow: pos, hint: 'Percentage of winning trades. The “Without BE” toggle removes break-even trades from the denominator. Tap any donut segment.' },
                $h('div', { className: 'kpi-row' },
                    $h(Donut, { C, size: 92, thickness: 12, segments: wrSegs, centerTop: `${fmt(wr, 0)}%`, centerSub: excl ? 'Without BE' : 'All trades' }),
                    $h('div', { className: 'kpi-leg' },
                        $h(LegRow, { color: pos, label: 'Win', value: wins }),
                        $h(LegRow, { color: neg, label: 'Loss', value: losses }),
                        !excl && $h(LegRow, { color: acc, label: 'BE', value: bes }))),
                $h('div', { className: 'kpi-seg' },
                    $h('button', { type: 'button', className: !excl ? 'on' : '', onClick: () => setExcl(false) }, 'With BE'),
                    $h('button', { type: 'button', className: excl ? 'on' : '', onClick: () => setExcl(true) }, 'Without BE'))),
            $h(KCard, { C, title: 'Profit factor', glow: pfColor, hint: 'Gross profit ÷ gross loss. Below 1 is a loss, 1 to 1.5 is borderline, above 1.5 is good and above 2 is excellent.' },
                $h('div', { className: 'kpi-row' },
                    $h(Donut, { C, size: 92, thickness: 11, hoverable: false, segments: [{ value: pfShown, color: pfColor, label: '' }, { value: 3 - pfShown, color: 'transparent', label: '' }], centerTop: pfText, centerSub: 'of 3' }),
                    $h('div', { className: 'kpi-leg' },
                        $h(LegRow, { color: pos, label: 'Gross profit', value: `${money(stats.grossProfit)}` }),
                        $h(LegRow, { color: neg, label: 'Gross loss', value: `${money(stats.grossLoss)}` })))),
            $h(KCard, { C, title: 'Plan adherence', glow: planColor, hint: 'Percentage of trades you marked “followed plan” when logging. Trades without an answer are not counted.' },
                planRate === null
                    ? $h('div', { className: 'kpi-sub' }, 'You haven\'t answered this question when logging trades yet')
                    : $h('div', { className: 'kpi-row' },
                        $h(Donut, { C, size: 92, thickness: 12, segments: [{ value: planYes, color: pos, label: 'Followed plan' }, { value: planNo, color: neg, label: 'Off plan' }], centerTop: `${fmt(planRate, 0)}%`, centerSub: 'Followed plan' }),
                        $h('div', { className: 'kpi-leg' },
                            $h(LegRow, { color: pos, label: 'Followed plan', value: planYes }),
                            $h(LegRow, { color: neg, label: 'Off plan', value: planNo }))), ruleLine),
            $h(KCard, { C, title: 'Average win / loss', glow: acc, hint: 'Ratio of the average winning trade to the average losing trade. The higher the number, the more you stay profitable even with a lower win rate.' },
                $h('div', { className: 'kpi-row' },
                    $h(Donut, { C, size: 92, thickness: 12, segments: [{ value: stats.avgWin, color: pos, label: 'Average win' }, { value: stats.avgLoss, color: neg, label: 'Average loss' }], centerTop: ratio === Infinity ? '∞' : `1:${fmt(ratio, 1)}`, centerSub: 'Win to loss' }),
                    $h('div', { className: 'kpi-leg' },
                        $h(LegRow, { color: pos, label: 'Profit', value: `+${money(stats.avgWin)}` }),
                        $h(LegRow, { color: neg, label: 'Loss', value: `-${money(stats.avgLoss)}` })))),
            $h(KCard, { C, title: 'Expectancy', glow: stats.expectancy >= 0 ? pos : neg, hint: 'Average profit or loss per trade. A needle on the green side means the system is positive over the long run (scale in R).' },
                $h('div', { className: 'kpi-row', style: { justifyContent: 'center' } },
                    $h(Gauge, { C, value: expR, min: -1, max: 1, size: 132, centerTop: `${sgn(stats.expectancy)}${money(stats.expectancy, 1)}`, centerSub: 'per trade' }))),
            $h(KCard, { C, title: 'Number of trades', glow: acc, hint: 'Total number of trades and the buy/sell split. Tap any segment to see its percentage.' },
                $h('div', { className: 'kpi-row' },
                    $h(Donut, { C, size: 92, thickness: 12, segments: [{ value: buys, color: pos, label: 'Buy' }, { value: sells, color: neg, label: 'Sell' }], centerTop: String(stats.total), centerSub: 'trades' }),
                    $h('div', { className: 'kpi-leg' },
                        $h(LegRow, { color: pos, label: 'Buy', value: buys }),
                        $h(LegRow, { color: neg, label: 'Sell', value: sells })))),
            $h(KCard, { C, title: 'Growth vs. drawdown', glow: acc, hint: 'Largest continuous equity run-up versus the largest drop from a peak. If the red bar gets close to the green one, review your risk management.' },
                $h(BarPair, { C, a: { label: 'Max run-up', value: stats.maxRunUp, text: `+${money(stats.maxRunUp)}`, color: pos }, b: { label: 'Max drawdown', value: stats.maxDD, text: `-${money(stats.maxDD)}`, color: neg } })),
            $h(KCard, { C, title: 'Best / Worst', glow: acc, hint: 'Largest single-trade profit and largest single-trade loss. The gap between them shows whether your losses are under control.' },
                $h(BarPair, { C, a: { label: 'Best trade', value: stats.best, text: `+${money(stats.best)}`, color: pos }, b: { label: 'Worst trade', value: Math.abs(stats.worst), text: `${money(stats.worst)}`, color: neg } }))));
}

/* ===== Slides: swipeable pager that grows/shrinks with the active slide ===== */
function SlideHead({ title, text }) {
    return $h('div', { className: 'sh' }, $h('h2', null, title), text ? $h('p', null, text) : null);
}
function PageShell({ page, sub, onSub, dir, children }) {
    const kids = React.Children.toArray(children);
    const isSlide = (k) => k && k.props && typeof k.props.className === 'string' && /(^|\s)slide(\s|$)/.test(k.props.className);
    const slides = kids.filter(isSlide), rest = kids.filter(k => !isSlide(k));
    const track = useRef(null), cur = useRef(sub), onSubRef = useRef(onSub);
    onSubRef.current = onSub;
    const rtl = () => document.documentElement.dir === 'rtl';
    const pos = () => { const el = track.current; return el ? Math.abs(el.scrollLeft) / Math.max(1, el.clientWidth) : 0; };
    const layout = () => {
        const el = track.current; if (!el || !el.children.length) return;
        const f = pos(), a = Math.max(0, Math.min(el.children.length - 1, Math.floor(f))), b = Math.min(el.children.length - 1, a + 1), t = f - a;
        const ha = el.children[a].offsetHeight, hb = el.children[b].offsetHeight, hh = ha + (hb - ha) * t;
        if (hh > 0) el.style.height = hh + 'px';
    };
    const goto = (i, smooth) => { const el = track.current; if (!el) return; el.scrollTo({ left: (rtl() ? -1 : 1) * i * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' }); };
    useEffect(() => { goto(sub, false); layout(); }, []);
    useEffect(() => { if (cur.current !== sub) { cur.current = sub; goto(sub, true); } }, [sub]);
    useEffect(() => {
        const el = track.current; if (!el) return;
        let raf = 0, t = 0;
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(() => { raf = 0; layout(); });
            clearTimeout(t);
            t = setTimeout(() => { const i = Math.max(0, Math.min(slides.length - 1, Math.round(pos()))); if (i !== cur.current) { cur.current = i; onSubRef.current(i); } }, 70);
        };
        el.addEventListener('scroll', onScroll, { passive: true });
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => layout()) : null;
        if (ro) Array.prototype.forEach.call(el.children, (c) => ro.observe(c));
        const onWin = () => { goto(cur.current, false); layout(); };
        window.addEventListener('resize', onWin);
        return () => { el.removeEventListener('scroll', onScroll); if (ro) ro.disconnect(); window.removeEventListener('resize', onWin); clearTimeout(t); if (raf) cancelAnimationFrame(raf); };
    }, [slides.length]);
    return $h('div', { className: 'page-fade pg-' + (dir || 'f'), 'data-page': page },
        rest,
        $h('div', { className: 'dots', 'aria-hidden': true }, slides.map((_, i) => $h('i', { key: i, className: i === sub ? 'on' : '' }))),
        $h('div', { className: 'pager', ref: track }, slides.map((sl, i) => React.cloneElement(sl, { key: sl.key == null ? i : sl.key, 'aria-hidden': i !== sub }))));
}

function CostsCard({ C, stats, pips }) {
    const tc = stats.totalCommission + stats.totalSwap, imp = Math.abs(stats.netPnl) > 0 ? tc / Math.abs(stats.netPnl) * 100 : 0;
    const cell = (l, v, c) => $h('div', { className: 'cc-cell', key: l }, $h('small', null, l), $h('b', { style: c ? { color: c } : null }, v));
    return $h('div', { className: 'glass-effect' },
        $h('div', { className: 'sec-h' }, 'Pips & costs'),
        $h('div', { className: 'cc-grid' },
            cell('Net pips', `${pips >= 0 ? '+' : ''}${fmt(pips, 1)}`, pips >= 0 ? C.positive : C.negative),
            cell('Cost impact', `${fmt(imp, 1)}%`),
            cell('Commission', money(stats.totalCommission, 2)),
            cell('Swap', money(stats.totalSwap, 2))));
}

/* ===== Trade detail: pushes in from the side, swipe from the edge to go back ===== */
const BackIcon = (p) => React.createElement(Icon, { ...p }, React.createElement("line", { x1: "19", y1: "12", x2: "5", y2: "12" }), React.createElement("polyline", { points: "12 19 5 12 12 5" }));
function useEdgeBack(onClose) {
    const ref = useRef(null), cb = useRef(onClose);
    cb.current = onClose;
    useEffect(() => {
        const el = ref.current; if (!el) return;
        let sx = 0, sy = 0, dx = 0, on = false, tracking = false;
        const rtl = () => document.documentElement.dir === 'rtl';
        const start = (e) => { if (e.touches.length !== 1) return; const x = e.touches[0].clientX, w = window.innerWidth; tracking = rtl() ? x > w - 30 : x < 30; on = false; dx = 0; sx = x; sy = e.touches[0].clientY; };
        const move = (e) => {
            if (!tracking) return;
            const q = e.touches[0], d = rtl() ? sx - q.clientX : q.clientX - sx, v = Math.abs(q.clientY - sy);
            if (!on) { if (d < 8 || v > d) { if (v > 14) tracking = false; return; } on = true; el.style.animation = 'none'; el.style.transition = 'none'; }
            dx = Math.max(0, d); el.style.transform = 'translateX(' + (rtl() ? -dx : dx) + 'px)';
            if (e.cancelable) e.preventDefault();
        };
        const end = (e) => {
            const was = on; tracking = false; on = false; if (!was) return;
            if (e && e.type !== 'touchcancel' && dx > 110) { el.style.transition = 'transform .24s cubic-bezier(.4,0,1,1)'; el.style.transform = 'translateX(' + (rtl() ? -105 : 105) + '%)'; setTimeout(() => cb.current && cb.current(true), 220); }
            else { el.style.transition = 'transform .3s cubic-bezier(.16,1,.3,1)'; el.style.transform = 'translateX(0)'; }
        };
        el.addEventListener('touchstart', start, { passive: true }); el.addEventListener('touchmove', move, { passive: false });
        el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
        return () => { el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', move); el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end); };
    }, []);
    return ref;
}
function TradeDetail({ C, trade: t, balance, onClose, onEdit, onDelete }) {
    const [leaving, setLeaving] = useState(false);
    const close = (instant) => { if (instant === true) { onClose(); return; } setLeaving(true); setTimeout(onClose, 250); };
    const ref = useEdgeBack(close);
    useEffect(() => { const k = (e) => { if (e.key === 'Escape') close(); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
    const pnl = Number(t.pnl) || 0, col = pnl >= 0 ? C.positive : C.negative, buy = t.direction === 'Buy';
    const res = resultOf(t), resCol = res === 'win' ? C.positive : res === 'loss' ? C.negative : C.accent, resLbl = res === 'win' ? 'Win' : res === 'loss' ? 'Loss' : 'Break-even';
    const r = balance > 0 ? calcTradeR(t, balance) : null;
    const E = parseFloat(t.entryPrice), S = parseFloat(t.stopLoss), T = parseFloat(t.target), X = parseFloat(t.exitPrice), fin = Number.isFinite;
    const pts = [{ k: 'SL', v: S, c: C.negative }, { k: 'Entry', v: E, c: C.accent }, { k: 'TP', v: T, c: C.positive }, { k: 'Exit', v: X, c: C.text }].filter(q => fin(q.v));
    const lo = pts.length ? Math.min(...pts.map(q => q.v)) : 0, hi = pts.length ? Math.max(...pts.map(q => q.v)) : 0, pc = (v) => hi > lo ? ((v - lo) / (hi - lo) * 96 + 2) : 50;
    const rr = typeof t.rr === 'number' ? t.rr : null, q = Number(t.quality) || 0;
    const steps = [
        { k: 'Planned', ok: fin(S) && fin(T), sub: rr ? `1 : ${fmt(rr, 2)}` : '' },
        { k: 'Entered', ok: fin(E), sub: t.time || '' },
        { k: 'Exited', ok: fin(X), sub: `${pnl >= 0 ? '+' : ''}${money(pnl)}` },
        { k: 'Reviewed', ok: !!(t.emotion || t.notes || q || t.followedPlan), sub: q ? `${q}/5` : '' },
    ];
    const mini = (l, v, c) => $h('div', { className: 'td-mini', key: l }, $h('small', null, l), $h('b', { style: c ? { color: c } : null }, v));
    const chips = [buy ? 'Buy' : 'Sell', t.session, t.timeframe, t.strategy].filter(Boolean);
    const mistakes = Array.isArray(t.mistakes) ? t.mistakes : [];
    return $h('div', { className: 'td' + (leaving ? ' leaving' : ''), ref, role: 'dialog' },
        $h('div', { className: 'td-top' },
            $h('button', { type: 'button', className: 'td-round td-back', onClick: () => close(), 'aria-label': 'Close' }, $h(BackIcon, { size: 20 })),
            $h('span', { className: 'td-title' }, 'Trade details'),
            $h('button', { type: 'button', className: 'td-round', onClick: onEdit, 'aria-label': 'Edit trade' }, $h(Edit, { size: 18 }))),
        $h('div', { className: 'td-body' },
            $h('div', { className: 'td-hero' },
                $h('h1', null, t.symbol),
                $h('div', { className: 'td-chips' }, chips.map((c, i) => $h('span', { key: i, className: i === 0 ? 'td-chip dir ' + (buy ? 'buy' : 'sell') : 'td-chip' }, c))),
                $h('div', { className: 'td-date' }, [t.date, t.day, t.time].filter(Boolean).join(' · '))),
            $h('div', { className: 'td-card glass-effect td-res' },
                $h('div', { className: 'td-res-top' }, $h('span', { className: 'td-tag', style: { color: resCol, background: `${resCol}22` } }, resLbl), r !== null && $h('span', { className: 'td-tag', style: { color: col, background: `${col}22` } }, `${r >= 0 ? '+' : ''}${fmt(r, 2)}R`)),
                $h('div', { className: 'td-pnl', style: { color: col } }, `${pnl >= 0 ? '+' : ''}${money(pnl)}`),
                $h('div', { className: 'td-minis' }, mini('Volume', t.volume || '—'), mini('Risk', `${fmt(Number(t.riskPercent) || 0, 1)}%`), mini('Risk/Reward', rr ? `1 : ${fmt(rr, 2)}` : '—'))),
            pts.length >= 2 && hi > lo && $h('div', { className: 'td-card glass-effect' },
                $h('div', { className: 'sec-h' }, 'Price map'),
                $h('div', { className: 'tf-ladder td-ladder' },
                    $h('div', { className: 'tf-lad-line' }),
                    fin(E) && fin(S) && $h('div', { className: 'tf-lad-zone', style: { left: pc(Math.min(E, S)) + '%', width: Math.abs(pc(E) - pc(S)) + '%', background: `${C.negative}55` } }),
                    fin(E) && fin(T) && $h('div', { className: 'tf-lad-zone', style: { left: pc(Math.min(E, T)) + '%', width: Math.abs(pc(E) - pc(T)) + '%', background: `${C.positive}55` } }),
                    pts.map(o => $h('div', { key: o.k, className: 'tf-lad-pt', style: { left: pc(o.v) + '%' } }, $h('i', { style: { background: o.c } }), $h('small', { style: { color: o.c } }, o.k)))),
                $h('div', { className: 'td-prices' }, [['Entry', t.entryPrice], ['Stop loss', t.stopLoss], ['Target', t.target], ['Exit', t.exitPrice]].filter(x => x[1]).map(x => $h('div', { key: x[0] }, $h('small', null, x[0]), $h('b', null, x[1]))))),
            $h('div', { className: 'td-card glass-effect' },
                $h('div', { className: 'sec-h' }, 'Timeline'),
                $h('div', { className: 'td-steps' }, steps.map((st, i) => $h('div', { key: st.k, className: 'td-step' + (st.ok ? ' ok' : '') },
                    $h('span', { className: 'td-dot' }, st.ok ? '✓' : ''), $h('b', null, st.k), $h('small', null, st.sub || '—'))))),
            (t.emotion || t.followedPlan || q || mistakes.length > 0 || typeof t.ruleScore === 'number') && $h('div', { className: 'td-card glass-effect' },
                $h('div', { className: 'sec-h' }, 'Execution'),
                $h('div', { className: 'td-rows' },
                    t.emotion && $h('div', { className: 'td-row' }, $h('span', null, 'Emotion'), $h('b', null, t.emotion)),
                    t.followedPlan && $h('div', { className: 'td-row' }, $h('span', null, 'Plan adherence'), $h('b', { style: { color: t.followedPlan === 'yes' ? C.positive : C.negative } }, t.followedPlan === 'yes' ? 'Followed plan' : 'Off plan')),
                    q > 0 && $h('div', { className: 'td-row' }, $h('span', null, 'Execution quality'), $h('b', { className: 'td-stars', style: { color: C.accent } }, '★'.repeat(q) + '☆'.repeat(5 - q))),
                    typeof t.ruleScore === 'number' && $h('div', { className: 'td-row' }, $h('span', null, 'Rule score'), $h('b', null, `${t.ruleScore} / 100`)),
                    mistakes.length > 0 && $h('div', { className: 'td-row col' }, $h('span', null, 'Mistakes'), $h('div', { className: 'td-chips' }, mistakes.map((m, i) => $h('span', { key: i, className: 'td-chip warn' }, m)))))),
            t.notes && $h('div', { className: 'td-card glass-effect' }, $h('div', { className: 'sec-h' }, 'Notes'), $h('p', { className: 'td-notes' }, t.notes))),
        $h('div', { className: 'td-foot' },
            $h('button', { type: 'button', className: 'td-btn ghost', onClick: () => { if (window.confirm('Delete this trade? This cannot be undone.')) onDelete(); } }, 'Delete'),
            $h('button', { type: 'button', className: 'td-btn', onClick: onEdit }, 'Edit')));
}

/* ---------- Recent trades (home) ---------- */
function RecentTrades({ C, trades, balance, onEdit, onAll }) {
    const rows = [...trades].sort((a, b) => byDayTime(b, a)).slice(0, 5);
    if (!rows.length) return null;
    return $h('div', { className: 'rt' },
        $h('div', { className: 'sec-row' }, $h('div', { className: 'sec-h' }, 'Recent trades'), $h('button', { type: 'button', className: 'sec-link', onClick: onAll }, 'See all')),
        $h('div', { className: 'rt-list glass-effect' }, rows.map(t => {
            const pnl = Number(t.pnl) || 0, col = pnl >= 0 ? C.positive : C.negative, buy = t.direction === 'Buy', dc = buy ? C.positive : C.negative;
            return $h('button', { key: t.id, type: 'button', className: 'rt-row', onClick: () => onEdit(t) },
                $h('span', { className: 'rt-dir', style: { background: `${dc}22`, color: dc } }, buy ? $h(TrendingUp, { size: 17 }) : $h(TrendingDown, { size: 17 })),
                $h('span', { className: 'rt-main' }, $h('b', null, t.symbol), $h('small', null, [t.date, t.time, t.session].filter(Boolean).join(' · '))),
                $h('span', { className: 'rt-pnl' }, $h('b', { style: { color: col } }, `${pnl >= 0 ? '+' : ''}${money(pnl)}`), balance > 0 && $h('small', null, `${pnl >= 0 ? '+' : ''}${fmt(calcTradeR(t, balance), 2)}R`)));
        })));
}

/* ---------- "More" sheet ---------- */
function MoreList({ C, groups, stats }) {
    const h = React.createElement;
    return h('div', { className: 'mm-body mr-wrap' },
        groups.map((g, gi) => h('div', { key: gi, className: 'mr-group' },
            g.title ? h('div', { className: 'mr-title' }, g.title) : null,
            h('div', { className: 'mr-card' }, g.rows.map((r, i) => {
                const Ico = r.icon, isSw = r.toggle !== undefined;
                const kids = [
                    h('span', { key: 'i', className: 'mr-ic' }, h(Ico, { size: 18 })),
                    h('span', { key: 'l', className: 'mr-lbl' }, r.label),
                    r.value ? h('span', { key: 'v', className: 'mr-val' }, r.value) : null,
                    r.chip ? h('span', { key: 'c', className: 'mr-val', 'data-lang-chip': '', 'data-no-i18n': '' }, langChipText()) : null,
                    isSw ? h('span', { key: 't', className: 'sw' + (r.toggle ? ' on' : '') }, h('i', null)) : (r.chip ? null : h(ChevronR, { key: 'ch', size: 16, className: 'mr-chev' })),
                ];
                const cls = 'mr' + (r.danger ? ' danger' : '');
                return r.href
                    ? h('a', { key: i, className: cls, href: r.href, target: '_blank', rel: 'noopener' }, kids)
                    : h('button', { key: i, type: 'button', className: cls, onClick: r.onClick, role: isSw ? 'switch' : undefined, 'aria-checked': isSw ? !!r.toggle : undefined }, kids);
            })))),
        (SUPPORT_WA || SUPPORT_IG) && h('div', { className: 'mr-group' }, h('div', { className: 'mr-title' }, 'Support & contact'), h(SupportLinks, null)),
        h('div', { className: 'mr-foot' }, h('span', null, stats.total), ' trades · ', h('span', { style: { color: C.positive } }, stats.wins), ' wins · ', h('span', { style: { color: C.negative } }, stats.losses), ' losses'));
}

/* ---------- Custom color picker (no native input) ---------- */
const COLOR_SWATCHES = ['#8B5E3C', '#B88A6A', '#D4A373', '#E8C9A6', '#4A5D4E', '#7BBFA4', '#5A8F7B', '#C26B5A', '#E08C7B', '#F5F2EB', '#26211C', '#1E1A16', '#3B82F6', '#8B5CF6', '#EC4899', '#F59E0B'];
function ColorField({ label, icon, value, onChange, C }) {
    const [open, setOpen] = useState(false);
    const [hex, setHex] = useState(value);
    useEffect(() => { setHex(value); }, [value]);
    const [hh, ss, ll] = hexToHsl(isHex6(value) ? value : '#888888');
    const setHsl = (a, b, c) => onChange(hslToHex(a, b, c));
    const slider = (min, max, v, onC, bg) => $h('input', { type: 'range', min, max, value: v, onChange: e => onC(Number(e.target.value)), className: 'cp-range', style: { background: bg } });
    return $h('div', { className: 'cp-row' + (open ? ' open' : '') },
        $h('button', { type: 'button', className: 'cp-head', onClick: () => setOpen(o => !o) },
            $h('span', { className: 'cp-lbl' }, $h('span', { style: { opacity: 0.7 } }, icon), ' ', label),
            $h('span', { className: 'cp-val' }, $h('code', null, value), $h('i', { className: 'cp-sw', style: { background: value } }))),
        open && $h('div', { className: 'cp-pop dropdown-open' },
            $h('div', { className: 'cp-swatches' }, COLOR_SWATCHES.map(c => $h('button', { key: c, type: 'button', 'aria-label': c, className: 'cp-s' + (c.toLowerCase() === String(value).toLowerCase() ? ' on' : ''), style: { background: c }, onClick: () => onChange(c) }))),
            $h('div', { className: 'cp-sl' }, $h('span', null, 'Hue'), slider(0, 360, hh, v => setHsl(v, ss, ll), 'linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)')),
            $h('div', { className: 'cp-sl' }, $h('span', null, 'Saturation'), slider(0, 100, ss, v => setHsl(hh, v, ll), `linear-gradient(90deg,${hslToHex(hh, 0, ll)},${hslToHex(hh, 100, ll)})`)),
            $h('div', { className: 'cp-sl' }, $h('span', null, 'Lightness'), slider(0, 100, ll, v => setHsl(hh, ss, v), `linear-gradient(90deg,#000,${hslToHex(hh, ss, 50)},#fff)`)),
            $h('div', { className: 'cp-hex' }, $h('span', null, 'HEX code'),
                $h('input', { value: hex, dir: 'ltr', maxLength: 7, onChange: e => { let v = e.target.value.trim(); if (v && v[0] !== '#')
                        v = '#' + v; setHex(v); if (isHex6(v))
                        onChange(v); } }))));
}

/* ---------- Styles and themes matching the site ---------- */
const UI_STYLES = [
    { id: 'glass', name: 'Glassmorphism', desc: 'Frosted glass with blur' },
    { id: 'clay', name: 'Claymorphism', desc: 'Raised, soft and puffy' },
    { id: 'neu', name: 'Neumorphism', desc: 'Same color as the background, with soft shadows' },
    { id: 'flat', name: 'Minimal', desc: 'Flat and quiet' },
];
const BLOG_PRESETS = [
    { name: 'Dark brown (matches the site)', bg: '#1E1A16', bgAlt: '#26211C', bgCard: '#26211C', accent: '#D4A373', positive: '#7BBFA4', negative: '#E08C7B', text: '#F2EAD9', navColor: '#8B5E3C' },
    { name: 'Light cream (matches the site)', bg: '#F5F2EB', bgAlt: '#EFEBE3', bgCard: '#FAF8F4', accent: '#8B5E3C', positive: '#4A7C69', negative: '#C26B5A', text: '#3E2C1F', navColor: '#8B5E3C' },
];
function StylePreview({ id, C }) {
    const light = lumOf(C.bg) > 0.6;
    const dk = light ? 'rgba(150,125,100,.4)' : 'rgba(0,0,0,.5)', lt = light ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.06)';
    const base = { height: 54, borderRadius: id === 'neu' ? 14 : 20, position: 'relative', overflow: 'hidden' };
    let st;
    if (id === 'clay')
        st = { ...base, background: `linear-gradient(145deg, ${C.bgCard}, ${C.bg})`, boxShadow: `7px 7px 14px ${dk}, -5px -5px 11px ${lt}, inset 2px 2px 4px rgba(255,255,255,.12), inset -3px -3px 6px rgba(0,0,0,.14)` };
    else if (id === 'neu')
        st = { ...base, background: C.bg, boxShadow: `6px 6px 12px ${dk}, -6px -6px 12px ${lt}` };
    else if (id === 'flat')
        st = { ...base, background: C.bgCard, border: `1px solid ${C.text}26` };
    else
        st = { ...base, background: `linear-gradient(135deg, ${C.accent}55, ${C.positive}33)`, border: '1px solid rgba(255,255,255,.28)', backdropFilter: 'blur(8px)', boxShadow: '0 8px 24px rgba(0,0,0,.25), inset 0 1px 0 rgba(255,255,255,.35)' };
    return $h('div', { style: st },
        $h('div', { style: { position: 'absolute', top: 10, insetInlineStart: 12, width: 26, height: 8, borderRadius: 5, background: C.accent, opacity: 0.9 } }),
        $h('div', { style: { position: 'absolute', bottom: 10, insetInlineStart: 12, width: 44, height: 6, borderRadius: 4, background: `${C.text}33` } }),
        $h('div', { style: { position: 'absolute', top: 12, insetInlineEnd: 12, width: 18, height: 18, borderRadius: '50%', background: id === 'neu' ? C.bg : C.positive, boxShadow: id === 'neu' ? `inset 2px 2px 4px ${dk}, inset -2px -2px 4px ${lt}` : 'none' } }));
}
function PersonalizationPanel({ theme, updateTheme, resetTheme }) {
    const [tab, setTab] = useState('style');
    const C = theme;
    useEffect(() => { try { document.documentElement.style.background = C.bg; document.body.style.background = C.bg; const m = document.querySelector('meta[name=theme-color]'); if (m) m.setAttribute('content', C.bg); } catch (e) { } }, [C.bg]);
    const tabs = [['style', '🧩 Style'], ['preset', '🎨 Presets'], ['custom', '🎛️ Custom colors']];
    const all = [...BLOG_PRESETS, ...PRESET_THEMES];
    const rows = [
        { key: 'accent', label: 'Main color', icon: '✦' }, { key: 'navColor', label: 'Bottom bar color', icon: '💠' },
        { key: 'positive', label: 'Profit color', icon: '📈' }, { key: 'negative', label: 'Loss color', icon: '📉' },
        { key: 'text', label: 'Text color', icon: '✏️' }, { key: 'bg', label: 'Main background', icon: '🖼️' }, { key: 'bgCard', label: 'Card background', icon: '📋' },
    ];
    return $h('div', { className: 'pz' },
        $h('div', { className: 'pz-tabs', style: { background: `${C.text}0d` } }, tabs.map(([k, l]) => $h('button', { key: k, type: 'button', className: tab === k ? 'on' : '', onClick: () => setTab(k) }, l))),
        tab === 'style' && $h('div', { className: 'pz-styles' },
            UI_STYLES.map(s => $h('button', { key: s.id, type: 'button', className: 'pz-style' + ((C.ui || 'clay') === s.id ? ' on' : ''), onClick: () => updateTheme({ ui: s.id }) },
                $h(StylePreview, { id: s.id, C }),
                $h('div', { className: 'pz-style-t' }, s.name, (C.ui || 'clay') === s.id ? ' ✓' : ''),
                $h('div', { className: 'pz-style-d' }, s.desc)))),
        tab === 'preset' && $h('div', { className: 'pz-presets' }, all.map((p, i) => {
            const active = C.accent === p.accent && C.bg === p.bg && C.positive === p.positive;
            return $h('button', { key: i, type: 'button', className: 'pz-preset' + (active ? ' on' : ''), onClick: () => updateTheme(p) },
                $h('span', { className: 'pz-dots' }, [p.bg, p.bgCard, p.accent, p.positive, p.negative].map((c, j) => $h('i', { key: j, style: { background: c } }))),
                $h('span', null, p.name, active ? ' ✓' : ''));
        })),
        tab === 'custom' && $h('div', null,
            $h('div', { className: 'pz-note' }, 'Tap any row to open the color picker. Changes are applied and saved automatically.'),
            rows.map(r => $h(ColorField, { key: r.key, label: r.label, icon: r.icon, value: C[r.key], C, onChange: (v) => updateTheme({ [r.key]: v }) }))),
        $h('button', { type: 'button', onClick: resetTheme, className: 'pz-reset' }, $h(RotateCcw, { size: 13 }), ' Reset to default'));
}

/* ---------- Profile ---------- */
function ProfileModal({ C, user, userName, setUserName, stats, trades, balance, onClose, onAppearance, onPass, onBackup, onLogout, sub, onSub }) {
    const [nm, setNm] = useState(userName || '');
    const boxRef = useSheetDrag(onClose);
    const [goal, setGoal] = useState('');
    useEffect(() => { (async () => { try {
        const g = await storage.get('journal-goal');
        if (g && g.value)
            setGoal(g.value);
    }
    catch (e) { } })(); }, []);
    useEffect(() => { const h2 = e => { if (e.key === 'Escape')
        onClose(); }; window.addEventListener('keydown', h2); return () => window.removeEventListener('keydown', h2); }, []);
    const [nmSaved, setNmSaved] = useState(false);
    const nmDirty = nm.trim().length >= 2 && nm.trim() !== userName;
    const saveName = () => { const n = nm.trim(); if (n.length < 2)
        return; setUserName(n); try {
        storage.set('journal-username', n);
    }
    catch (e) { } setNmSaved(true); setTimeout(() => setNmSaved(false), 2400); };
    const saveGoal = (v) => { setGoal(v); try {
        storage.set('journal-goal', v);
    }
    catch (e) { } };
    const sorted = [...trades].sort((a, b) => (`${a.date || ''} ${a.time || '00:00'}`).localeCompare(`${b.date || ''} ${b.time || '00:00'}`) || Number(a.id || 0) - Number(b.id || 0));
    let curW = 0, bestW = 0;
    sorted.forEach(t => { const r = resultOf(t); if (r === 'win') {
        curW++;
        bestW = Math.max(bestW, curW);
    }
    else if (r === 'loss')
        curW = 0; });
    const lastRes = sorted.length ? resultOf(sorted[sorted.length - 1]) : '';
    let streak = 0;
    for (let i = sorted.length - 1; i >= 0; i--) {
        if (resultOf(sorted[i]) === lastRes)
            streak++;
        else
            break;
    }
    const days = new Set(sorted.map(t => t.date)).size;
    const since = sorted.length ? sorted[0].date : '';
    const mk = toLocalISODate(new Date()).slice(0, 7);
    const monthPnl = trades.filter(t => String(t.date || '').startsWith(mk)).reduce((s, t) => s + (Number(t.pnl) || 0), 0);
    const goalN = parseFloat(goal) || 0;
    const goalPct = goalN > 0 ? clamp01(monthPnl / goalN) : 0;
    const bySym = trades.length ? groupBy(trades, 'symbol') : [], bySes = trades.length ? groupBy(trades, 'session') : [], byDay = trades.length ? groupBy(trades, 'day').filter(x => x.name && x.name !== 'undefined') : [];
    const avgRisk = trades.length ? trades.reduce((s, t) => s + (Number(t.riskPercent) || 0), 0) / trades.length : 0;
    const planKnown = trades.filter(t => t.followedPlan === 'yes' || t.followedPlan === 'no');
    const planRate = planKnown.length ? planKnown.filter(t => t.followedPlan === 'yes').length / planKnown.length * 100 : null;
    const disciplined = trades.length >= 10 && trades.every(t => (Number(t.riskPercent) || 0) <= 2);
    const badges = [
        { i: '🌱', t: 'Getting started', d: 'First trade logged', ok: stats.total >= 1 },
        { i: '📒', t: 'Ten trades', d: '10 trades in the journal', ok: stats.total >= 10 },
        { i: '🏛️', t: 'Fifty trades', d: '50 trades in the journal', ok: stats.total >= 50 },
        { i: '🔥', t: 'Three wins in a row', d: 'Three consecutive wins', ok: bestW >= 3 },
        { i: '⚖️', t: 'Profit factor 1.5+', d: 'At least 10 trades', ok: stats.total >= 10 && stats.profitFactor >= 1.5 },
        { i: '🛡️', t: 'Disciplined risk', d: '10 trades with risk ≤ 2%', ok: disciplined },
        { i: '📅', t: 'Seven active days', d: '7 different trading days', ok: days >= 7 },
        { i: '💰', t: 'Profitable', d: 'Positive net profit', ok: stats.netPnl > 0 },
    ];
    const unlocked = badges.filter(b => b.ok).length;
    const fav = (arr, f) => arr.length ? f(arr[0]) : '—';
    const mini = (l, v, c) => $h('div', { className: 'pf-mini', key: l }, $h('span', null, l), $h('b', { style: { color: c || C.text } }, v));
    const nmBtn = (nmDirty || nmSaved) && $h('button', { type: 'button', onClick: nmDirty ? saveName : undefined, style: { margin: '6px 0 2px', border: 0, borderRadius: 10, padding: '6px 12px', font: 'inherit', fontSize: 12, fontWeight: 800, cursor: nmDirty ? 'pointer' : 'default', background: nmDirty ? C.accent : `${C.positive}30`, color: nmDirty ? '#111' : C.positive } }, nmDirty ? '✓ Confirm username' : '✓ Username saved');
    return $h(Modal, { title: 'Profile', onClose },
        $h('div', { className: 'pf2' },
            $h('div', { className: 'pf2-hero' },
                $h(ProfileAvatar, { size: 60, accent: C.accent, name: nm || userName }),
                $h('div', { className: 'pf2-id' },
                    $h('input', { className: 'pf-name', value: nm, placeholder: 'Username', maxLength: 24, onChange: e => { setNm(e.target.value); setNmSaved(false); }, onKeyDown: e => { if (e.key === 'Enter') saveName(); } }),
                    nmBtn,
                    $h('div', { className: 'pf-sub' }, $h('span', { dir: 'ltr', style: { unicodeBidi: 'isolate' } }, user.email || user.name), ' 🔒'))),
            $h('div', { className: 'pf2-stats' },
                mini('Win rate', `${fmt(stats.winRate, 0)}%`, C.accent),
                mini('Net profit', `${stats.netPnl >= 0 ? '+' : ''}${money(stats.netPnl)}`, stats.netPnl >= 0 ? C.positive : C.negative),
                mini('Longest win streak', bestW),
                mini('Plan adherence', planRate === null ? '—' : `${fmt(planRate, 0)}%`, planRate === null ? C.text : planRate >= 70 ? C.positive : C.accent)),
            $h('div', { className: 'pf2-card' },
                $h('div', { className: 'pf-h' }, '🎯 This month\'s profit goal'),
                $h('div', { className: 'pf-goal' },
                    $h(Donut, { C, size: 84, thickness: 10, hoverable: false, segments: [{ value: goalPct, color: monthPnl >= 0 ? C.positive : C.negative, label: '' }, { value: 1 - goalPct, color: 'transparent', label: '' }], centerTop: goalN > 0 ? `${Math.round(goalPct * 100)}%` : '—', centerSub: 'Progress' }),
                    $h('div', { className: 'pf-goal-r' },
                        $h('label', null, 'Goal ($)'),
                        $h('input', { value: goal, inputMode: 'decimal', placeholder: 'e.g. 500', dir: 'ltr', onChange: e => saveGoal(e.target.value.replace(/[^0-9.]/g, '')) }),
                        $h('div', { className: 'pf-hint' }, `Profit this month: `, $h('b', { style: { color: monthPnl >= 0 ? C.positive : C.negative, fontFamily: MONO } }, `${monthPnl >= 0 ? '+' : ''}${money(monthPnl)}`))))),
            $h('div', { className: 'pf2-card' },
                $h('div', { className: 'pf-h' }, `🏅 Achievements (${unlocked}/${badges.length})`),
                $h('div', { className: 'pf2-badges' }, badges.map(b => $h('span', { key: b.t, className: 'pf2-b' + (b.ok ? ' on' : ''), title: b.t + ' — ' + b.d }, b.i)))),
            (() => { const si = sub ? subInfo(sub) : null; return $h('div', { className: 'sb-pf' }, $h('div', null, $h('b', null, !si ? 'Subscription: checking…' : si.kind === 'paid' ? 'Subscription active' : si.kind === 'trial' ? 'Free trial' : 'Subscription expired'), $h('small', null, !si ? '' : si.kind === 'none' ? 'Renew to continue' : si.daysText + ' · until ' + si.date)), $h('button', { type: 'button', onClick: () => { onClose(); onSub(); } }, '💳 Subscribe / Renew')); })(),
            $h('div', { className: 'pf2-actions' },
                $h('button', { type: 'button', onClick: () => { onClose(); onAppearance(); } }, '🎨 Appearance & colors'),
                $h('button', { type: 'button', onClick: () => { onClose(); onPass(); } }, '🔑 Change password'),
                $h('button', { type: 'button', onClick: onBackup }, '💾 Backup'),
                $h('button', { type: 'button', className: 'danger', onClick: () => { onClose(); onLogout(); } }, '⎋ Log out'))));
}

/* ---------- Trade entry form ---------- */
const MISTAKE_TAGS = ['Early entry', 'Moved stop', 'Oversized lot', 'No setup', 'Revenge', 'FOMO', 'Rule violation', 'Early exit', 'Rule broken'];
function sessionFromTime(t, dateStr) {
    const m = /^(\d{1,2}):(\d{2})$/.exec(t || '');
    if (!m)
        return null;
    // Sessions are defined in UTC; convert from the user's local clock (DST-aware for the given date)
    const dd = dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr) ? new Date(dateStr + 'T' + String(m[1]).padStart(2, '0') + ':' + m[2] + ':00') : new Date();
    const off = isNaN(dd.getTime()) ? new Date().getTimezoneOffset() : dd.getTimezoneOffset();
    const local = Number(m[1]) * 60 + Number(m[2]);
    const utc = ((local + off) % 1440 + 1440) % 1440 / 60;
    if (utc >= 8 && utc < 13)
        return SESSIONS[1];
    if (utc >= 13 && utc < 17)
        return SESSIONS[3];
    if (utc >= 17 && utc < 22)
        return SESSIONS[2];
    return SESSIONS[0];
}
const XIcon = X;
class FormGuard extends React.Component {
    constructor(p) { super(p); this.state = { err: null }; }
    static getDerivedStateFromError(e) { return { err: e }; }
    render() {
        if (this.state.err) return React.createElement("div", { style: { padding: 24, textAlign: 'center', color: 'var(--fx-text)', lineHeight: 2 } },
            React.createElement("div", { style: { fontWeight: 800, marginBottom: 8 } }, "Trade form error"),
            React.createElement("div", { dir: 'ltr', style: { fontSize: 12, opacity: .7, marginBottom: 14 } }, String(this.state.err && this.state.err.message || this.state.err)),
            React.createElement("button", { type: 'button', className: 'tf-submit', onClick: this.props.onClose }, "Close"));
        return this.props.children;
    }
}
function TradeFormBody(P) {
    const { C, form, setForm, editingId, strategies, newStrategy, setNewStrategy, addStrategyOption, removeStrategyOption, setExitFrom, addTrade, closeFormSoft, balance, ruleEval, rules, propSt } = P;
    const [costs, setCosts] = useState(!!(form.commission || form.swap));
    const set = (k, v) => setForm(f => ({ ...f, [k]: NUM_KEYS.includes(k) ? normNum(v) : v }));
    const sym = form.symbol === 'Custom' ? (form.customSymbol || '').trim().toUpperCase() : form.symbol;
    const symFirst = useRef(true);
    useEffect(() => {
        const d = defaultContract(sym) ? String(defaultContract(sym)) : '';
        if (symFirst.current) { symFirst.current = false; if (!form.contractSize && d) set('contractSize', d); return; }
        set('contractSize', d);
    }, [sym]);
    const isBuy = form.direction === 'Buy';
    const E = parseFloat(form.entryPrice), S = parseFloat(form.stopLoss), T = parseFloat(form.target), X = parseFloat(form.exitPrice);
    const fin = Number.isFinite;
    const rr = calcRR(form.entryPrice, form.stopLoss, form.target);
    const slBad = fin(E) && fin(S) && (isBuy ? S >= E : S <= E);
    const tpBad = fin(E) && fin(T) && (isBuy ? T <= E : T >= E);
    const riskPct = parseFloat(form.riskPercent) || 0;
    const riskUsd = balance > 0 ? balance * riskPct / 100 : 0;
    const spec0 = pnlSpec(sym, E, form.convRate, form.contractSize);
    const mult = spec0 && spec0.toUsd ? spec0.size * spec0.toUsd : 0;
    const dist = fin(E) && fin(S) ? Math.abs(E - S) : 0;
    const sugLots = mult > 0 && riskUsd > 0 && dist > 0 ? Math.floor(riskUsd / (dist * mult) * 100) / 100 : 0;
    const pnl = parseFloat(form.pnl);
    const rReal = riskUsd > 0 && fin(pnl) ? pnl / riskUsd : null;
    const rrColor = rr === null ? `${C.text}66` : rr >= 2 ? C.positive : rr >= 1 ? C.accent : C.negative;
    const pts = [{ k: 'SL', v: S, c: C.negative }, { k: 'Entry', v: E, c: C.accent }, { k: 'TP', v: T, c: C.positive }, { k: 'Exit', v: X, c: C.text }].filter(p => fin(p.v));
    const lo = pts.length ? Math.min(...pts.map(p => p.v)) : 0, hi = pts.length ? Math.max(...pts.map(p => p.v)) : 0;
    const pc = (v) => hi > lo ? ((v - lo) / (hi - lo) * 100) : 50;
    const nowFill = () => { const d = new Date(), p2 = n => String(n).padStart(2, '0'); setForm(f => ({ ...f, date: toLocalISODate(d), time: `${p2(d.getHours())}:${p2(d.getMinutes())}` })); };
    const mistakes = Array.isArray(form.mistakes) ? form.mistakes : [];
    const toggleMistake = (m) => set('mistakes', mistakes.includes(m) ? mistakes.filter(x => x !== m) : [...mistakes, m]);
    const chip = (on, label, onClick, extra) => $h('button', { key: label, type: 'button', className: 'tf-chip' + (on ? ' on' : '') + (extra ? ' ' + extra : ''), onClick }, label);
    const field = (label, k, ph, cls) => $h('label', { className: 'tf-f ' + (cls || '') },
        $h('span', null, label),
        $h('input', { className: 'tf-in', type: 'text', inputMode: 'decimal', placeholder: ph || '', value: form[k], onChange: e => set(k, e.target.value) }));
    const resColor = form.result === 'win' ? C.positive : form.result === 'loss' ? C.negative : C.accent;
    return $h('div', { className: 'tf' },
        $h('div', { className: 'tf-head' },
            $h('div', null,
                $h('div', { className: 'tf-title' }, editingId ? 'Edit trade' : 'New trade'),
                $h('div', { className: 'tf-sub' }, `${sym || '—'} · ${form.direction} · ${form.session}`)),
            $h('button', { type: 'button', className: 'tf-close', onClick: closeFormSoft, 'aria-label': 'Close' }, $h(XIcon, { size: 18 }))),
        $h('div', { className: 'tf-body' },
            $h('div', { className: 'tf-dirs' },
                $h('button', { type: 'button', className: 'tf-dir buy' + (isBuy ? ' on' : ''), onClick: () => set('direction', 'Buy') }, $h(TrendingUp, { size: 20 }), ' Buy'),
                $h('button', { type: 'button', className: 'tf-dir sell' + (!isBuy ? ' on' : ''), onClick: () => set('direction', 'Sell') }, $h(TrendingDown, { size: 20 }), ' Sell')),
            $h('div', { className: 'tf-card' },
                $h('div', { className: 'tf-h' }, '🎯 Symbol & session'),
                $h('div', { className: 'tf-chips' }, SYMBOL_PRESETS.map(s => chip(form.symbol === s, s, () => set('symbol', s), 'mono')), chip(form.symbol === 'Custom', 'Other…', () => set('symbol', 'Custom'))),
                form.symbol === 'Custom' && $h('input', { className: 'tf-in', style: { marginTop: 10 }, placeholder: 'Symbol name, e.g. USDJPY', value: form.customSymbol, onChange: e => set('customSymbol', e.target.value.toUpperCase()) }),
                $h('div', { className: 'tf-chips', style: { marginTop: 12 } },
                    SESSIONS.map(s => chip(form.session === s, s, () => set('session', s))),
                    $h('button', { type: 'button', className: 'tf-chip ghost', onClick: () => { const s = sessionFromTime(form.time, form.date); if (s)
                            set('session', s); } }, '⏱ Auto from time')),
                $h('div', { style: { fontSize: 12, opacity: 0.6, margin: '12px 0 6px' } }, 'Entry timeframe (optional)'),
                $h('div', { className: 'tf-chips' }, TIMEFRAMES.map(tf => chip(form.timeframe === tf, tf, () => set('timeframe', form.timeframe === tf ? '' : tf), 'mono')))),
            $h('div', { className: 'tf-card' },
                $h('div', { className: 'tf-h' }, '🗓️ Time', $h('button', { type: 'button', className: 'tf-link', onClick: nowFill }, 'Now')),
                $h('div', { className: 'tf-grid3' },
                    $h('div', { className: 'tf-f' }, $h('span', null, 'Weekday'), $h('div', { className: 'tf-pill' }, weekdayFaFromDate(form.date) || '—')),
                    $h('div', { className: 'tf-f' }, $h('span', null, 'Time (your local time)'), $h(CustomTimePicker, { value: form.time, onChange: t => set('time', t), C })),
                    $h('div', { className: 'tf-f' }, $h('span', null, 'Date'), $h(CustomDatePicker, { value: form.date, onChange: d => set('date', d), C })))),
            $h('div', { className: 'tf-card' },
                $h('div', { className: 'tf-h' }, '📐 Prices & risk/reward'),
                $h('div', { className: 'tf-grid2' },
                    field('Entry price', 'entryPrice', '0.00', 'entry'),
                    field('Stop loss (SL)', 'stopLoss', '0.00', 'sl'),
                    field('Take profit (TP)', 'target', '0.00', 'tp'),
                    $h('div', { className: 'tf-f exit' }, $h('span', null, 'Exit price'),
                        $h('div', { className: 'tf-exit' },
                            $h('input', { className: 'tf-in', type: 'text', inputMode: 'decimal', placeholder: '0.00', value: form.exitPrice, onChange: e => set('exitPrice', e.target.value) }),
                            $h('button', { type: 'button', className: 'tf-mini neg', onClick: () => setExitFrom('stop') }, 'SL'),
                            $h('button', { type: 'button', className: 'tf-mini pos', onClick: () => setExitFrom('target') }, 'TP')))),
                (sym && !fxPair(sym)) && $h('div', { style: { marginTop: 10 } },
                    field('Value of 1 unit of price movement per 1 lot ($)', 'contractSize', '10', ''),
                    $h('div', { style: { fontSize: 11.5, opacity: .6, marginTop: 6, lineHeight: 1.8 } }, 'Brokers differ. For example, if 0.01 lot and a 100-unit move gives you $10 profit or loss, enter 10. The value for each symbol is remembered for next time.')),
                convHint(sym) && $h('div', { style: { marginTop: 10 } },
                    field(`Rate for ${convHint(sym).pair} (to convert profit to USD)`, 'convRate', '0.00', ''),
                    $h('div', { style: { fontSize: 11.5, opacity: .6, marginTop: 6, lineHeight: 1.8 } }, `This pair has no USD leg; enter the ${convHint(sym).pair} price at that time so the profit can be converted to USD. If you don't know it, enter the profit manually.`)),
                (slBad || tpBad) && $h('div', { className: 'tf-warn' }, slBad ? `⚠️ For ${isBuy ? 'Buy' : 'Sell'} trades, the stop must be ${isBuy ? 'below' : 'above'} the entry price.` : `⚠️ For ${isBuy ? 'Buy' : 'Sell'} trades, the target must be ${isBuy ? 'above' : 'below'} the entry price.`),
                $h('div', { className: 'tf-rr' },
                    $h('div', { className: 'tf-rr-top' },
                        $h('span', null, 'Risk/Reward'),
                        $h('b', { style: { color: rrColor, fontFamily: MONO } }, rr === null ? '—' : `1 : ${fmt(rr, 2)}`)),
                    $h('div', { className: 'tf-rr-bar' },
                        $h('i', { style: { width: rr === null ? '50%' : `${100 / (1 + rr)}%`, background: C.negative } }),
                        $h('i', { style: { width: rr === null ? '50%' : `${100 * rr / (1 + rr)}%`, background: C.positive } })),
                    pts.length >= 2 && hi > lo && $h('div', { className: 'tf-ladder' },
                        $h('div', { className: 'tf-lad-line' }),
                        fin(E) && fin(S) && $h('div', { className: 'tf-lad-zone', style: { left: pc(Math.min(E, S)) + '%', width: Math.abs(pc(E) - pc(S)) + '%', background: `${C.negative}55` } }),
                        fin(E) && fin(T) && $h('div', { className: 'tf-lad-zone', style: { left: pc(Math.min(E, T)) + '%', width: Math.abs(pc(E) - pc(T)) + '%', background: `${C.positive}55` } }),
                        pts.map(p => $h('div', { key: p.k, className: 'tf-lad-pt', style: { left: pc(p.v) + '%' } }, $h('i', { style: { background: p.c } }), $h('small', { style: { color: p.c } }, p.k))))),
            ),
            $h('div', { className: 'tf-card' },
                $h('div', { className: 'tf-h' }, '⚖️ Position size'),
                $h('div', { className: 'tf-grid2' },
                    field('Volume (lots)', 'volume', '0.10', ''),
                    field('Risk of balance (%)', 'riskPercent', '1', '')),
                $h('div', { className: 'tf-chips', style: { marginTop: 10 } },
                    ['0.5', '1', '1.5', '2'].map(v => chip(String(form.riskPercent) === v, v + '%', () => set('riskPercent', v), 'mono alt'))),
                $h('div', { className: 'tf-info' },
                    $h('span', null, 'Risk in dollars: ', $h('b', null, riskUsd ? `${money(riskUsd, 2)}` : '—')),
                    sugLots > 0 && $h('button', { type: 'button', className: 'tf-link', onClick: () => set('volume', String(sugLots)) }, `Suggested size ${sugLots} lots — Apply`))),
            $h('div', { className: 'tf-card' },
                $h('button', { type: 'button', className: 'tf-h tf-fold', onClick: () => setCosts(v => !v) }, '💳 Costs (commission & swap)', $h('span', null, costs ? '▲' : '▼')),
                costs && $h('div', { className: 'tf-grid2 dropdown-open' }, field('Commission', 'commission', '-2', ''), field('Swap', 'swap', '-1 or 0.5', ''))),
            $h('div', { className: 'tf-card' },
                $h('div', { className: 'tf-h' }, '🧭 Entry strategy'),
                $h('div', { className: 'tf-chips' },
                    chip(form.strategy === '', 'No strategy', () => set('strategy', '')),
                    strategies.map(s => $h('button', { key: s, type: 'button', className: 'tf-chip' + (form.strategy === s ? ' on' : ''), onClick: () => set('strategy', s) }, s, $h('span', { className: 'tf-x', role: 'button', onClick: (e) => { e.stopPropagation(); removeStrategyOption(s); } }, '×')))),
                $h('div', { className: 'tf-add' },
                    $h('input', { className: 'tf-in', placeholder: 'Add a new strategy…', value: newStrategy, onChange: e => setNewStrategy(e.target.value), onKeyDown: e => { if (e.key === 'Enter') {
                            e.preventDefault();
                            addStrategyOption();
                        } } }),
                    $h('button', { type: 'button', className: 'tf-mini', onClick: addStrategyOption }, $h(Plus, { size: 15 })))),
            $h('div', { className: 'tf-card tf-result' },
                $h('div', { className: 'tf-h' }, '🏁 Result'),
                $h('div', { className: 'tf-pnl-row' },
                    $h('input', { className: 'tf-pnl', type: 'text', inputMode: 'text', placeholder: '150 or -80', value: form.pnl, style: { color: form.pnl === '' ? C.text : (parseFloat(form.pnl) >= 0 ? C.positive : C.negative), borderColor: form.pnl === '' ? `${C.text}22` : (parseFloat(form.pnl) >= 0 ? `${C.positive}88` : `${C.negative}88`) }, onChange: e => { const v = normNum(e.target.value); setForm(f => ({ ...f, pnl: v, pnlManual: v !== '' })); } }),
                    $h('button', { type: 'button', className: 'tf-calc', onClick: P.calcPnlFromPrices }, '⚡ Calculate')),
                $h('div', { className: 'tf-seg' }, [{ k: 'win', l: 'Win', c: C.positive }, { k: 'loss', l: 'Loss', c: C.negative }, { k: 'be', l: 'Break-even', c: C.accent }].map(o => $h('button', { key: o.k, type: 'button', className: form.result === o.k ? 'on' : '', style: form.result === o.k ? { background: `${o.c}26`, color: o.c, borderColor: o.c } : null, onClick: () => set('result', o.k) }, o.l))),
                rReal !== null && $h('div', { className: 'tf-info' }, $h('span', null, 'Result in R: ', $h('b', { style: { color: rReal >= 0 ? C.positive : C.negative, fontFamily: MONO } }, `${rReal >= 0 ? '+' : ''}${fmt(rReal, 2)}R`))),
                $h('div', { className: 'tf-hint' }, 'Enter entry, exit and volume and the P/L is calculated automatically; commission and swap are included too.'),
                (fin(E) && fin(X) && fin(parseFloat(form.volume))) && (() => {
                    const sp = pnlSpec(sym, X, form.convRate, form.contractSize);
                    const msg = !sp ? 'Enter the value of 1 unit of movement for this symbol in the Prices section, or enter the profit manually.' : (!sp.toUsd ? `Enter the ${sp.need} rate in the Prices section so the profit can be calculated.` : (form.pnlManual ? 'You entered the profit manually; tap ⚡ to calculate it automatically.' : null));
                    return msg ? $h('div', { className: 'tf-warn', style: { marginTop: 8 } }, msg) : null;
                })()),
            $h('div', { className: 'tf-card' },
                $h('div', { className: 'tf-h' }, '🧠 Psychology & execution quality'),
                $h('div', { className: 'tf-chips' }, EMOTION_TAGS.map(tag => chip(form.emotion === tag, tag, () => set('emotion', form.emotion === tag ? '' : tag)))),
                $h('input', { className: 'tf-in', style: { marginTop: 10 }, placeholder: 'Or type another feeling…', value: form.emotion, onChange: e => set('emotion', e.target.value) }),
                $h('div', { className: 'tf-sublabel' }, 'Did you trade according to your plan?'),
                $h('div', { className: 'tf-seg two' },
                    $h('button', { type: 'button', className: form.followedPlan === 'yes' ? 'on' : '', style: form.followedPlan === 'yes' ? { background: `${C.positive}26`, color: C.positive, borderColor: C.positive } : null, onClick: () => set('followedPlan', form.followedPlan === 'yes' ? '' : 'yes') }, '✅ Followed plan'),
                    $h('button', { type: 'button', className: form.followedPlan === 'no' ? 'on' : '', style: form.followedPlan === 'no' ? { background: `${C.negative}26`, color: C.negative, borderColor: C.negative } : null, onClick: () => set('followedPlan', form.followedPlan === 'no' ? '' : 'no') }, '⚠️ Broke the plan')),
                $h('div', { className: 'tf-sublabel' }, 'Execution quality'),
                $h('div', { className: 'tf-stars' }, [1, 2, 3, 4, 5].map(n => $h('button', { key: n, type: 'button', className: (form.quality || 0) >= n ? 'on' : '', 'aria-label': n + ' stars', onClick: () => set('quality', form.quality === n ? 0 : n) }, '★'))),
                $h('div', { className: 'tf-sublabel' }, 'Mistakes (optional)'),
                $h('div', { className: 'tf-chips' }, MISTAKE_TAGS.map(m => chip(mistakes.includes(m), m, () => toggleMistake(m), 'warn'))),
                $h('textarea', { className: 'tf-in tf-ta', rows: 3, placeholder: 'Notes: why did you enter? What did you learn?', value: form.notes || '', onChange: e => set('notes', e.target.value) })),
            !editingId && ruleEval && $h(RuleWarn, { C, ev: ruleEval, rules }),
            propSt && $h(PropAlert, { C, st: propSt, rules, compact: true, riskNow: parseFloat(form.riskPercent) })),
        $h('div', { className: 'tf-foot' },
            $h('div', { className: 'tf-sum' },
                $h('span', null, `${sym || '—'} · ${form.direction}`),
                $h('b', { style: { color: resColor, fontFamily: MONO } }, form.pnl === '' ? '—' : `${parseFloat(form.pnl) >= 0 ? '+' : ''}${form.pnl === '' ? '' : money(Math.abs(parseFloat(form.pnl)))}`)),
            $h('button', { type: 'button', className: 'tf-submit ripple-btn form-submit', onClick: (e) => { createRipple(e, 'rgba(255,255,255,0.4)'); addTrade(); } }, editingId ? 'Save changes' : 'Log trade')));
}

const LAMP_COLORS = [['#ffab3d', 'Amber'], ['#00f0ff', 'Cyan'], ['#ff3385', 'Rose'], ['#00e676', 'Mint'], ['#d8e5ff', 'Moonlight']];
const Auth = {
    users() { return localStorage.getItem('fx-has-account') ? [1] : []; },
    find() { return null; },
    mk(u) { const em = u.email || ''; return { id: u.id, email: em, name: em.split('@')[0] || em, ns: 'sb:' + u.id + ':' }; },
    check(email, pw) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim()))
            return 'Enter a valid email';
        if (String(pw || '').length < 6)
            return 'Password must be at least 6 characters';
        return '';
    },
    fa(m) {
        m = String(m || '');
        if (/invalid login/i.test(m)) return 'Incorrect email or password';
        if (/already registered|already been registered/i.test(m)) return 'This email is already registered; please log in';
        if (/not confirmed/i.test(m)) return 'Email not confirmed yet';
        if (/expired|invalid.*(token|otp|code)|(token|otp|code).*invalid/i.test(m)) return 'The code is wrong or has expired; try again';
        if (/rate limit|too many/i.test(m)) return 'Too many requests; try again in a moment';
        if (/network|fetch/i.test(m)) return 'Check your internet connection';
        return 'Error: ' + m;
    },
    async signup(email, pw) {
        if (!sb) throw new Error('Couldn\'t connect to the server; reload the page');
        const bad = this.check(email, pw);
        if (bad) throw new Error(bad);
        const { data, error } = await sb.auth.signUp({ email: email.trim(), password: pw });
        if (error) throw new Error(this.fa(error.message));
        if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0)
            throw new Error('This email is already registered; please log in');
        if (!data.session) return { needsOtp: true, email: email.trim() };
        localStorage.setItem('fx-has-account', '1');
        return this.mk(data.user);
    },
    async verifyOtp(email, token, type) {
        if (!sb) throw new Error('Couldn\'t connect to the server; reload the page');
        const { data, error } = await sb.auth.verifyOtp({ email: String(email).trim(), token: String(token).trim(), type });
        if (error) throw new Error(this.fa(error.message));
        if (!data || !data.user) throw new Error('Verification failed; try again');
        localStorage.setItem('fx-has-account', '1');
        return this.mk(data.user);
    },
    async resendSignup(email) {
        if (!sb) throw new Error('Couldn\'t connect to the server');
        const { error } = await sb.auth.resend({ type: 'signup', email: String(email).trim() });
        if (error) throw new Error(this.fa(error.message));
    },
    async setNewPassword(pw) {
        if (String(pw || '').length < 6) throw new Error('Password must be at least 6 characters');
        const { error } = await sb.auth.updateUser({ password: pw });
        if (error) throw new Error(this.fa(error.message));
    },
    async login(email, pw) {
        if (!sb) throw new Error('Couldn\'t connect to the server; reload the page');
        if (!String(email || '').trim() || !pw) throw new Error('Enter your email and password');
        const { data, error } = await sb.auth.signInWithPassword({ email: email.trim(), password: pw });
        if (error) { const e = new Error(this.fa(error.message)); if (/not confirmed/i.test(error.message)) e.needsOtp = true; throw e; }
        localStorage.setItem('fx-has-account', '1');
        return this.mk(data.user);
    },
    async changePassword(email, oldPw, newPw) {
        const r = await sb.auth.signInWithPassword({ email, password: oldPw });
        if (r.error) throw new Error('Current password is incorrect');
        if (String(newPw || '').length < 6) throw new Error('Password must be at least 6 characters');
        const { error } = await sb.auth.updateUser({ password: newPw });
        if (error) throw new Error(this.fa(error.message));
    },
    async reset(email) {
        if (!sb) throw new Error('Couldn\'t connect to the server');
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())) throw new Error('Enter your email in the field above first');
        const { error } = await sb.auth.resetPasswordForEmail(email.trim());
        if (error) throw new Error(this.fa(error.message));
    },
    start() { },
    async end() { try { if (sb) await sb.auth.signOut(); } catch (e) { } Cloud.leave(); }
};
/* ===== Email verification code (OTP) ===== */
const normDigits = (s) => String(s == null ? '' : s).replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[^0-9]/g, '');
function OtpCard({ email, kind, verify, onDone, resend, onBack }) {
    const h = React.createElement, N = 6;
    const [vals, setVals] = useState(() => Array(N).fill(''));
    const [st, setSt] = useState('idle');
    const [msg, setMsg] = useState(null);
    const [cd, setCd] = useState(60);
    const refs = useRef([]), row = useRef(null), fails = useRef(0), alive = useRef(true);
    useEffect(() => { alive.current = true; if (refs.current[0]) refs.current[0].focus(); return () => { alive.current = false; }; }, []);
    useEffect(() => { if (cd <= 0) return; const t = setTimeout(() => setCd(c => c - 1), 1000); return () => clearTimeout(t); }, [cd]);
    const busy = st === 'busy' || st === 'merging' || st === 'ok';
    const run = async (code) => {
        if (busy) return;
        if (fails.current >= 5) { setMsg({ t: 'Too many failed attempts; wait 30 seconds', ok: false }); return; }
        setSt('busy'); setMsg(null);
        try {
            const u = await verify(code);
            if (!alive.current) return;
            if (row.current) {
                const box = row.current.getBoundingClientRect(), center = box.left + box.width / 2;
                refs.current.forEach((el, i) => { if (!el) return; const r = el.getBoundingClientRect(); el.style.setProperty('--dx', (center - (r.left + r.width / 2)) + 'px'); el.style.setProperty('--delay', (i * 0.05) + 's'); });
            }
            setSt('merging');
            setTimeout(() => { if (alive.current) setSt('ok'); }, 1150);
            setTimeout(() => { if (alive.current) onDone(u); }, 1950);
        }
        catch (e) {
            if (!alive.current) return;
            fails.current++;
            if (fails.current >= 5) setTimeout(() => { fails.current = 0; }, 30000);
            setSt('err'); setMsg({ t: e.message || 'Incorrect code', ok: false });
            setTimeout(() => { if (!alive.current) return; setSt('idle'); setVals(Array(N).fill('')); if (refs.current[0]) refs.current[0].focus(); }, 800);
        }
    };
    const put = (i, raw) => {
        if (busy) return;
        const d = normDigits(raw), nv = vals.slice();
        if (!d) { nv[i] = ''; setVals(nv); return; }
        for (let k = 0; k < d.length && i + k < N; k++) nv[i + k] = d[k];
        setVals(nv); setMsg(null);
        const next = Math.min(i + d.length, N - 1);
        if (refs.current[next]) refs.current[next].focus();
        if (!nv.includes('')) run(nv.join(''));
    };
    const key = (i, e) => {
        if (e.key === 'Backspace' && !vals[i] && i > 0) { const nv = vals.slice(); nv[i - 1] = ''; setVals(nv); refs.current[i - 1].focus(); e.preventDefault(); }
        else if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1].focus();
        else if (e.key === 'ArrowRight' && i < N - 1) refs.current[i + 1].focus();
        else if (e.key === 'Enter' && !vals.includes('')) run(vals.join(''));
    };
    const doResend = async () => {
        if (cd > 0 || busy) return;
        setMsg(null);
        try { await resend(); setCd(60); setVals(Array(N).fill('')); setMsg({ t: 'New code sent ✓', ok: true }); if (refs.current[0]) refs.current[0].focus(); }
        catch (e) { setMsg({ t: e.message || 'Couldn\'t send it; try again shortly', ok: false }); }
    };
    const merging = st === 'merging' || st === 'ok';
    return h('main', { className: `otp-card ${st === 'err' ? 'err' : ''} ${st === 'ok' ? 'ok' : ''}` },
        h(LgBrand, null),
        h('h1', null, st === 'ok' ? 'Verified' : kind === 'signup' ? 'Verify your email' : 'Password reset code'),
        h('p', { className: 'otp-desc' }, 'Enter the 6-digit code we sent to ', h('b', { dir: 'ltr' }, email), '.', h('br'), 'If you don\'t see the email, check your spam (Junk) folder too.'),
        h('div', { className: `otp-row ${merging ? 'merging' : ''}`, ref: row, dir: 'ltr' },
            vals.map((v, i) => h('input', { key: i, ref: el => { refs.current[i] = el; }, type: 'text', inputMode: 'numeric', autoComplete: i === 0 ? 'one-time-code' : 'off', 'aria-label': 'Digit ' + (i + 1), className: v ? 'filled' : '', value: v, onChange: e => put(i, e.target.value), onKeyDown: e => key(i, e), onFocus: e => e.target.select() }))),
        h('div', { className: `otp-msg ${msg ? 'show' : ''} ${msg && msg.ok ? 'good' : ''}`, role: 'alert' }, msg ? msg.t : ''),
        h('div', { className: 'otp-okicon' }, '✓'),
        h('button', { type: 'button', className: 'otp-btn', disabled: busy || vals.includes(''), onClick: () => run(vals.join('')) }, st === 'busy' ? 'Checking…' : 'Verify code'),
        h('div', { className: 'otp-foot' },
            h('button', { type: 'button', onClick: onBack, disabled: busy }, '← Change email'),
            h('button', { type: 'button', onClick: doResend, disabled: cd > 0 || busy }, cd > 0 ? `Resend (${cd})` : 'Resend')));
}
function SyncBadge({ C, onLocked }) {
    const h = React.createElement;
    const [st, setSt] = useState({ s: Cloud.status, e: Cloud.err });
    useEffect(() => { const f = (s, e) => setSt({ s, e }); Cloud.subs.add(f); setSt({ s: Cloud.status, e: Cloud.err }); return () => { Cloud.subs.delete(f); }; }, []);
    const base = { fontSize: 11.5, background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit' };
    if (st.s === 'error') return h('button', { type: 'button', onClick: () => Cloud.retry(), style: { ...base, color: C.negative, cursor: 'pointer', fontWeight: 700 } }, '⚠ Sync failed · Retry');
    if (st.s === 'locked') return h('button', { type: 'button', onClick: onLocked, style: { ...base, color: '#E8A15B', cursor: 'pointer', fontWeight: 700 } }, '🔒 Subscription expired · saved on this device only');
    if (st.s === 'offline') return h('span', { style: { ...base, opacity: .7 } }, '○ Offline · saved locally');
    if (st.s === 'pending') return h('span', { style: { ...base, color: C.accent } }, '◌ Saving…');
    return h('span', { className: 'animate-pulse', style: { ...base, color: C.positive } }, '● Synced');
}

const LAMP_SVG = `<defs>
<linearGradient id="lgBase" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#454c61"/><stop offset="1" stop-color="#171a23"/></linearGradient>
<linearGradient id="lgArm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2f3e"/><stop offset=".45" stop-color="#5d667c"/><stop offset="1" stop-color="#232733"/></linearGradient>
<linearGradient id="lgShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#565f77"/><stop offset=".55" stop-color="#2f3547"/><stop offset="1" stop-color="#1b1f2b"/></linearGradient>
<linearGradient id="lgBeam" gradientUnits="userSpaceOnUse" x1="178" y1="133" x2="178" y2="390"><stop offset="0" style="stop-color:var(--lamp);stop-opacity:.55"/><stop offset=".6" style="stop-color:var(--lamp);stop-opacity:.12"/><stop offset="1" style="stop-color:var(--lamp);stop-opacity:0"/></linearGradient>
</defs>
<path class="lg-beam" d="M147 133 L209 133 L274 392 L82 392 Z" fill="url(#lgBeam)"/>
<ellipse cx="100" cy="306" rx="70" ry="9" fill="#000" opacity=".35"/>
<path d="M36 297 C36 281 68 274 100 274 C132 274 164 281 164 297 C164 307 132 312 100 312 C68 312 36 307 36 297Z" fill="url(#lgBase)"/>
<ellipse cx="100" cy="284" rx="40" ry="5" fill="#fff" opacity=".07"/>
<path d="M104.4 270.9 L74.4 148.9 L65.6 151.1 L95.6 273.1Z" fill="url(#lgArm)"/>
<path d="M72.3 153.8 L180.3 87.8 L175.7 80.2 L67.7 146.2Z" fill="url(#lgArm)"/>
<line x1="108" y1="270" x2="78" y2="148" stroke="#8d96ac" stroke-width="1.7" stroke-dasharray="2.4 2.2"/>
<line x1="74.4" y1="157.3" x2="182.4" y2="91.3" stroke="#8d96ac" stroke-width="1.7" stroke-dasharray="2.4 2.2"/>
<circle cx="100" cy="272" r="8.5" fill="#2b3040" stroke="#5a627a" stroke-width="2"/><circle cx="100" cy="272" r="3" fill="#97a0b6"/>
<circle cx="70" cy="150" r="9" fill="#2b3040" stroke="#5a627a" stroke-width="2"/><circle cx="70" cy="150" r="3.4" fill="#97a0b6"/>
<g class="lg-head">
<g>
<rect x="172" y="74" width="12" height="12" rx="3" fill="#2b3040" stroke="#5a627a" stroke-width="1.4"/>
<path d="M147 131 C147 104 160 88 178 86 C196 88 209 104 209 131 Z" fill="url(#lgShade)"/>
<path d="M159 124 C159 107 165 97 173 92" stroke="#fff" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="178" cy="131" rx="31" ry="6.5" fill="#12151d"/>
<ellipse class="lg-lit" cx="178" cy="131" rx="27" ry="4.6" style="fill:var(--lamp)"/>
<ellipse class="lg-bulb" cx="178" cy="134" rx="12" ry="6.5" style="fill:var(--lamp)"/>
</g>
</g>
<circle cx="178" cy="84" r="7" fill="#2b3040" stroke="#5a627a" stroke-width="2"/><circle cx="178" cy="84" r="2.6" fill="#97a0b6"/>
<g class="lg-chain"><line x1="203" y1="136" x2="203" y2="196" stroke="#9aa3b8" stroke-width="1.5"/><circle cx="203" cy="203" r="5.5" style="fill:var(--lamp)"/></g>`;
const GOOGLE_LOGIN = false; // set to true after enabling Google in Supabase (Authentication > Providers > Google)
function LgBrand() {
    const h = React.createElement;
    return h("div", { className: "lg2-brandrow" },
        h("span", { className: "lg2-brand" }, "T"),
        h("span", { className: "lg2-word" }, "Trad", h("i", null, "yar")));
}
const pwBars = (p) => { p = p || ''; let s = 0; if (p.length >= 1) s++; if (p.length >= 6) s++; if (p.length >= 10) s++; if ((/[a-z]/.test(p) && /[A-Z]/.test(p)) || (/\d/.test(p) && /\D/.test(p))) s++; return s; };
function Eye({ off }) {
    const h = React.createElement;
    return h("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" },
        h("path", { d: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z" }),
        h("circle", { cx: 12, cy: 12, r: 3 }),
        off && h("line", { x1: 4, y1: 4, x2: 20, y2: 20 }));
}
function AuthScreen({ onAuth }) {
    const h = React.createElement;
    const [on, setOn] = useState(false);
    useEffect(() => { const t = setTimeout(() => setOn(true), 60); return () => clearTimeout(t); }, []);
    const [mode, setMode] = useState(Auth.users().length ? 'in' : 'up');
    const [f, setF] = useState({ name: '', user: '', pass: '', remember: true });
    const [showPw, setShowPw] = useState(false);
    const [err, setErr] = useState('');
    const [busy, setBusy] = useState(false);
    const [shake, setShake] = useState(false);
    const [leaving, setLeaving] = useState(false);
    const [legal, setLegal] = useState(null);
    const [accept, setAccept] = useState(false);
    const [forgot, setForgot] = useState(false);
    const [step, setStep] = useState('form');
    const [otpEmail, setOtpEmail] = useState('');
    const [otpKind, setOtpKind] = useState('signup');
    const [recUser, setRecUser] = useState(null);
    const [np, setNp] = useState({ a: '', b: '' });
    const fails = useRef(0);
    const set = (k, v) => { setF(p => ({ ...p, [k]: v })); setErr(''); };
    const fail = (m) => { setErr(m); setShake(true); setTimeout(() => setShake(false), 450); };
    const go = (m) => { setMode(m); setErr(''); setForgot(false); };
    const startOtp = (email, kind) => { setOtpEmail(email); setOtpKind(kind); setStep('otp'); setErr(''); setForgot(false); };
    const finish = (u) => { setLeaving(true); setTimeout(() => onAuth(u, f.remember, mode === 'up' ? f.name : ''), 600); };
    const otpVerify = (code) => Auth.verifyOtp(otpEmail, code, otpKind);
    const otpDone = (u) => { if (otpKind === 'recovery') { setRecUser(u); setStep('newpass'); } else finish(u); };
    const otpResend = () => otpKind === 'recovery' ? Auth.reset(otpEmail) : Auth.resendSignup(otpEmail);
    const saveNewPass = async (e) => {
        e.preventDefault();
        if (busy) return;
        if (np.a !== np.b) return fail('Passwords don\'t match');
        setBusy(true);
        try { await Auth.setNewPassword(np.a); finish(recUser); }
        catch (e6) { fail(e6.message); setBusy(false); }
    };
    const submit = async (e) => {
        e.preventDefault();
        if (busy) return;
        if (mode === 'reset') return sendReset();
        if (fails.current >= 5) return fail('Several failed attempts; wait 30 seconds');
        setBusy(true);
        try {
            let u;
            if (mode === 'up') {
                if (!accept) throw new Error('To create an account you must accept the Terms and Privacy Policy');
                u = await Auth.signup(f.user, f.pass);
            }
            else u = await Auth.login(f.user, f.pass);
            if (u && u.needsOtp) { startOtp(u.email, 'signup'); setBusy(false); return; }
            finish(u);
        }
        catch (e2) {
            if (e2 && e2.needsOtp) {
                try { await Auth.resendSignup(f.user); } catch (e5) { }
                startOtp(f.user.trim(), 'signup');
                setBusy(false);
                return;
            }
            if (mode === 'in') {
                fails.current++;
                if (fails.current >= 5) setTimeout(() => { fails.current = 0; }, 30000);
            }
            fail(e2.message);
            setBusy(false);
        }
    };
    const sendReset = async () => {
        if (busy) return;
        setBusy(true);
        try { await Auth.reset(f.user); startOtp(f.user.trim(), 'recovery'); }
        catch (e4) { fail(e4.message); }
        setBusy(false);
    };
    const google = async () => {
        try { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }); if (error) throw error; }
        catch (e7) { fail(Auth.fa(e7.message)); }
    };
    const field = (id, label, type, value, onChange, o) => h("div", { className: "lg2-field" + (o && o.pw ? " has-eye" : "") },
        h("input", Object.assign({ id, type, value, onChange, placeholder: " " }, (o && o.attrs) || {})),
        h("label", { htmlFor: id }, label),
        o && o.pw && h("button", { type: "button", className: "lg2-eye", onClick: () => setShowPw(v => !v), "aria-label": "Show password" }, h(Eye, { off: showPw })));
    const btn = (txt) => h("button", { className: "lg2-btn" + (busy ? " loading" : ""), disabled: busy }, h("span", { className: "lg2-btn-t" }, txt), h("span", { className: "lg2-spin" }));
    const errBox = err && h("div", { className: "lg2-err", role: "alert" }, err);
    const up = mode === 'up';
    const newpass = h("form", { key: "np", className: "lg2-form", onSubmit: saveNewPass, noValidate: true },
        h("h1", null, "New password"),
        h("p", { className: "lg2-sub" }, "Your email is verified; now set a new password for your account."),
        field("lg-np1", "New password", showPw ? 'text' : 'password', np.a, e => { setNp(p => ({ ...p, a: e.target.value })); setErr(''); }, { pw: true, attrs: { autoComplete: "new-password" } }),
        field("lg-np2", "Repeat new password", showPw ? 'text' : 'password', np.b, e => { setNp(p => ({ ...p, b: e.target.value })); setErr(''); }, { attrs: { autoComplete: "new-password" } }),
        errBox, btn("Save password & log in"));
    const main = h("form", { key: "f", className: "lg2-form", onSubmit: submit, noValidate: true },
        h("h1", null, mode === 'reset' ? 'Reset password' : up ? 'Create account' : 'Welcome back'),
        h("p", { className: "lg2-sub" }, mode === 'reset' ? "Enter your email and we'll send you a 6-digit code." : up ? 'Get started in seconds; the first seven days are free.' : 'Log in to your trading journal'),
        h("div", { className: "lg2-so" }, field("lg-name", "Full name", "text", f.name, e => set('name', e.target.value), { attrs: { autoComplete: "name", maxLength: 24, tabIndex: up ? 0 : -1 } })),
        field("lg-email", "Email", "email", f.user, e => set('user', e.target.value), { attrs: { dir: "ltr", inputMode: "email", autoComplete: "username", autoCapitalize: "none", spellCheck: "false" } }),
        mode !== 'reset' && field("lg-pass", "Password", showPw ? 'text' : 'password', f.pass, e => set('pass', e.target.value), { pw: true, attrs: { autoComplete: up ? 'new-password' : 'current-password' } }),
        h("div", { className: "lg2-so" }, h("div", { className: "lg2-meter", "aria-hidden": "true" }, [0, 1, 2, 3].map(i => h("span", { key: i, className: "lg2-bar" + (i < pwBars(f.pass) ? " on" : "") })))),
        h("div", { className: "lg2-so" }, h("label", { className: "lg2-accept" },
            h("input", { type: "checkbox", checked: accept, tabIndex: up ? 0 : -1, onChange: e => { setAccept(e.target.checked); setErr(''); } }),
            h("span", null, "I have read and accept the Terms of Use and ", h("a", { onClick: e => { e.preventDefault(); setLegal('terms'); } }, "Privacy Policy"), ""))),
        mode !== 'reset' && h("div", { className: "lg2-opts" },
            h("label", { className: "lg2-check" }, h("input", { type: "checkbox", checked: f.remember, onChange: e => setF(p => ({ ...p, remember: e.target.checked })) }), " Keep me signed in on this device"),
            !up && h("a", { onClick: () => go('reset') }, "I forgot my password")),
        errBox, btn(mode === 'reset' ? 'Send reset code' : up ? 'Create account' : 'Log in'),
        GOOGLE_LOGIN && h("div", { className: "lg2-divider" }, "or continue with"),
        GOOGLE_LOGIN && h("button", { type: "button", className: "lg2-google", onClick: google },
            h("svg", { width: 18, height: 18, viewBox: "0 0 48 48", "aria-hidden": "true" },
                h("path", { fill: "#EA4335", d: "M24 9.5c3.54 0 6.72 1.22 9.22 3.6l6.9-6.9C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l8.03 6.23C12.48 13.72 17.77 9.5 24 9.5z" }),
                h("path", { fill: "#4285F4", d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" }),
                h("path", { fill: "#FBBC05", d: "M10.59 28.55c-.48-1.45-.76-2.99-.76-4.55s.27-3.1.76-4.55l-8.03-6.23C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l8.03-6.23z" }),
                h("path", { fill: "#34A853", d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.23 0-11.52-4.22-13.41-9.95l-8.03 6.23C6.51 42.62 14.62 48 24 48z" })),
            "Google"),
        h("div", { className: "lg2-switch" }, mode === 'reset'
            ? h("a", { onClick: () => go('in') }, "Back to log in")
            : up
                ? h(React.Fragment, null, "Already have an account? ", h("a", { onClick: () => go('in') }, "Log in"))
                : h(React.Fragment, null, "Don't have an account? ", h("a", { onClick: () => go('up') }, "Create account"))));
    return h("div", { className: `lg-root lg2 ${on ? 'on' : ''} ${leaving ? 'leaving' : ''} ${up ? 'is-signup' : ''}` },
        h("div", { className: "lg2-bg", "aria-hidden": "true" },
            h("div", { className: "lg2-grid" }), h("div", { className: "lg2-halo" }),
            h("div", { className: "lg2-ring r1" }), h("div", { className: "lg2-ring r2" }),
            h("div", { className: "lg2-orb o1" }), h("div", { className: "lg2-orb o2" }), h("div", { className: "lg2-orb o3" })),
        hasLang() && h("button", { type: "button", className: "lg-lang", "aria-label": "Language", onClick: () => window.TradyarI18n.toggle() },
            h(Globe, { size: 16 }), h("span", { "data-lang-chip": "", "data-no-i18n": "" }, langChipText())),
        h("div", { className: "lg2-stage" },
            step === 'otp'
                ? h(OtpCard, { key: otpEmail + otpKind, email: otpEmail, kind: otpKind, verify: otpVerify, onDone: otpDone, resend: otpResend, onBack: () => { setStep('form'); setErr(''); } })
                : h("main", { className: `lg2-card ${up ? 'is-signup' : ''} ${shake ? 'shake' : ''}` },
                    h(LgBrand, null),
                    step === 'newpass' ? newpass : main,
                    h("div", { className: "lg2-note" }, h("a", { onClick: () => setLegal('terms') }, "Terms & Privacy"), "  ·  ", h("a", { href: "blog.html", target: "_blank", rel: "noopener" }, "Blog")))),
        legal && h(Modal, { z: 3000, title: "Terms & Privacy", onClose: () => setLegal(null) }, h(LegalBody, { initial: legal })));
}
function Root() {
    useEffect(() => { window.__fxReady = true; }, []);
    const [user, setUser] = useState(undefined);
    useEffect(() => {
        let alive = true;
        (async () => {
            try {
                if (!sb) { setUser(null); return; }
                const { data } = await sb.auth.getSession();
                if (data && data.session) {
                    const u = Auth.mk(data.session.user);
                    await Cloud.enter(u);
                    if (alive) setUser(u);
                }
                else if (alive) setUser(null);
            }
            catch (e) { if (alive) setUser(null); }
        })();
        const sub = sb ? sb.auth.onAuthStateChange((ev) => {
            if (ev === 'SIGNED_OUT') { Cloud.leave(); setUser(null); }
            // Password recovery with a 6-digit code is handled inside the login screen
        }) : null;
        return () => { alive = false; if (sub && sub.data) sub.data.subscription.unsubscribe(); };
    }, []);
    const [splashOn, setSplashOn] = useState(true);
    let page;
    if (user === undefined)
        page = React.createElement(BootScreen, null);
    else if (!user)
        page = React.createElement(AuthScreen, { onAuth: async (u, rem, nm) => { await Cloud.enter(u); if (nm && nm.trim()) { try { await storage.set('journal-username', nm.trim()); } catch (e) { } } setUser(u); } });
    else
        page = React.createElement(TradingJournal, { key: user.id, user: user, onLogout: async () => { await Auth.end(); setUser(null); } });
    return React.createElement(React.Fragment, null,
        React.createElement("div", { id: "app-page" }, page),
        splashOn && React.createElement(Splash, { ready: user !== undefined, onDone: () => setSplashOn(false) }));
}
/* ===== App feel: swipe-down-to-close for bottom sheets (phones only) ===== */
function useSheetDrag(onClose, handle) {
    const ref = useRef(null);
    const cb = useRef(onClose);
    cb.current = onClose;
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        let sx = 0, sy = 0, dy = 0, t0 = 0, tracking = false, on = false;
        const blocked = (t) => { for (let n = t; n && n.nodeType === 1; n = n.parentNode) { if (n.scrollTop > 0) return true; if (n === el) break; } return false; };
        const start = (e) => {
            if (window.innerWidth > 640 || e.touches.length !== 1) return;
            const t = e.target;
            if (t.closest && t.closest('input[type=range],.cp-range')) return;
            if (handle && !(t.closest && t.closest(handle))) return;
            tracking = !blocked(t); on = false; dy = 0;
            sx = e.touches[0].clientX; sy = e.touches[0].clientY; t0 = performance.now();
        };
        const move = (e) => {
            if (!tracking) return;
            const p = e.touches[0], ddy = p.clientY - sy, ddx = p.clientX - sx;
            if (!on) {
                if (Math.abs(ddx) > Math.abs(ddy) || ddy < -4) { tracking = false; return; }
                if (ddy <= 8) return;
                on = true; el.style.animation = 'none'; el.style.transition = 'none';
            }
            dy = Math.max(0, ddy - 8);
            el.style.transform = 'translateY(' + dy + 'px)';
            if (e.cancelable) e.preventDefault();
        };
        const end = (e) => {
            const wasOn = on; tracking = false; on = false;
            if (!wasOn) return;
            const v = dy / Math.max(1, performance.now() - t0);
            if (e && e.type !== 'touchcancel' && (dy > 120 || (v > 0.6 && dy > 40))) {
                el.style.transition = 'transform .22s cubic-bezier(.4,0,1,1)';
                el.style.transform = 'translateY(110%)';
                setTimeout(() => cb.current && cb.current(), 200);
            } else {
                el.style.transition = 'transform .35s cubic-bezier(.16,1,.3,1)';
                el.style.transform = 'translateY(0)';
            }
        };
        el.addEventListener('touchstart', start, { passive: true });
        el.addEventListener('touchmove', move, { passive: false });
        el.addEventListener('touchend', end);
        el.addEventListener('touchcancel', end);
        return () => { el.removeEventListener('touchstart', start); el.removeEventListener('touchmove', move); el.removeEventListener('touchend', end); el.removeEventListener('touchcancel', end); };
    }, []);
    return ref;
}
function SheetPanel({ className, style, onClose, handle, children }) {
    const ref = useSheetDrag(onClose, handle);
    return React.createElement("div", { className, style, ref }, children);
}
function Modal({ title, onClose, children, z, sheet }) {
    const h = React.createElement;
    const boxRef = useSheetDrag(onClose);
    const [leaving, setLeaving] = useState(false);
    const close = (instant) => { if (instant === true) { onClose(); return; } setLeaving(true); setTimeout(onClose, 230); };
    const pgRef = useEdgeBack(close);
    useEffect(() => { const k = e => { if (e.key === 'Escape') (sheet ? onClose() : close()); }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, []);
    if (sheet) return (h("div", { className: "mm-back", style: z ? { zIndex: z } : undefined, onClick: onClose },
        h("div", { ref: boxRef, className: "mm-box", role: "dialog", "aria-label": title, onClick: e => e.stopPropagation() },
            h("div", { className: "mm-head" }, h("h3", null, title), h("button", { type: "button", onClick: onClose, "aria-label": "Close" }, "\u2715")),
            children)));
    return h("div", { className: "td pg2" + (leaving ? " leaving" : ""), ref: pgRef, role: "dialog", "aria-label": title, style: z ? { zIndex: z } : undefined },
        h("div", { className: "td-top" },
            h("button", { type: "button", className: "td-round td-back", onClick: () => close(), "aria-label": "Close" }, h(BackIcon, { size: 20 })),
            h("span", { className: "td-title" }, title),
            h("span", { style: { width: 44 } })),
        h("div", { className: "td-body pg2-body" }, children));
}
function RiskCalc({ balance }) {
    const [bal, setBal] = useState(String(balance || 1000)), [risk, setRisk] = useState('1'), [sl, setSl] = useState('20'), [pv, setPv] = useState('10');
    const n = v => parseFloat(String(v).replace(',', '.')) || 0;
    const usd = n(bal) * n(risk) / 100, lots = n(sl) > 0 && n(pv) > 0 ? usd / (n(sl) * n(pv)) : 0;
    const fld = (l, v, s) => React.createElement("label", { className: "mm-f" },
        l,
        React.createElement("input", { inputMode: "decimal", value: v, onChange: e => s(e.target.value) }));
    return (React.createElement("div", { className: "mm-body" },
        fld('Balance ($)', bal, setBal),
        fld('Risk per trade (%)', risk, setRisk),
        fld('Stop loss (pips)', sl, setSl),
        fld('Value per pip for 1 lot ($)', pv, setPv),
        React.createElement("div", { className: "mm-res" },
            React.createElement("div", null,
                React.createElement("span", null, "Dollar risk"),
                React.createElement("b", null,
                    usd.toFixed(2),
                    "$")),
            React.createElement("div", null,
                React.createElement("span", null, "Suggested size"),
                React.createElement("b", null,
                    lots.toFixed(2),
                    " lots"))),
        React.createElement("p", { className: "mm-hint" }, "For major pairs quoted against USD, the pip value for 1 lot is roughly $10; for gold and indices, get the figure from your broker.")));
}
const WALLET_ADDR = '0xBA671B304212AE8794bAce1F7c42c589D2F71A8F';
// Support contact info: fill in only these two lines. If left empty, their buttons are hidden.
const SUPPORT_WA = '989021879076';   // Example: '989121234567' (with country code, no + and no leading zero)
const SUPPORT_IG = 'masoud_moradi_bm';   // Example: 'masoudfx' (without @)
function subInfo(sub) {
    const now = Date.now();
    const tr = sub && sub.trialEnds ? new Date(sub.trialEnds).getTime() : 0;
    const pd = sub && sub.paidUntil ? new Date(sub.paidUntil).getTime() : 0;
    const end = Math.max(tr, pd);
    const kind = pd > now ? 'paid' : tr > now ? 'trial' : 'none';
    const left = Math.max(0, Math.ceil((end - now) / 864e5));
    const fa = (n) => Number(n).toLocaleString('en-US');
    const date = end ? new Date(end).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
    const daysText = left === 1 ? '1 day left' : fa(left) + ' days left';
    return { kind, left, end, fa, date, daysText };
}
/* ===== Accounts hub ===== */
const HUB_COLORS = ['#E8B04B', '#5BB0E8', '#6FCF97', '#A87FD6', '#E26B8B', '#E8895B'];
function NumField({ value, onCommit, min = 0, max, suffix, w = 64 }) {
    const [t, setT] = useState(String(value));
    useEffect(() => { setT(String(value)); }, [value]);
    const commit = () => {
        let v = parseFloat(String(t).replace(',', '.'));
        if (!Number.isFinite(v) || v < min) { setT(String(value)); return; }
        if (max != null && v > max) v = max;
        setT(String(v));
        if (v !== value) onCommit(v);
    };
    return React.createElement('span', { className: 'ah-num' },
        React.createElement('input', { value: t, inputMode: 'decimal', style: { width: w }, onChange: e => setT(e.target.value), onBlur: commit, onKeyDown: e => { if (e.key === 'Enter') e.target.blur(); } }),
        suffix && React.createElement('i', null, suffix));
}
function NameField({ value, onCommit, autoFocus, onDone, style }) {
    const [t, setT] = useState(value);
    useEffect(() => { setT(value); }, [value]);
    const commit = () => { const v = t.trim(); if (!v) setT(value); else if (v !== value) onCommit(v); if (onDone) onDone(); };
    return React.createElement('input', { className: 'ah-name', style, maxLength: 40, autoFocus: !!autoFocus, value: t, onChange: e => setT(e.target.value), onBlur: commit,
        onKeyDown: e => { if (e.key === 'Enter') e.target.blur(); else if (e.key === 'Escape') { setT(value); if (onDone) onDone(); } } });
}
function AccountsHub(P) {
    const h = React.createElement;
    const { C, accounts, trades, activeAccountId, onSwitch, onUpdate, onDelete, onAdd, newName, setNewName, subx, onOpenSub } = P;
    const [open, setOpen] = useState(null);
    const [ren, setRen] = useState(null);
    const rows = useMemo(() => accounts.map((a, i) => {
        const tr = trades.filter(t => (t.accountId || 'default') === a.id).sort(byDayTime);
        const st = computeStats(tr), init = Number(a.balance) || 0;
        return { a, tr, st, init, eq: init + st.netPnl, ret: init > 0 ? st.netPnl / init * 100 : 0, color: HUB_COLORS[i % HUB_COLORS.length] };
    }), [accounts, trades]);
    const all = rows.reduce((o, r) => ({ init: o.init + r.init, net: o.net + r.st.netPnl, n: o.n + r.st.total, w: o.w + r.st.wins }), { init: 0, net: 0, n: 0, w: 0 });
    const allRet = all.init > 0 ? all.net / all.init * 100 : 0, allWr = all.n ? all.w / all.n * 100 : 0;
    const data = useMemo(() => {
        const dates = Array.from(new Set(rows.flatMap(r => r.tr.map(t => t.date)))).sort();
        if (!dates.length) return [];
        const base = { d: 'Start', __all: 0 };
        rows.forEach(r => { base[r.a.id] = 0; });
        const out = [base];
        dates.forEach(d => {
            const row = { d: d.slice(5) };
            let sumAll = 0;
            rows.forEach(r => {
                const s = r.tr.filter(t => t.date <= d).reduce((x, t) => x + (Number(t.pnl) || 0), 0);
                sumAll += s;
                row[r.a.id] = r.init > 0 ? +(s / r.init * 100).toFixed(2) : 0;
            });
            row.__all = all.init > 0 ? +(sumAll / all.init * 100).toFixed(2) : 0;
            out.push(row);
        });
        return out;
    }, [rows]);
    const info = subx ? subInfo(subx) : null;
    const subText = !info ? 'Checking…' : info.kind === 'none' ? 'Your subscription has expired' : (info.kind === 'paid' ? 'Subscription active' : 'Free trial') + ' · ' + info.daysText;
    const col = (v) => v >= 0 ? C.positive : C.negative;
    const sg = (v) => v >= 0 ? '+' : '';
    const m = (label, val, color) => h('div', { className: 'ah-m' }, h('small', null, label), h('b', { style: color ? { color } : null }, val));
    const lab = (txt, ctl) => h('label', { className: 'ah-row' }, h('span', null, txt), ctl);
    return h('div', { className: 'mm-body ah' },
        h('div', { className: 'ah-total' },
            h('div', { className: 'ah-total-h' }, '📊 All accounts combined'),
            h('div', { className: 'ah-grid' },
                m('Current balance', `${money(all.init + all.net)}`),
                m('Total P/L', `${sg(all.net)}${money(all.net)}`, col(all.net)),
                m('Total return', `${sg(allRet)}${fmt(allRet, 1)}%`, col(allRet)),
                m('Win rate', `${fmt(allWr)}%`),
                m('Trades', fmt(all.n)),
                m('Accounts', fmt(accounts.length)))),
        h('div', { className: 'ah-chart' },
            h('div', { className: 'ah-sec' }, 'Account growth (%)'),
            data.length < 2
                ? h('div', { className: 'ah-empty' }, 'Once you log your first trades, the growth chart for all accounts will appear here side by side.')
                : h(ResponsiveContainer, { width: '100%', height: 200 },
                    h(LineChart, { data, margin: { top: 6, right: 8, left: -14, bottom: 0 } },
                        h(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                        h(XAxis, { dataKey: 'd', stroke: `${C.text}55`, tick: { fontSize: 10 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                        h(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 10 }, axisLine: false, tickLine: false, tickFormatter: v => v + '%' }),
                        h(Tooltip, { formatter: (v) => v + '%', contentStyle: { background: C.bgCard, border: `1px solid ${C.text}22`, borderRadius: 10, fontSize: 12 }, labelStyle: { color: C.text } }),
                        h(Legend, { wrapperStyle: { fontSize: 11 } }),
                        rows.map(r => h(Line, { key: r.a.id, type: 'monotone', dataKey: r.a.id, name: r.a.name, stroke: r.color, strokeWidth: 2.2, dot: false })),
                        rows.length > 1 && h(Line, { type: 'monotone', dataKey: '__all', name: 'Total', stroke: C.text, strokeOpacity: .7, strokeWidth: 1.6, strokeDasharray: '5 4', dot: false })))),
        rows.map(r => {
            const a = r.a, isAct = a.id === activeAccountId, rules = ruleOf(a), p = propOf(a), isOpen = open === a.id;
            const st = isAct || isOpen ? propStatus(a, r.tr, rules) : null;
            return h('div', { key: a.id, className: 'ah-card' + (isAct ? ' act' : ''), style: { '--ac': r.color } },
                h('div', { className: 'ah-card-h' },
                    h('span', { className: 'ah-dot' }),
                    ren === a.id
                        ? h(NameField, { value: a.name, autoFocus: true, style: { flex: 1, minWidth: 0 }, onCommit: v => onUpdate(a.id, { name: v }), onDone: () => setRen(null) })
                        : h('b', null, a.name),
                    ren !== a.id && h('button', { type: 'button', className: 'ah-edit', 'aria-label': 'Rename account', title: 'Rename account', onClick: () => setRen(a.id) }, '✏️'),
                    isAct ? h('span', { className: 'ah-badge' }, 'Active') : h('button', { type: 'button', className: 'ah-pick', onClick: () => onSwitch(a.id) }, 'Select')),
                h('div', { className: 'ah-grid' },
                    m('Starting balance', `${money(r.init)}`),
                    m('Current balance', `${money(r.eq)}`),
                    m('Return', `${sg(r.ret)}${fmt(r.ret, 1)}%`, col(r.ret)),
                    m('P/L', `${sg(r.st.netPnl)}${money(r.st.netPnl)}`, col(r.st.netPnl)),
                    m('Win rate', `${fmt(r.st.winRate)}%`),
                    m('trades', fmt(r.st.total))),
                p.on && st && h(PropAlert, { C, st, rules, compact: true, riskNow: NaN }),
                h('div', { className: 'ah-acts' },
                    h('button', { type: 'button', onClick: () => setOpen(isOpen ? null : a.id) }, isOpen ? '▲ Close settings' : '⚙️ Settings & rules'),
                    accounts.length > 1 && h('button', { type: 'button', className: 'del', onClick: () => { if (window.confirm(`Delete account “${a.name}” and all its trades? This cannot be undone.`)) onDelete(a.id); } }, '🗑 Delete')),
                isOpen && h('div', { className: 'ah-set' },
                    lab('Account name', h(NameField, { value: a.name, onCommit: v => onUpdate(a.id, { name: v }) })),
                    lab('Starting balance ($)', h(NumField, { value: Number(a.balance) || 0, w: 96, onCommit: v => onUpdate(a.id, { balance: v }) })),
                    h('div', { className: 'ah-sec' }, 'Plan rules'),
                    lab('Risk per trade (max)', h(NumField, { value: rules.riskPct, suffix: '%', max: 100, onCommit: v => onUpdate(a.id, { rules: { ...rules, riskPct: v } }) })),
                    lab('Max trades per day', h(NumField, { value: rules.maxTrades, min: 1, onCommit: v => onUpdate(a.id, { rules: { ...rules, maxTrades: Math.round(v) } }) })),
                    lab('Stop after consecutive losses', h(NumField, { value: rules.maxLossStreak, min: 1, onCommit: v => onUpdate(a.id, { rules: { ...rules, maxLossStreak: Math.round(v) } }) })),
                    h('div', { className: 'ah-hint' }, 'The losing-streak count resets when the day changes, and a break-even trade counts as neither a win nor a loss. A broken rule does not block logging; it only triggers a warning and a tag.'),
                    h('div', { className: 'ah-sec' }, 'Prop account'),
                    h('label', { className: 'ah-row' }, h('span', null, 'Live drawdown alert'), h('input', { type: 'checkbox', checked: !!p.on, onChange: e => onUpdate(a.id, { prop: { ...p, on: e.target.checked } }) })),
                    p.on && h(React.Fragment, null,
                        lab('Total drawdown limit', h(NumField, { value: p.maxDD, suffix: '%', max: 100, onCommit: v => onUpdate(a.id, { prop: { ...p, maxDD: v } }) })),
                        lab('Daily loss limit', h(NumField, { value: p.dailyLoss, suffix: '%', max: 100, onCommit: v => onUpdate(a.id, { prop: { ...p, dailyLoss: v } }) })),
                        lab('Profit target', h(NumField, { value: p.target, suffix: '%', max: 1000, onCommit: v => onUpdate(a.id, { prop: { ...p, target: v } }) })),
                        h('div', { className: 'ah-row' }, h('span', null, 'Drawdown type'),
                            h('span', { className: 'ah-seg' },
                                h('button', { type: 'button', className: p.ddType !== 'trailing' ? 'on' : '', onClick: () => onUpdate(a.id, { prop: { ...p, ddType: 'static' } }) }, 'Static'),
                                h('button', { type: 'button', className: p.ddType === 'trailing' ? 'on' : '', onClick: () => onUpdate(a.id, { prop: { ...p, ddType: 'trailing' } }) }, 'Trailing'))),
                        h('div', { className: 'ah-hint' }, 'Percentages are relative to the account\'s starting balance. “Static”: drawdown measured from the starting balance; “Trailing”: from the highest recorded balance. Only closed trades logged in the journal are counted.'))));
        }),
        h('div', { className: 'ah-add' },
            h('input', { value: newName, onChange: e => setNewName(e.target.value), placeholder: 'New account name' }),
            h('button', { type: 'button', onClick: onAdd }, '+ Add account')),
        h('div', { className: 'ah-sub' },
            h('div', null, h('b', null, '💳 Subscription'), h('small', null, subText)),
            h('button', { type: 'button', onClick: onOpenSub }, info && info.kind === 'none' ? 'Renew' : 'Manage')));
}

/* ===== Exports: performance card (image / PDF) and CSV ===== */
function dlBlob(blob, name) {
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = name; a.style.display = 'none';
    document.body.appendChild(a); a.click();
    setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 4000);
}
function pdfFromJpeg(jpeg, W, H, pw, ph) {
    const enc = new TextEncoder(), parts = [], offs = [];
    let len = 0;
    const push = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; };
    push('%PDF-1.4\n');
    const obj = (n, body) => { offs[n] = len; push(n + ' 0 obj\n'); push(body); push('\nendobj\n'); };
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
    offs[4] = len;
    push('4 0 obj\n');
    push(`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);
    push(jpeg);
    push('\nendstream\nendobj\n');
    const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
    obj(5, `<< /Length ${content.length} >>\nstream\n${content}\nendstream`);
    const xref = len;
    let x = 'xref\n0 6\n0000000000 65535 f \n';
    for (let i = 1; i <= 5; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`);
    return new Blob(parts, { type: 'application/pdf' });
}
function rangeOf(kind, from, to) {
    const today = toLocalISODate(new Date());
    const ago = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return toLocalISODate(d); };
    if (kind === '7') return [ago(6), today];
    if (kind === '30') return [ago(29), today];
    if (kind === '90') return [ago(89), today];
    if (kind === 'month') return [today.slice(0, 8) + '01', today];
    if (kind === 'custom') return [from || '0000-00-00', to || '9999-99-99'];
    return ['0000-00-00', '9999-99-99'];
}
const exportLang = () => (typeof window !== 'undefined' && window.TradyarI18n && window.TradyarI18n.getLang() === 'fa' && window.TRADYAR_FA) ? 'fa' : 'en';
const exTr = (s) => exportLang() === 'fa' ? window.TradyarI18n.t(s) : s;
const faDate = (d) => { try { return new Date(d + 'T00:00:00').toLocaleDateString(exportLang() === 'fa' ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' }); } catch (e) { return d; } };
function jalaliISO(d) {
    try {
        const parts = new Intl.DateTimeFormat('fa-IR-u-nu-latn', { year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(d + 'T12:00:00'));
        const g = (t) => (parts.find(p => p.type === t) || {}).value || '';
        return `${g('year')}/${g('month')}/${g('day')}`;
    } catch (e) { return d; }
}
const EXP_I18N = {
    en: {
        cols: ['Date', 'Time', 'Account', 'Symbol', 'Direction', 'Session', 'Timeframe', 'Strategy', 'Entry', 'Stop loss', 'Target', 'Exit', 'Volume (lots)', 'Result', 'Net P/L ($)', 'Commission ($)', 'Swap ($)', 'Risk (%)', 'Risk:Reward', 'Followed plan?', 'Rule score', 'Broken rules', 'Mistakes', 'Emotion', 'Notes'],
        win: 'Win', loss: 'Loss', be: 'Break-even', yes: 'Yes', no: 'No', buy: 'Buy', sell: 'Sell',
        rules: { risk: 'Risk above plan', trades: 'Too many trades in a day', streak: 'Kept trading after a losing streak' },
    },
};
function buildCsv(list, accounts, lang) {
    const T = (lang === 'fa' && window.TRADYAR_FA && window.TRADYAR_FA.export) || EXP_I18N.en, nm = {};
    const isFa = T !== EXP_I18N.en;
    const tx = (v) => (isFa && v) ? window.TradyarI18n.t(String(v)) : v;
    accounts.forEach(a => { nm[a.id] = legacyVal(a.name); });
    const dir = (v) => legacyVal(v) === 'Buy' ? T.buy : legacyVal(v) === 'Sell' ? T.sell : (v || '');
    const cols = [
        t => isFa ? jalaliISO(t.date) : t.date, t => t.time, t => tx(nm[t.accountId || 'default']), t => t.symbol, t => dir(t.direction), t => tx(t.session), t => t.timeframe, t => tx(t.strategy),
        t => t.entryPrice, t => t.stopLoss, t => t.target, t => t.exitPrice, t => t.volume, t => T[resultOf(t)] || '', t => t.pnl, t => t.commission, t => t.swap,
        t => t.riskPercent, t => t.rr == null || t.rr === '' ? '' : Number(t.rr).toFixed(2), t => t.followedPlan === 'yes' ? T.yes : t.followedPlan === 'no' ? T.no : '',
        t => t.ruleScore, t => Array.isArray(t.ruleBreaks) ? t.ruleBreaks.map(k => T.rules[k] || k).join(' | ') : '',
        t => Array.isArray(t.mistakes) ? t.mistakes.map(tx).join(' | ') : '', t => tx(t.emotion), t => t.notes,
    ];
    const esc = (v) => { const s = v == null ? '' : String(v); return /[",\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const body = [T.cols.map(esc).join(',')].concat(list.map(t => cols.map(f => esc(f(t))).join(','))).join('\r\n');
    // A UTF-8 BOM is only added when the text really has non-ASCII characters (Persian, emoji). In a pure-ASCII file the
    // BOM would be the only non-ASCII bytes, and some phone viewers then guess a Chinese encoding (GBK) and show it as Chinese characters.
    return (/[^\x00-\x7f]/.test(body) ? '\ufeff' : '') + body;
}
function buildReport(trades, accounts, scope, kind, from, to) {
    const [a, b] = rangeOf(kind, from, to);
    const accs = scope === 'all' ? accounts : accounts.filter(x => x.id === scope);
    const ids = new Set(accs.map(x => x.id));
    const list = trades.filter(t => ids.has(t.accountId || 'default') && t.date >= a && t.date <= b).sort(byDayTime);
    const st = computeStats(list);
    const init = accs.reduce((s, x) => s + (Number(x.balance) || 0), 0);
    let cur = 0, worst = 0, run = 0;
    const curve = [0];
    list.forEach(t => {
        run += Number(t.pnl) || 0; curve.push(run);
        const r = resultOf(t);
        if (r === 'loss') { cur++; worst = Math.max(worst, cur); } else if (r === 'win') cur = 0;
    });
    const known = list.filter(t => t.followedPlan === 'yes' || t.followedPlan === 'no');
    const scored = list.filter(t => typeof t.ruleScore === 'number');
    const plan = known.length ? known.filter(t => t.followedPlan === 'yes').length / known.length * 100 : scored.length ? scored.reduce((s, t) => s + t.ruleScore, 0) / scored.length : null;
    const best = (key) => { const g = groupBy(list.filter(t => t[key]), key); return g.length ? g.slice().sort((x, y) => y.netPnl - x.netPnl)[0] : null; };
    const dates = list.map(t => t.date);
    const label = kind === 'all' ? (dates.length ? `${faDate(dates[0])} – ${faDate(dates[dates.length - 1])}` : 'All time') : `${faDate(a)} – ${faDate(b)}`;
    const name = scope === 'all' ? 'All accounts' : (accs[0] ? accs[0].name : '');
    return { list, st, init, curve, worst, plan, label, name, bestSym: best('symbol'), bestSes: best('session'), ret: init > 0 ? st.netPnl / init * 100 : 0, rr: st.avgLoss > 0 ? st.avgWin / st.avgLoss : null };
}
function drawReport(cv, R, C, hide) {
    const W = 1080, H = 1600, ctx = cv.getContext('2d');
    const FA = exportLang() === 'fa';
    cv.width = W; cv.height = H;
    const FONT = FA ? "'Vazirmatn', Tahoma, sans-serif" : (getComputedStyle(document.body).fontFamily || 'Tahoma, sans-serif'), MONO = "'Inter', system-ui, sans-serif";
    const rr = (x, y, w, h, r) => { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
    const txt = (s, x, y, size, weight, color, o = {}) => { if (!o.mono) s = exTr(String(s)); ctx.direction = o.dir || (FA ? 'rtl' : 'ltr'); ctx.textAlign = o.align || (FA ? 'right' : 'left'); ctx.textBaseline = 'alphabetic'; ctx.globalAlpha = o.alpha == null ? 1 : o.alpha; ctx.fillStyle = color; ctx.font = `${weight} ${size}px ${o.mono ? MONO : FONT}`; ctx.fillText(String(s), x, y); ctx.globalAlpha = 1; };
    const fitTxt = (s, x, y, size, weight, color, maxW, o = {}) => { if (!o.mono) s = exTr(String(s)); let sz = size; ctx.font = `${weight} ${sz}px ${o.mono ? MONO : FONT}`; while (sz > 20 && ctx.measureText(String(s)).width > maxW) { sz -= 2; ctx.font = `${weight} ${sz}px ${o.mono ? MONO : FONT}`; } txt(s, x, y, sz, weight, color, o); };
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * .75, 0, 20, W * .75, 0, 760);
    g.addColorStop(0, C.accent + '40'); g.addColorStop(1, C.accent + '00');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const lg = ctx.createLinearGradient(70, 70, 134.6, 166.9); lg.addColorStop(0, '#3A6EFF'); lg.addColorStop(.5, '#8A5CF6'); lg.addColorStop(1, '#FFAA28');
    rr(70, 70, 84, 84, 19); ctx.fillStyle = lg; ctx.fill();
    [[91.9, 117.5, 10.5, 16.3, '#0E1220'], [106.7, 106.2, 10.5, 27.6, '#0E1220'], [121.6, 92.7, 10.5, 41.1, '#FFFFFF']].forEach(([x, y, w, h, c]) => { rr(x, y, w, h, 3.5); ctx.fillStyle = c; ctx.fill(); });
    ctx.direction = 'ltr'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = `700 48px Poppins, Inter, sans-serif`;
    ctx.fillStyle = C.text; ctx.fillText('Trad', 176, 112);
    const trw = ctx.measureText('Trad').width; ctx.fillStyle = '#FFAA28'; ctx.fillText('yar', 176 + trw, 112);
    txt('TRADING JOURNAL', 178, 146, 20, 500, C.text, { dir: 'ltr', align: 'left', mono: true, alpha: .55 });
    txt('Performance report', 1010, 112, 44, 800, C.text, { align: 'right' });
    txt(`${exTr(R.name)} · ${exTr(R.label)}`, 1010, 156, 26, 500, C.text, { align: 'right', alpha: .65 });
    rr(70, 220, 940, 290, 36); ctx.fillStyle = C.bgCard || C.bg; ctx.fill(); ctx.strokeStyle = C.text + '1f'; ctx.lineWidth = 2; ctx.stroke();
    const net = R.st.netPnl, col = net >= 0 ? C.positive : C.negative, sg = net >= 0 ? '+' : '';
    if (!hide) {
        const bal = `${money(R.init + net)}`;
        if (FA) {
            ctx.font = `600 24px ${MONO}`;
            const bw = ctx.measureText(bal).width;
            txt(bal, 102, 268, 24, 600, C.text, { dir: 'ltr', align: 'left', mono: true, alpha: .8 });
            txt('Balance', 102 + bw + 12, 268, 22, 500, C.text, { dir: 'ltr', align: 'left', alpha: .55 });
        } else {
            ctx.font = `500 22px ${FONT}`;
            const lw = ctx.measureText('Balance').width;
            txt('Balance', 102, 268, 22, 500, C.text, { alpha: .55 });
            txt(bal, 102 + lw + 12, 268, 24, 600, C.text, { dir: 'ltr', align: 'left', mono: true, alpha: .8 });
        }
    }
    txt(hide ? 'Total return' : 'Net P/L', 540, 300, 30, 600, C.text, { align: 'center', alpha: .65 });
    txt(hide ? `${sg}${fmt(R.ret, 1)}%` : `${sg}${money(net)}`, 540, 414, 124, 800, col, { dir: 'ltr', align: 'center', mono: true });
    txt(hide ? `${fmt(R.st.total)} trades` : `${fmt(R.st.total)} trades · return ${sg}${fmt(R.ret, 1)}%`, 540, 478, 28, 500, C.text, { align: 'center', alpha: .6 });
    const pf = R.st.profitFactor === Infinity ? '∞' : fmt(R.st.profitFactor, 2);
    const bestSub = (x) => x ? (hide ? `Win rate ${fmt(x.winRate)}%` : `${x.netPnl >= 0 ? '+' : ''}${money(x.netPnl)}`) : '';
    const cells = [
        ['Win rate', `${fmt(R.st.winRate)}%`], ['Profit factor', pf],
        ['Risk/Reward', R.rr == null ? '—' : `1:${fmt(R.rr, 2)}`], ['Number of trades', fmt(R.st.total)],
        ['Best symbol', R.bestSym ? R.bestSym.name : '—', bestSub(R.bestSym)], ['Best session', R.bestSes ? R.bestSes.name : '—', bestSub(R.bestSes)],
        ['Max drawdown', hide ? `${fmt(R.init > 0 ? R.st.maxDD / R.init * 100 : 0, 1)}%` : `${money(R.st.maxDD)}`], ['Worst losing streak', fmt(R.worst)],
        ['Plan adherence', R.plan == null ? '—' : `${fmt(R.plan)}%`], ['Wins / Losses', `${fmt(R.st.wins)} / ${fmt(R.st.losses)}`],
    ];
    cells.forEach(([label, val, sub], i) => {
        const row = Math.floor(i / 2), colI = i % 2, x = (colI === 0) === !FA ? 70 : 540, y = 545 + row * 148;
        rr(x, y, 470, 128, 26); ctx.fillStyle = C.text + '0d'; ctx.fill();
        txt(label, FA ? x + 446 : x + 24, y + 46, 26, 600, C.text, { alpha: .65 });
        if (sub) txt(sub, FA ? x + 24 : x + 446, y + 46, 22, 600, sub.startsWith('-') ? C.negative : C.text, { dir: 'ltr', align: FA ? 'left' : 'right', mono: true, alpha: .8 });
        const latin = /^[\x00-\x7F]*$/.test(String(val));
        fitTxt(val, FA ? x + 446 : x + 24, y + 104, 46, 800, C.text, 410, { dir: (latin || !FA) ? 'ltr' : 'rtl', align: FA ? 'right' : 'left', mono: latin });
    });
    const cx = 70, cy = 545 + 5 * 148 + 4, cw = 940, ch = 230, pts = R.curve;
    rr(cx, cy, cw, ch, 26); ctx.fillStyle = C.text + '0a'; ctx.fill();
    if (pts.length > 1) {
        const mn = Math.min(0, ...pts), mx = Math.max(0, ...pts), sp = (mx - mn) || 1;
        const X = (i) => cx + 28 + (cw - 56) * i / (pts.length - 1), Y = (v) => cy + ch - 24 - (ch - 48) * (v - mn) / sp;
        ctx.beginPath(); pts.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)));
        ctx.lineTo(X(pts.length - 1), cy + ch - 14); ctx.lineTo(X(0), cy + ch - 14); ctx.closePath();
        const fg = ctx.createLinearGradient(0, cy, 0, cy + ch); fg.addColorStop(0, col + '55'); fg.addColorStop(1, col + '00'); ctx.fillStyle = fg; ctx.fill();
        ctx.beginPath(); pts.forEach((v, i) => i ? ctx.lineTo(X(i), Y(v)) : ctx.moveTo(X(i), Y(v)));
        ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
    }
    else txt('Your growth curve will build here as you log trades', 540, cy + 122, 24, 500, C.text, { align: 'center', alpha: .5 });
    txt(`Made with Tradyar · ${new Date().toLocaleDateString(FA ? 'fa-IR' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}`, 540, H - 36, 22, 500, C.text, { align: 'center', alpha: .45 });
}
function ExportHub({ C, accounts, trades, activeAccountId, onToast }) {
    const h = React.createElement;
    const [scope, setScope] = useState(activeAccountId), [kind, setKind] = useState('all');
    const [from, setFrom] = useState(''), [to, setTo] = useState(''), [hide, setHide] = useState(false);
    const cv = useRef(null);
    const lang = exportLang();
    const R = useMemo(() => buildReport(trades, accounts, scope, kind, from, to), [trades, accounts, scope, kind, from, to, lang]);
    useEffect(() => {
        let dead = false;
        const go = () => { if (!dead && cv.current) drawReport(cv.current, R, C, hide); };
        if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('700 48px Poppins'), lang === 'fa' ? document.fonts.load('600 26px Vazirmatn') : null, document.fonts.ready]).then(go, go); else go();
        return () => { dead = true; };
    }, [R, C, hide, lang]);
    const fname = (ext) => `tradyar-${kind === 'all' ? 'all' : kind}-${toLocalISODate(new Date())}.${ext}`;
    const toBlob = (type, q) => new Promise(res => cv.current.toBlob(res, type, q));
    const savePng = async () => { const b = await toBlob('image/png'); if (b) { dlBlob(b, fname('png')); onToast('Card image saved ✅', 'good'); } };
    const savePdf = async () => {
        const b = await toBlob('image/jpeg', 0.93);
        if (!b) return;
        const W = cv.current.width, H = cv.current.height;
        dlBlob(pdfFromJpeg(new Uint8Array(await b.arrayBuffer()), W, H, W / 2, H / 2), fname('pdf'));
        onToast('PDF saved ✅', 'good');
    };
    const canShare = typeof navigator !== 'undefined' && navigator.share && navigator.canShare;
    const share = async () => {
        const b = await toBlob('image/png');
        if (!b) return;
        const f = new File([b], fname('png'), { type: 'image/png' });
        try { if (navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: exTr('Performance report') }); else dlBlob(b, fname('png')); }
        catch (e) { }
    };
    const saveCsv = () => {
        if (!R.list.length) return onToast('No trades in this range', 'bad');
        dlBlob(new Blob([buildCsv(R.list, accounts, exportLang())], { type: 'text/csv;charset=utf-8' }), fname('csv'));
        onToast(`CSV with ${fmt(R.list.length)} trades saved ✅`, 'good');
    };
    const chips = [['all', 'All'], ['7', '7 days'], ['30', '30 days'], ['90', '90 days'], ['month', 'This month'], ['custom', 'Custom']];
    const empty = R.list.length === 0;
    return h('div', { className: 'mm-body ex' },
        h('label', { className: 'ex-f' }, 'Account',
            h('select', { value: scope, onChange: e => setScope(e.target.value) }, h('option', { value: 'all' }, 'All accounts'), accounts.map(a => h('option', { key: a.id, value: a.id }, a.name)))),
        h('div', { className: 'ex-f' }, 'Date range',
            h('div', { className: 'ex-chips' }, chips.map(([k, l]) => h('button', { key: k, type: 'button', className: kind === k ? 'on' : '', onClick: () => setKind(k) }, l)))),
        kind === 'custom' && h('div', { className: 'ex-dates' },
            h('label', { className: 'ex-f' }, 'From', h('input', { type: 'date', value: from, onChange: e => setFrom(e.target.value) })),
            h('label', { className: 'ex-f' }, 'To', h('input', { type: 'date', value: to, onChange: e => setTo(e.target.value) }))),
        h('label', { className: 'ex-check' }, h('input', { type: 'checkbox', checked: hide, onChange: e => setHide(e.target.checked) }), 'Show percentages only (hide dollar amounts and balance)'),
        h('canvas', { ref: cv, className: 'ex-cv' }),
        h('div', { className: 'ah-hint' }, empty ? 'There are no trades in this account and range; change the account or range.' : `${fmt(R.list.length)} trades in this range · the card above is exactly what gets saved.`),
        h('div', { className: 'ex-btns' },
            h('button', { type: 'button', disabled: empty, onClick: savePng }, '🖼 Card image'),
            h('button', { type: 'button', disabled: empty, onClick: savePdf }, '📄 PDF'),
            canShare && h('button', { type: 'button', disabled: empty, onClick: share }, '📤 Share'),
            h('button', { type: 'button', disabled: empty, onClick: saveCsv }, '📊 History CSV')),
        h('div', { className: 'ah-hint' }, 'The CSV is a separate file and is not imported into Google Sheets automatically: in Google Sheets, choose “File → Import → Upload” and pick this file. A full backup (for moving or restoring) is available from “Download backup” in the menu.'));
}
/* ===== Tradyar brand: icon, splash ===== */
function TradyarMark({ size = 40, id = 'tm' }) {
    const h = React.createElement, gid = 'tmg-' + id;
    return h('svg', { width: size, height: size, viewBox: '0 0 1024 1024', 'aria-hidden': 'true', style: { display: 'block', flexShrink: 0 } },
        h('defs', null, h('linearGradient', { id: gid, gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 787, y2: 1181 },
            h('stop', { offset: 0, stopColor: '#3A6EFF' }), h('stop', { offset: .5, stopColor: '#8A5CF6' }), h('stop', { offset: 1, stopColor: '#FFAA28' }))),
        h('rect', { width: 1024, height: 1024, rx: 230, fill: `url(#${gid})` }),
        h('rect', { className: 'tm-b tm-b1', x: 267, y: 579, width: 128, height: 199, rx: 43, fill: '#0E1220' }),
        h('rect', { className: 'tm-b tm-b2', x: 448, y: 441, width: 128, height: 337, rx: 43, fill: '#0E1220' }),
        h('rect', { className: 'tm-b tm-b3', x: 629, y: 277, width: 128, height: 501, rx: 43, fill: '#FFFFFF' }));
}
function Splash({ ready, onDone }) {
    const h = React.createElement;
    const rootR = useRef(null), iconR = useRef(null), wordR = useRef(null), chartR = useRef(null);
    const [minDone, setMinDone] = useState(false);
    const ran = useRef(false), done = useRef(false);
    const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Full intro once per browser session; later opens use the short version
    const full = useRef((() => { try { if (sessionStorage.getItem('tr-intro')) return false; sessionStorage.setItem('tr-intro', '1'); } catch (e) { } return !reduce; })()).current;
    const D = full ? 1550 : 0;
    const finish = () => { if (done.current) return; done.current = true; onDone(); };
    // Only transform and opacity are animated (no filters or heavy shadows) so it stays smooth on low-end phones
    useEffect(() => {
        const i = iconR.current, w = wordR.current;
        if (!reduce && i && w && i.animate && w.animate) {
            const soft = 'cubic-bezier(.22,1,.36,1)';
            i.animate([{ transform: 'translateY(10px) scale(.88)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 750, delay: D, easing: soft, fill: 'both' });
            i.querySelectorAll('.tm-b').forEach((bar, k) => {
                bar.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 560, delay: D + 280 + k * 130, easing: soft, fill: 'both' });
            });
            w.animate([{ transform: 'translateX(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 800, delay: D + 420, easing: soft, fill: 'both' });
        }
        const t1 = setTimeout(() => setMinDone(true), reduce ? 150 : (full ? 3400 : 1500));
        const t2 = setTimeout(finish, 9000); // Very slow network: don't let the splash get stuck
        return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);
    useEffect(() => {
        if (!(ready && minDone) || ran.current) return;
        ran.current = true;
        const i = iconR.current, w = wordR.current, r = rootR.current, c = chartR.current;
        if (reduce || !i || !w || !r || !i.animate) { finish(); return; }
        const run = async () => {
            const ir = i.getBoundingClientRect(), wr = w.getBoundingClientRect();
            const vw = window.innerWidth, vh = window.innerHeight;
            const dx = vw / 2 - (ir.left + ir.width / 2);
            const wx = vw / 2 - wr.left;
            const S = Math.min(12, Math.max(vw, vh) / ir.width * 1.1);
            const glide = 'cubic-bezier(.65,0,.25,1)';
            const T = (el, kf, o) => el.animate(kf, Object.assign({ fill: 'forwards' }, o));
            if (c && c.animate) T(c, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' });
            T(w, [{ transform: 'translateX(0) scaleX(1)', opacity: 1 }, { transform: `translateX(${wx}px) scaleX(.1)`, opacity: 0 }], { duration: 720, easing: glide });
            await T(i, [{ transform: 'translateX(0) scale(1)' }, { transform: `translateX(${dx}px) scale(1)` }], { duration: 720, easing: glide }).finished;
            await T(i, [{ transform: `translateX(${dx}px) scale(1)` }, { transform: `translateX(${dx}px) scale(.93)` }], { duration: 230, easing: 'cubic-bezier(.33,0,.2,1)' }).finished;
            const zoom = T(i, [
                { transform: `translateX(${dx}px) scale(.93)`, opacity: 1 },
                { transform: `translateX(${dx}px) scale(${S})`, opacity: 1, offset: .72 },
                { transform: `translateX(${dx}px) scale(${S * 1.06})`, opacity: 0 }
            ], { duration: 800, easing: 'cubic-bezier(.55,0,.3,1)' });
            T(r, [{ opacity: 1 }, { opacity: 1, offset: .5 }, { opacity: 0 }], { duration: 800, easing: 'ease-in' });
            const page = document.getElementById('app-page');
            if (page && page.animate) page.animate([{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 850, delay: 320, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
            await zoom.finished;
            finish();
        };
        run().catch(finish);
    }, [ready, minDone]);
    const LINE = 'M0 250 L35 232 L65 244 L105 200 L140 214 L175 168 L200 150';
    const bars = [[35, 232], [65, 244], [105, 200], [140, 214], [175, 168]];
    const chart = full ? h('svg', { className: 'sp-chart', ref: chartR, viewBox: '0 0 400 300', 'aria-hidden': 'true' },
        h('defs', null, h('linearGradient', { id: 'spg', gradientUnits: 'userSpaceOnUse', x1: 0, y1: 0, x2: 200, y2: 0 },
            h('stop', { offset: 0, stopColor: '#3A6EFF' }), h('stop', { offset: .55, stopColor: '#8A5CF6' }), h('stop', { offset: 1, stopColor: '#FFAA28' }))),
        bars.map(([x, y], k) => h('rect', { key: k, className: 'sp-c', x: x - 6, y: y + 10, width: 12, height: 300 - y - 10, rx: 4, style: { '--d': (0.2 + k * 0.26) + 's' } })),
        h('path', { className: 'sp-line', d: LINE, pathLength: 1 }),
        h('g', { className: 'sp-dot' },
            h('circle', { r: 12, fill: 'rgba(255,170,40,.28)' }),
            h('circle', { r: 4.5, fill: '#FFAA28' }),
            h('animateMotion', { dur: '1.5s', begin: '0.15s', fill: 'freeze', path: LINE, calcMode: 'spline', keyTimes: '0;1', keySplines: '.45 0 .2 1' })),
        h('circle', { className: 'sp-ping', cx: 200, cy: 150, r: 4, fill: 'none', stroke: '#8A5CF6', strokeWidth: 1.6 })) : null;
    return h('div', { className: 'sp-root', ref: rootR, onClick: () => setMinDone(true) },
        chart,
        h('div', { className: 'sp-stage' },
            h('div', { className: 'sp-icon', ref: iconR }, h(TradyarMark, { size: 92, id: 'sp' })),
            h('div', { className: 'sp-word', ref: wordR }, h('b', null, 'Trad', h('i', null, 'yar')), h('small', null, 'TRADING JOURNAL'))));
}

function BootScreen() {
    const h = React.createElement;
    return h('div', { className: 'bt-root' },
        h('div', { className: 'bt-top' }, h('b', null, 'Trad', h('i', null, 'yar')), h('small', null, 'TRADING JOURNAL')),
        h('div', { className: 'bt-mid' },
            h('div', { className: 'bt-icon' }, h(TradyarMark, { size: 104, id: 'bt' })),
            h('div', { className: 'bt-txt' }, 'Loading…')));
}
function SupportLinks() {
    const h = React.createElement;
    if (!SUPPORT_WA && !SUPPORT_IG) return null;
    return h('div', { className: 'sb-contacts' },
                SUPPORT_WA && h('a', { className: 'sb-contact wa', href: 'https://wa.me/' + SUPPORT_WA, target: '_blank', rel: 'noopener' },
                    h('span', { className: 'sb-ico' }, h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round' },
                        h('path', { d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' }),
                        h('path', { transform: 'translate(6.4 6.3) scale(.45)', strokeWidth: 3.6, d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' }))),
                    h('span', { className: 'sb-ct' }, h('b', null, 'WhatsApp'), h('small', null, 'Messages only'))),
                SUPPORT_IG && h('a', { className: 'sb-contact ig', href: 'https://instagram.com/' + SUPPORT_IG, target: '_blank', rel: 'noopener' },
                    h('span', { className: 'sb-ico' }, h('svg', { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'none', stroke: '#fff', strokeWidth: 2 },
                        h('rect', { x: 3.5, y: 3.5, width: 17, height: 17, rx: 5 }),
                        h('circle', { cx: 12, cy: 12, r: 4 }),
                        h('circle', { cx: 17.3, cy: 6.7, r: 1.1, fill: '#fff', stroke: 'none' }))),
                    h('span', { className: 'sb-ct' }, h('b', null, 'Instagram'), h('small', null, '@' + SUPPORT_IG))));
}

function SubBody({ sub, onPaid, onLegal }) {
    const h = React.createElement;
    const [tx, setTx] = useState(''), [busy, setBusy] = useState(false), [msg, setMsg] = useState(null), [copied, setCopied] = useState(false);
    const info = sub ? subInfo(sub) : null;
    const total = info && info.kind === 'paid' ? 30 : 7;
    const pct = info ? Math.min(100, Math.round(info.left / total * 100)) : 0;
    const title = !info ? 'Checking…' : info.kind === 'paid' ? 'Subscription active' : info.kind === 'trial' ? 'Free trial' : 'Subscription expired';
    const copy = () => { try { navigator.clipboard.writeText(WALLET_ADDR).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }); } catch (e) { } };
    const verify = async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true); setMsg(null);
        try {
            if (!sb) throw new Error('Couldn\'t connect to the server; reload the page');
            if (!/^0x[0-9a-fA-F]{64}$/.test(tx.trim())) throw new Error('The transaction hash is invalid; it must start with 0x and be 66 characters long (copy the whole hash)');
            const { data, error } = await sb.functions.invoke('smooth-endpoint', { body: { txid: tx.trim() } });
            if (error) {
                let real = '';
                try { if (error.context && typeof error.context.json === 'function') { const j = await error.context.json(); real = (j && (j.msg || j.error || j.message)) || ''; } }
                catch (e2) { }
                throw new Error(real || 'Could not reach the server (' + String(error.message || error.name || '').slice(0, 70) + ')');
            }
            if (!data || !data.ok) throw new Error((data && data.msg) || 'Not verified');
            setMsg({ ok: true, t: `Payment confirmed ✅ Your subscription is active until ${new Date(data.paid_until).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}` });
            setTx('');
            try { Cloud.retry(); } catch (e3) { }
            if (onPaid) onPaid();
        }
        catch (x) { setMsg({ ok: false, t: x.message }); }
        setBusy(false);
    };
    return h('div', { className: 'mm-body' },
        h('div', { className: 'sb-hero' },
            h('small', null, title),
            h('b', null, info && info.kind !== 'none' ? info.daysText : '—'),
            h('small', null, info && info.kind !== 'none' ? 'until ' + info.date : 'Subscribe to continue'),
            h('div', { className: 'sb-bar' }, h('i', { style: { width: pct + '%' } }))),
        h('div', { className: 'sb-price' }, h('span', null, 'Monthly subscription · USDT (BEP-20 network)'), h('b', null, '$5')),
        h('div', { className: 'sb-step' }, h('span', null, '1'), h('div', null, 'From your wallet or exchange, send at least 5 USDT ', h('b', null, 'strictly on the BEP-20 network (BNB Smart Chain)'), ' to this address:',
            h('div', { className: 'sb-wallet' }, WALLET_ADDR),
            h('button', { type: 'button', className: 'sb-copy', onClick: copy }, copied ? '✓ Copied' : 'Copy address'))),
        h('div', { className: 'sb-step' }, h('span', null, '2'), h('div', null, 'After sending, copy the transaction ID (TXID) from your wallet or exchange and ', h('b', null, 'within 2 hours of sending'), ', paste it in the next step.')),
        msg && h('div', { className: 'sb-msg ' + (msg.ok ? 'ok' : 'bad') }, msg.t),
        h('form', { className: 'sb-step', onSubmit: verify, style: { flexWrap: 'wrap' } }, h('span', null, '3'),
            h('div', { style: { flex: 1, minWidth: 0 } }, 'Paste the transaction ID here:',
                h('input', { value: tx, onChange: e => { setTx(e.target.value); setMsg(null); }, placeholder: '0x…', dir: 'ltr', style: { width: '100%', marginTop: 6, textAlign: 'left' }, autoComplete: 'off', spellCheck: 'false' }),
                h('button', { className: 'mm-btn', style: { marginTop: 8, width: '100%' }, disabled: busy || tx.trim().length < 60 }, busy ? 'Checking the network…' : 'Verify payment'))),
        h('div', { className: 'sb-warn' }, '⚠️ BEP-20 network only. Funds sent on another network (such as TRC-20 or ERC-20) cannot be recovered. Account for the transfer fee separately so the amount received is at least 5 USDT. Network confirmation takes 1–2 minutes.'),
        (SUPPORT_WA || SUPPORT_IG) && h('div', { className: 'sb-support' },
            h('div', { className: 'sb-support-t' }, 'Paid but not verified?'),
            h('div', { className: 'sb-support-s' }, 'If automatic verification didn\'t work or more than 2 hours have passed, send your transaction ID to support; after review, your subscription will be activated manually.'),
            h(SupportLinks, null)),
        onLegal && h('div', { style: { textAlign: 'center' } }, h('button', { type: 'button', className: 'lg-link', onClick: onLegal }, 'Terms & refund policy')));
}
function ChangePass({ user, onDone }) {
    const [o, setO] = useState(''), [p, setP] = useState(''), [p2, setP2] = useState(''), [err, setErr] = useState('');
    const go = async (e) => { e.preventDefault(); if (p !== p2)
        return setErr('New password and confirmation don\'t match'); try {
        await Auth.changePassword(user.email, o, p);
        onDone();
    }
    catch (x) {
        setErr(x.message);
    } };
    return (React.createElement("form", { className: "mm-body", onSubmit: go },
        React.createElement("label", { className: "mm-f" },
            "Current password",
            React.createElement("input", { type: "password", value: o, onChange: e => { setO(e.target.value); setErr(''); }, autoComplete: "current-password" })),
        React.createElement("label", { className: "mm-f" },
            "New password",
            React.createElement("input", { type: "password", value: p, onChange: e => { setP(e.target.value); setErr(''); }, autoComplete: "new-password" })),
        React.createElement("label", { className: "mm-f" },
            "Repeat new password",
            React.createElement("input", { type: "password", value: p2, onChange: e => { setP2(e.target.value); setErr(''); }, autoComplete: "new-password" })),
        err && React.createElement("div", { className: "au-err" }, err),
        React.createElement("button", { className: "mm-btn" }, "Save new password")));
}
const LEGAL_DATE = 'Last updated: November 2026';
const LEGAL_TERMS = [
    ['1. About Tradyar', ['Tradyar is an online trading journal that helps you log, analyze and review your trades. Using the site means you have read and accept these terms.']],
    ['2. This site is not financial advice', ['Tradyar does not provide signals, investment advice or financial advice, and is not a broker. Statistics, scores and reports are based only on the information you enter. Every trading decision, and any profit or loss that results, is solely yours. Financial markets carry high risk, and you may lose all of your capital.']],
    ['3. User account', ['To use the service, you must create an account with your own email and verify it with a 6-digit code. You are responsible for keeping your password safe, and for everything done with your account. If you think someone has gained access to your account, change your password and tell support.']],
    ['4. Subscription and payment', [
        'The first seven days after creating an account are free. After that, a 30-day subscription costs $5 and is paid in USDT on the BEP-20 network.',
        'After you pay, you enter the transaction ID (TXID) in the “Subscription & payment” section so it can be checked and your subscription activated. Payments sent on a different network or to a wrong address cannot be traced or refunded.',
        'When your subscription ends, your data is not deleted and you can still view and export it; only logging or editing trades is locked until you renew.']],
    ['5. Refund policy', [
        'Because the first seven days are free and you can try every feature before paying, payments are normally non-refundable.',
        'A refund is issued only in these two cases:',
        ['You were charged more than once for the same payment.', 'The payment was confirmed but your subscription was not activated because of a technical issue that was never resolved.'],
        'In these cases, send your transaction ID to support. We first try to fix the problem, and if that fails, the amount is returned to your own wallet. Network fees may be deducted from the refunded amount.']],
    ['6. Proper use', ['You may not sell your account to others, split one account\'s subscription between several people, attack or put pressure on the system, or use the site for anything illegal. Violations may result in your account being restricted or closed.']],
    ['7. Data and backups', ['Your journal data is stored in your cloud account and is available from any device with the same email. Still, no service is 100% error-free. We suggest using “Download backup” from the site menu now and then and keeping a copy of your own.']],
    ['8. Availability and liability', ['We try to keep the site stable, but we do not promise it will never go down or be completely error-free. The site is provided “as is”, and we are not liable for trading losses or for damage caused by outages, errors or data loss, except where the law does not allow liability to be disclaimed.']],
    ['9. Changes to these terms', ['We may update these terms. The new version is published here, and continuing to use the site means you accept it.']],
    ['10. Contact us', ['For support, payment follow-up or any question, contact us via WhatsApp or Instagram, as listed at the bottom of the “Subscription & payment” page.']]
];
const LEGAL_PRIVACY = [
    ['1. What information we keep', [
        'Only what the journal needs to work:',
        ['Email and username', 'Password (stored encrypted; we cannot see your password)', 'Your journal data: accounts, trades, notes and appearance settings', 'Subscription status and the transaction IDs you enter for payment']]],
    ['2. Why and where we keep it', ['This information is used only to log you in, show your journal, activate your subscription and provide support. Data is stored on the Supabase cloud service, and each user\'s access is limited to their own rows. The site administrator has access to subscription and payment information in order to activate subscriptions and follow up on support.']],
    ['3. Selling and sharing', ['We do not sell your information or share it with anyone for advertising. The site has no advertising or behavior-tracking tools.']],
    ['4. External services', [
        'The site uses a few external services to work:',
        ['Supabase for login and data storage', 'An email service for sending verification and password-reset codes', 'Google Fonts and the cdnjs and jsDelivr CDNs to load fonts and libraries; these services can see your IP address when the page opens'],
        'Payments happen on the blockchain, and transaction IDs and addresses are public by nature.']],
    ['5. Browser storage', ['To keep you signed in and remember your appearance and settings, some values are stored in your own browser. They are removed when you log out or clear your browser data, but your journal data stays in your cloud account.']],
    ['6. Your control over your data', ['At any time you can download a full backup of your data from the menu, delete the trades of an account, or change your password. If you want your account and all its data deleted completely, request it through support, and it is done after identity verification.']],
    ['7. Security', ['We use encrypted connections (HTTPS) and access locking in the database. Still, 100% security does not exist; choose a strong, unique password and don\'t share it with anyone.']],
    ['8. Changes', ['If this policy changes, the new version is published here.']]
];
function LegalBody({ initial }) {
    const h = React.createElement;
    const [tab, setTab] = useState(initial === 'privacy' ? 'privacy' : 'terms');
    const data = tab === 'terms' ? LEGAL_TERMS : LEGAL_PRIVACY;
    return h('div', { className: 'mm-body lg-legal' },
        h('div', { className: 'lg-tabs', role: 'tablist' },
            h('button', { type: 'button', role: 'tab', className: tab === 'terms' ? 'on' : '', onClick: () => setTab('terms') }, 'Terms of Use'),
            h('button', { type: 'button', role: 'tab', className: tab === 'privacy' ? 'on' : '', onClick: () => setTab('privacy') }, 'Privacy Policy')),
        h('div', { className: 'lg-date' }, LEGAL_DATE),
        data.map(([title, parts], k) => h('div', { className: 'lg-sec', key: tab + k },
            h('h4', null, title),
            parts.map((x, j) => Array.isArray(x)
                ? h('ul', { key: j }, x.map((li, q) => h('li', { key: q }, li)))
                : h('p', { key: j }, x)))));
}
function HelpBody() {
    return (React.createElement("div", { className: "mm-body mm-help" },
        React.createElement("p", null,
            React.createElement("b", null, "Pages:"),
            " On each page, the top bar separates the sections; tap a section to view it."),
        React.createElement("p", null,
            React.createElement("b", null, "Logging a trade:"),
            " use the + button at the bottom of the screen or this menu."),
        React.createElement("p", null,
            React.createElement("b", null, "Data storage:"),
            " Your trades and settings are saved to your cloud account and are available on any device with the same email; clearing browser data loses nothing. “Download backup” is just an extra copy on your own device and is worth taking now and then."),
        React.createElement("p", null,
            React.createElement("b", null, "Multiple accounts:"),
            " every user has their own separate data, and nobody else can access yours.")));
}

const SUBS = { 0: ['Summary', 'R & risk', 'Equity', 'Behavior'], 1: ['Sessions & symbols', 'Strategies & R:R'], 3: ['Weeks', 'Weekdays'], 4: ['Matrix', 'History'] };
const SUB_ICONS = { 0: [LayoutDashboard, Target, TrendingUp, Award], 1: [Globe, Award], 3: [CalendarDays, Layers], 4: [Layers, FileText] };
const subChip = (pg, i, lb) => { const Ico = (SUB_ICONS[pg] || [])[i] || FileText; return [React.createElement(Ico, { key: 'i', size: 20 }), React.createElement('span', { key: 's' }, lb)]; };
function TradingJournal({ user, onLogout }) {
    const [theme, setTheme] = useState(DEFAULT_THEME);
    const [trades, setTrades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [navDir, setNavDir] = useState('f');
    const [detailId, setDetailId] = useState(null);
    const [showMenu, setShowMenu] = useState(false);
    const [page, setPage] = useState(0);
    const [activeNav, setActiveNav] = useState(0);
    const [subs, setSubs] = useState({ 0: 0, 1: 0, 3: 0, 4: 0 });
    const sub = subs[page] || 0;
    const [modal, setModal] = useState(null);
    const inPage = useRef(false);
    useEffect(() => {
        const isPage = !!modal && modal !== 'more';
        if (isPage) {
            const want = '#/' + modal;
            if (location.hash !== want) { try { if (inPage.current) history.replaceState(null, '', want); else history.pushState(null, '', want); } catch (e) { } }
            inPage.current = true;
        } else if (inPage.current) {
            inPage.current = false;
            if (/^#\/\w+/.test(location.hash)) { try { history.back(); } catch (e) { } }
        }
    }, [modal]);
    useEffect(() => { const onPop = () => { if (!/^#\/\w+/.test(location.hash)) { inPage.current = false; setModal(null); } }; window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop); }, []);
    const [subx, setSubx] = useState(null);
    const loadSub = async () => {
        try {
            if (!sb) return;
            const p = await sb.from('profiles').select('trial_ends_at').eq('id', user.id).maybeSingle();
            const c = await sb.from('payment_claims').select('paid_until').eq('user_id', user.id).eq('status', 'verified').order('paid_until', { ascending: false }).limit(1);
            if (p.error || c.error)
                throw new Error('sub-load');
            setSubx({ trialEnds: p.data ? p.data.trial_ends_at : null, paidUntil: c.data && c.data[0] ? c.data[0].paid_until : null });
        }
        catch (e) { if ((loadSub.tries = (loadSub.tries || 0) + 1) <= 4) setTimeout(loadSub, 2500 * loadSub.tries); }
    };
    useEffect(() => { loadSub(); }, []);
    const locked = !!subx && subInfo(subx).kind === 'none';
    const lockedNew = () => {
        if (!locked)
            return false;
        setModal('sub');
        setTimeout(() => showToast('Your subscription has expired; renew to log new trades', 'bad'), 50);
        return true;
    };
    const [showDrawer, setShowDrawer] = useState(false);
    React.useEffect(() => { const h = e => { if (e.key === 'Escape')
        setShowDrawer(false); }; window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h); }, []);
    const [showControls, setShowControls] = useState(false);
    const NAV_ITEMS = [
        { id: 0, label: 'Overview', icon: LayoutDashboard },
        { id: 1, label: 'Session & symbol', icon: Layers },
        { id: 3, label: 'Weeks & days', icon: CalendarDays },
        { id: 4, label: 'Matrix & history', icon: FileText },
    ];
    const exportCSV = () => {
        const rows = trades.filter(x => (x.accountId || 'default') === activeAccountId);
        if (!rows.length)
            return showToast('No trades to export', 'bad');
        const keys = Array.from(rows.reduce((s, r) => { Object.keys(r).forEach(k => s.add(k)); return s; }, new Set()));
        const esc = v => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
        const csv = '\ufeff' + [keys.join(',')].concat(rows.map(r => keys.map(k => esc(r[k])).join(','))).join('\n');
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
        a.download = 'fx-journal-trades.csv';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };
    const clearTrades = () => {
        if (!window.confirm('All trades in this account will be deleted. Continue?'))
            return;
        if (!window.confirm('This can\'t be undone. If you haven\'t taken a backup, do it first. Are you sure?'))
            return;
        persistTrades(trades.filter(x => (x.accountId || 'default') !== activeAccountId));
        showToast('Trades for this account were deleted', 'good');
    };
    const handleNavClick = (id) => {
        if (id === activeNav) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        setNavDir(id > activeNav ? 'f' : 'b'); setPage(id); setActiveNav(id); window.scrollTo({ top: 0 });
    };
    const closeFormSoft = () => {
        const el = document.querySelector('.modal-backdrop');
        const done = () => { setShowForm(false); setForm(EMPTY_FORM); setEditingId(null); };
        if (el && !el.classList.contains('closing')) { el.classList.add('closing'); setTimeout(done, 230); } else { done(); }
    };
    const [historySearch, setHistorySearch] = useState('');
    const [historyFilter, setHistoryFilter] = useState('all');
    const [dateRange, setDateRange] = useState({ from: '', to: '' });
    const [toast, setToast] = useState(null);
    const showToast = (msg, tone = 'good') => {
        const id = Date.now();
        setToast({ msg, tone, id });
        const dur = Math.min(7000, Math.max(2300, 1400 + String(msg).length * 60));
        setTimeout(() => setToast(t => (t && t.id === id ? Object.assign({}, t, { leaving: true }) : t)), dur);
        setTimeout(() => setToast(t => (t && t.id === id ? null : t)), dur + 320);
    };
    const [accounts, setAccounts] = useState(DEFAULT_ACCOUNTS);
    const [activeAccountId, setActiveAccountId] = useState('default');
    const [newAccountName, setNewAccountName] = useState('');
    const [showAccountManager, setShowAccountManager] = useState(false);
    const [showSheets, setShowSheets] = useState(false);
    const [sheetsUrl, setSheetsUrl] = useState('');
    const [sheetsBusy, setSheetsBusy] = useState(false);
    const [balance, setBalance] = useState(1000);
    const [balanceText, setBalanceText] = useState('1000');
    const [userName, setUserName] = useState('');
    const [showNamePrompt, setShowNamePrompt] = useState(false);
    const [nameInput, setNameInput] = useState('');
    const [strategies, setStrategies] = useState(DEFAULT_STRATEGIES);
    const [newStrategy, setNewStrategy] = useState('');
    const [form, setForm] = useState(EMPTY_FORM);
    const [editingId, setEditingId] = useState(null);
    const [showAlerts, setShowAlerts] = useState(true);
    const menuRef = useRef(null);
    const fileInputRef = useRef(null);
    const C = theme;
    useEffect(() => {
        (async () => {
            try {
                const a = await storage.get('journal-accounts');
                if (a && a.value)
                    setAccounts(JSON.parse(a.value).map(x => ({ ...x, name: legacyVal(x.name) })));
                const aa = await storage.get('journal-active-account');
                if (aa && aa.value)
                    setActiveAccountId(aa.value);
                try { const cc = await storage.get('journal-contracts'); if (cc && cc.value) Object.assign(CONTRACT_OVERRIDES, JSON.parse(cc.value)); } catch (e) { }
                const su = await storage.get('journal-sheets-url');
                if (su && su.value)
                    setSheetsUrl(su.value);
            }
            catch (e) { }
            try {
                const res = await storage.get('journal-trades');
                if (res && res.value) {
                    const parsed = JSON.parse(res.value).map(t => normTrade({ ...t, accountId: t.accountId || 'default', day: weekdayFaFromDate(t.date) || t.day }));
                    setTrades(parsed);
                }
                else {
                    setTrades([]);
                }
            }
            catch (e) {
                setTrades([]);
            }
            try {
                const t = await storage.get('journal-theme');
                if (t && t.value)
                    setTheme(JSON.parse(t.value));
            }
            catch (e) { }
            try {
                const b = await storage.get('journal-balance');
                if (b && b.value) {
                    const val = JSON.parse(b.value);
                    setBalance(val);
                    setBalanceText(String(val));
                }
            }
            catch (e) { }
            try {
                const s = await storage.get('journal-strategies');
                if (s && s.value)
                    setStrategies(JSON.parse(s.value));
                else
                    await storage.set('journal-strategies', JSON.stringify(DEFAULT_STRATEGIES));
            }
            catch (e) { }
            try {
                const savedName = await storage.get('journal-username');
                setUserName(savedName && savedName.value ? savedName.value : user.name);
            }
            catch (e) {
                setUserName(user.name);
            }
            try {
                const alerts = await storage.get('journal-alerts');
                if (alerts && alerts.value)
                    setShowAlerts(JSON.parse(alerts.value));
            }
            catch (e) { }
            setLoading(false);
        })();
    }, []);
    useEffect(() => {
        const onClick = (e) => { if (menuRef.current && !menuRef.current.contains(e.target))
            setShowMenu(false); };
        const onKey = (e) => {
            if (e.key === 'Escape') {
                setShowMenu(false);
                setShowControls(false);
                setShowForm(false);
                setShowAccountManager(false);
                setShowSheets(false);
            }
        };
        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, []);
    const persistTrades = async (next) => {
        setTrades(next);
        try {
            await storage.set('journal-trades', JSON.stringify(next));
        }
        catch (e) { }
    };
    const persistAccounts = async (next) => { setAccounts(next); try {
        await storage.set('journal-accounts', JSON.stringify(next));
    }
    catch (e) { } };
    const switchAccount = async (id) => {
        setActiveAccountId(id);
        try {
            await storage.set('journal-active-account', id);
        }
        catch (e) { }
        const a = accounts.find(x => x.id === id);
        if (a) {
            setBalance(Number(a.balance || 0));
            setBalanceText(String(a.balance || 0));
        }
    };
    const addAccount = async () => {
        const name = newAccountName.trim();
        if (!name)
            return;
        const id = 'acc_' + Date.now();
        const next = [...accounts, { id, name, balance: 1000, currency: 'USD' }];
        await persistAccounts(next);
        setNewAccountName('');
        await switchAccount(id);
        showToast('New account created ✅', 'good');
    };
    const deleteAccount = async (id) => {
        if (accounts.length <= 1) {
            showToast('At least one account must remain', 'bad');
            return;
        }
        const next = accounts.filter(a => a.id !== id);
        await persistAccounts(next);
        const kept = trades.filter(t => (t.accountId || 'default') !== id);
        await persistTrades(kept);
        if (id === activeAccountId) {
            const nextActive = next[0];
            setActiveAccountId(nextActive.id);
            setBalance(Number(nextActive.balance || 0));
            setBalanceText(String(nextActive.balance || 0));
            try {
                await storage.set('journal-active-account', nextActive.id);
            }
            catch (e) { }
        }
        showToast('Account deleted', 'neutral');
    };
    const updateAccount = async (id, patch) => {
        if (patch.name != null) {
            const nn = String(patch.name).trim().toLowerCase();
            if (accounts.some(a => a.id !== id && String(a.name).trim().toLowerCase() === nn)) { showToast('An account with this name already exists', 'neutral'); return; }
            showToast('Account renamed ✅');
        }
        const next = accounts.map(a => a.id === id ? { ...a, ...patch } : a);
        await persistAccounts(next);
        if (id === activeAccountId && patch.balance != null) {
            setBalance(Number(patch.balance) || 0);
            setBalanceText(String(patch.balance));
        }
    };
    const updateActiveAccountBalance = async (value) => {
        const v = Number(value);
        if (!Number.isFinite(v))
            return;
        const next = accounts.map(a => a.id === activeAccountId ? { ...a, balance: v } : a);
        await persistAccounts(next);
        setBalance(v);
        setBalanceText(String(v));
    };
    const saveSheetsUrl = async () => { try {
        await storage.set('journal-sheets-url', sheetsUrl.trim());
        showToast('Google Sheets URL saved ✅', 'good');
    }
    catch (e) { } };
    const pushToGoogleSheets = async () => {
        if (!sheetsUrl.trim()) {
            setShowSheets(true);
            showToast('Enter your Google Sheet Web App URL first', 'bad');
            return;
        }
        setSheetsBusy(true);
        try {
            const payload = { account: activeAccount, exportedAt: new Date().toISOString(), trades: activeTrades.map(t => ({ ...t, pips: calcPips(t), r: calcTradeR(t, activeBalance) })) };
            await fetch(sheetsUrl.trim(), { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
            showToast('Request sent — check your sheet (there is no automatic confirmation)', 'good');
        }
        catch (e) {
            showToast('Google Sheets connection failed', 'bad');
        }
        finally {
            setSheetsBusy(false);
        }
    };
    const updateTheme = async (patch) => {
        const next = { ...theme, ...patch };
        setTheme(next);
        try {
            await storage.set('journal-theme', JSON.stringify(next));
        }
        catch (e) { }
    };
    const resetTheme = () => updateTheme(DEFAULT_THEME);
    const updateBalance = async (val) => {
        const numeric = Number(val);
        if (!Number.isFinite(numeric) || numeric < 0)
            return;
        setBalance(numeric);
        setBalanceText(String(numeric));
        const nextAccounts = accounts.map(a => a.id === activeAccountId ? { ...a, balance: numeric } : a);
        setAccounts(nextAccounts);
        try {
            await storage.set('journal-accounts', JSON.stringify(nextAccounts));
            await storage.set('journal-balance', JSON.stringify(numeric));
        }
        catch (e) { }
    };
    const onBalanceTextChange = (raw) => {
        setBalanceText(raw);
        const parsed = parseFloat(raw);
        if (!isNaN(parsed))
            updateBalance(parsed);
    };
    const onBalanceBlur = () => {
        if (isNaN(parseFloat(balanceText)))
            setBalanceText(String(balance));
    };
    const saveName = async () => {
        const name = nameInput.trim();
        if (!name)
            return;
        setUserName(name);
        try {
            await storage.set('journal-username', name);
        }
        catch (e) { }
        setShowNamePrompt(false);
    };
    const persistStrategies = async (next) => {
        setStrategies(next);
        try {
            await storage.set('journal-strategies', JSON.stringify(next));
        }
        catch (e) { }
    };
    const addStrategyOption = () => {
        const name = newStrategy.trim();
        if (!name || strategies.includes(name))
            return;
        persistStrategies([...strategies, name]);
        setForm({ ...form, strategy: name });
        setNewStrategy('');
    };
    const removeStrategyOption = (name) => {
        persistStrategies(strategies.filter(s => s !== name));
        if (form.strategy === name)
            setForm({ ...form, strategy: '' });
    };
    const setExitFrom = (source) => {
        const val = source === 'stop' ? form.stopLoss : form.target;
        if (val !== '')
            setForm({ ...form, exitPrice: val });
    };
    const calcPnlFromPrices = () => {
        const entry = parseFloat(form.entryPrice);
        const exit = parseFloat(form.exitPrice);
        const vol = parseFloat(form.volume);
        if (!Number.isFinite(entry) || !Number.isFinite(exit) || !Number.isFinite(vol))
            return false;
        const symbol = form.symbol === 'Custom' ? form.customSymbol.trim().toUpperCase() : form.symbol;
        const spec = pnlSpec(symbol, exit, form.convRate, form.contractSize);
        if (!spec) { showToast('Enter the value of 1 unit of movement for this symbol in the Prices section, or enter the profit manually', 'neutral'); return false; }
        if (!spec.toUsd) { showToast(`To calculate, enter the ${spec.need} rate in the form`, 'neutral'); return false; }
        const mult = spec.size * spec.toUsd;
        const sign = form.direction === 'Buy' ? 1 : -1;
        const grossPnl = (exit - entry) * sign * vol * mult;
        const commission = parseFloat(form.commission) || 0;
        const swap = parseFloat(form.swap) || 0;
        const pnl = grossPnl + commission + swap;
        const nextResult = pnl > 0 ? 'win' : pnl < 0 ? 'loss' : 'be';
        setForm(prev => ({ ...prev, pnl: pnl.toFixed(2), result: nextResult, pnlManual: false }));
        return true;
    };
    useEffect(() => {
        if (form.pnlManual)
            return;
        const entry = parseFloat(form.entryPrice);
        const exit = parseFloat(form.exitPrice);
        const vol = parseFloat(form.volume);
        if (!Number.isFinite(entry) || !Number.isFinite(exit) || !Number.isFinite(vol))
            return;
        const symbol = form.symbol === 'Custom' ? form.customSymbol.trim().toUpperCase() : form.symbol;
        const spec = pnlSpec(symbol, exit, form.convRate, form.contractSize);
        if (!spec || !spec.toUsd)
            return;
        const mult = spec.size * spec.toUsd;
        const sign = form.direction === 'Buy' ? 1 : -1;
        const grossPnl = (exit - entry) * sign * vol * mult;
        const commission = parseFloat(form.commission) || 0;
        const swap = parseFloat(form.swap) || 0;
        const pnl = grossPnl + commission + swap;
        const pnlText = pnl.toFixed(2);
        const nextResult = pnl > 0 ? 'win' : pnl < 0 ? 'loss' : 'be';
        if (form.pnl !== pnlText || form.result !== nextResult) {
            setForm(prev => ({ ...prev, pnl: pnlText, result: nextResult }));
        }
    }, [form.entryPrice, form.exitPrice, form.volume, form.direction, form.symbol, form.customSymbol, form.commission, form.swap, form.pnlManual, form.convRate, form.contractSize]);
    const addTrade = async () => {
        const symbol = form.symbol === 'Custom' ? form.customSymbol.trim().toUpperCase() : form.symbol;
        const pnl = parseFloat(form.pnl);
        if (!symbol || !Number.isFinite(pnl)) {
            showToast('Enter the symbol and the final P/L', 'bad');
            return;
        }
        if (!form.date) {
            showToast('Enter the trade date', 'bad');
            return;
        }
        const expectedResult = pnl > 0 ? 'win' : pnl < 0 ? 'loss' : 'be';
        if (form.result !== expectedResult) {
            showToast('The trade result doesn\'t match the P/L entered', 'bad');
            return;
        }
        const rr = calcRR(form.entryPrice, form.stopLoss, form.target);
        const oldTrade = editingId ? trades.find(t => t.id === editingId) : null;
        const ev = editingId ? null : evalRules(activeTrades, { date: form.date, riskPercent: form.riskPercent }, activeRules);
        const newTrade = {
            id: Date.now(),
            accountId: activeAccountId,
            date: form.date, symbol, session: form.session, timeframe: form.timeframe || '', day: weekdayFaFromDate(form.date), time: form.time,
            direction: form.direction, entryPrice: form.entryPrice, stopLoss: form.stopLoss, target: form.target,
            exitPrice: form.exitPrice, volume: form.volume, convRate: form.convRate || '', contractSize: form.contractSize || '', strategy: form.strategy, result: form.result,
            emotion: form.emotion, pnl, rr,
            commission: parseFloat(form.commission) || 0,
            swap: parseFloat(form.swap) || 0,
            riskPercent: parseFloat(form.riskPercent) || 1,
            notes: form.notes || '', quality: form.quality || 0, followedPlan: form.followedPlan || '', mistakes: Array.isArray(form.mistakes) ? form.mistakes : [],
            ruleBreaks: ev ? ev.breaks : (oldTrade ? oldTrade.ruleBreaks : undefined), ruleScore: ev ? ev.score : (oldTrade ? oldTrade.ruleScore : undefined),
        };
        { const cs = parseFloat(form.contractSize); if (!fxPair(symbol) && cs > 0 && CONTRACT_OVERRIDES[symbol] !== cs) { CONTRACT_OVERRIDES[symbol] = cs; try { storage.set('journal-contracts', JSON.stringify(CONTRACT_OVERRIDES)); } catch (e) { } } }
        if (ev && ev.breaks.length && !newTrade.mistakes.includes('Rule broken'))
            newTrade.mistakes = [...newTrade.mistakes, 'Rule broken'];
        let next;
        if (editingId) {
            next = trades.map(t => t.id === editingId ? { ...newTrade, id: editingId } : t);
            showToast('Trade updated ✅', 'good');
            setEditingId(null);
        }
        else {
            next = [...trades, newTrade];
            showToast((pnl >= 0 ? `Trade logged — profit ${money(pnl)} ✅` : `Trade logged — loss ${money(Math.abs(pnl))}`) + (ev && ev.breaks.length ? ` · ⚠️ rule broken (score ${ev.score})` : ''), pnl >= 0 && !(ev && ev.breaks.length) ? 'good' : 'bad');
        }
        await persistTrades(next);
        setForm(EMPTY_FORM);
        setShowForm(false);
    };
    const deleteTrade = async (id) => { await persistTrades(trades.filter(t => t.id !== id)); showToast('Trade deleted', 'neutral'); };
    const editTrade = (trade) => {
        setForm({
            date: trade.date, symbol: SYMBOL_PRESETS.includes(trade.symbol) ? trade.symbol : 'Custom', customSymbol: SYMBOL_PRESETS.includes(trade.symbol) ? '' : trade.symbol, session: trade.session, timeframe: trade.timeframe || '',
            time: trade.time || '', direction: trade.direction,
            entryPrice: trade.entryPrice || '', stopLoss: trade.stopLoss || '', target: trade.target || '',
            exitPrice: trade.exitPrice || '', volume: trade.volume || '', convRate: trade.convRate || '', contractSize: trade.contractSize || '', strategy: trade.strategy || '',
            result: trade.result || 'win', emotion: trade.emotion || '', pnl: String(trade.pnl), pnlManual: true,
            commission: String(trade.commission || ''), swap: String(trade.swap || ''), riskPercent: String(trade.riskPercent || '1'),
            notes: trade.notes || '', quality: trade.quality || 0, followedPlan: trade.followedPlan || '', mistakes: trade.mistakes || [],
        });
        setEditingId(trade.id);
        setShowForm(true);
    };
    const exportData = async () => {
        const data = { trades, balance, userName, strategies, theme, accounts, activeAccountId, exportedAt: new Date().toISOString() };
        const text = JSON.stringify(data, null, 2);
        const fname = `journal-backup-${toLocalISODate(new Date())}.json`;
        try {
            const file = new File([text], fname, { type: 'application/json' });
            const inFrame = window.self !== window.top;
            if (inFrame && navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: 'Tradyar backup' });
                showToast('Backup ready ✅', 'good');
                return;
            }
        }
        catch (err) { if (err && err.name === 'AbortError') return; }
        try {
            const blob = new Blob([text], { type: 'application/octet-stream' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = fname;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            setTimeout(() => { document.body.removeChild(a); URL.revokeObjectURL(url); }, 4000);
            showToast('Backup file downloaded ✅', 'good');
        }
        catch (err) {
            try { await navigator.clipboard.writeText(text); showToast('Download wasn\'t possible; the backup text was copied', 'good'); }
            catch (e2) { showToast('Saving the backup failed', 'bad'); }
        }
    };
    const importData = (e) => {
        const file = e.target.files[0];
        if (!file)
            return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const data = JSON.parse(ev.target.result);
                const bad = (m) => { throw new Error(m); };
                if (!data || typeof data !== 'object' || Array.isArray(data)) bad('format');
                const okAcc = (a) => a && typeof a === 'object' && a.id != null && typeof a.name === 'string';
                const okTr = (t) => t && typeof t === 'object' && /^\d{4}-\d{2}-\d{2}/.test(String(t.date || '')) && Number.isFinite(Number(t.pnl));
                if (data.accounts !== undefined && !(Array.isArray(data.accounts) && data.accounts.every(okAcc))) bad('accounts');
                if (data.trades !== undefined && !(Array.isArray(data.trades) && data.trades.every(okTr))) bad('trades');
                if (data.accounts === undefined && data.trades === undefined) bad('empty');
                const nA = Array.isArray(data.accounts) ? data.accounts.length : 0, nT = Array.isArray(data.trades) ? data.trades.length : 0;
                if (!window.confirm(`This file contains ${nA} accounts and ${nT} trades. Your current data will be replaced with it. Continue?`))
                    return;
                const importedAccounts = Array.isArray(data.accounts) && data.accounts.length ? data.accounts : null;
                if (importedAccounts) {
                    setAccounts(importedAccounts.map(x => ({ ...x, name: legacyVal(x.name) })));
                    storage.set('journal-accounts', JSON.stringify(importedAccounts));
                }
                const importedActiveId = data.activeAccountId && (!importedAccounts || importedAccounts.some(a => a.id === data.activeAccountId))
                    ? data.activeAccountId
                    : (importedAccounts ? importedAccounts[0].id : null);
                if (importedActiveId) {
                    setActiveAccountId(importedActiveId);
                    storage.set('journal-active-account', importedActiveId);
                    const importedActive = importedAccounts === null || importedAccounts === void 0 ? void 0 : importedAccounts.find(a => a.id === importedActiveId);
                    if (importedActive) {
                        setBalance(Number(importedActive.balance || 0));
                        setBalanceText(String(importedActive.balance || 0));
                    }
                }
                if (Array.isArray(data.trades)) {
                    persistTrades(data.trades.map(t => normTrade({ ...t, accountId: t.accountId || 'default', day: weekdayFaFromDate(t.date) || t.day })));
                }
                if (data.balance !== undefined && data.balance !== null && Number.isFinite(Number(data.balance))) {
                    setBalance(Number(data.balance));
                    setBalanceText(String(data.balance));
                }
                if (data.userName) {
                    setUserName(data.userName);
                    storage.set('journal-username', data.userName);
                }
                if (data.strategies) {
                    setStrategies(data.strategies);
                    storage.set('journal-strategies', JSON.stringify(data.strategies));
                }
                if (data.theme) {
                    setTheme(data.theme);
                    storage.set('journal-theme', JSON.stringify(data.theme));
                }
                showToast('Data restored successfully ✅', 'good');
            }
            catch (err) {
                showToast('The backup file is not valid; nothing was changed', 'bad');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    };
    const activeTrades = useMemo(() => trades.filter(t => (t.accountId || 'default') === activeAccountId), [trades, activeAccountId]);
    const activeAccount = accounts.find(a => a.id === activeAccountId) || accounts[0] || DEFAULT_ACCOUNTS[0];
    const activeBalance = Number((activeAccount === null || activeAccount === void 0 ? void 0 : activeAccount.balance) || balance || 0);
    const activeRules = useMemo(() => ruleOf(activeAccount), [activeAccount]);
    const propSt = useMemo(() => propStatus(activeAccount, activeTrades, activeRules), [activeAccount, activeTrades, activeRules]);
    const formEval = useMemo(() => showForm && !editingId ? evalRules(activeTrades, { date: form.date, riskPercent: form.riskPercent }, activeRules) : null, [showForm, editingId, activeTrades, form.date, form.riskPercent, activeRules]);
    const stats = useMemo(() => computeStats(activeTrades), [activeTrades]);
    const netPnlAnimated = useCountUp(stats.netPnl, 700);
    const bySession = useMemo(() => groupBy(activeTrades, 'session'), [activeTrades]);
    const byTimeframe = useMemo(() => groupBy(activeTrades.filter(t => t.timeframe), 'timeframe').sort((a, b) => TIMEFRAMES.indexOf(a.name) - TIMEFRAMES.indexOf(b.name)), [activeTrades]);
    const bySymbol = useMemo(() => groupBy(activeTrades, 'symbol'), [activeTrades]);
    const byStrategy = useMemo(() => {
        const normalized = activeTrades.map(t => ({ ...t, strategy: (t.strategy || '').trim() || 'No strategy' }));
        return groupBy(normalized, 'strategy');
    }, [activeTrades]);
    const byRR = useMemo(() => {
        const withRR = activeTrades.filter(t => typeof t.rr === 'number');
        const map = {};
        RR_BUCKETS.forEach(b => { map[b] = []; });
        withRR.forEach(t => { map[rrBucketOf(t.rr)].push(t); });
        return RR_BUCKETS.map(b => {
            const list = map[b];
            const wins = list.filter(t => (t.result ? t.result === 'win' : t.pnl > 0)).length;
            const winRate = list.length ? (wins / list.length) * 100 : 0;
            const netPnl = list.reduce((s, t) => s + t.pnl, 0);
            return { name: b, total: list.length, wins, winRate, netPnl };
        }).filter(b => b.total > 0);
    }, [activeTrades]);
    const orderedActiveTrades = useMemo(() => [...activeTrades].sort((a, b) => {
        const da = `${a.date || ''} ${a.time || '23:59'}`;
        const db = `${b.date || ''} ${b.time || '23:59'}`;
        return da.localeCompare(db) || Number(a.id || 0) - Number(b.id || 0);
    }), [activeTrades]);
    const equityCurve = useMemo(() => {
        let running = 0;
        const points = [{ name: 'Start', equity: 0 }];
        orderedActiveTrades.forEach((t, i) => {
            running += Number(t.pnl) || 0;
            points.push({ name: `#${i + 1}`, equity: Math.round(running * 100) / 100 });
        });
        return points;
    }, [orderedActiveTrades]);
    const calendarEquityCurve = useMemo(() => {
        if (!activeTrades.length)
            return [];
        const dates = [...new Set(activeTrades.map(t => t.date))].sort();
        const firstDate = dates[0], lastDate = dates[dates.length - 1];
        const pnlByDate = {};
        activeTrades.forEach(t => { pnlByDate[t.date] = (pnlByDate[t.date] || 0) + t.pnl; });
        const points = [{ name: 'Start', equity: 0 }];
        let running = 0;
        let cur = new Date(firstDate + 'T00:00:00');
        const last = new Date(lastDate + 'T00:00:00');
        while (cur <= last) {
            const dow = cur.getDay();
            if (dow !== 0 && dow !== 6) {
                const key = toLocalISODate(cur);
                if (pnlByDate[key] !== undefined)
                    running += pnlByDate[key];
                points.push({ name: `${weekdayFaFromDate(key)} ${fmtDateShort(cur)}`, equity: Math.round(running * 100) / 100 });
            }
            cur = new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + 1);
        }
        return points;
    }, [activeTrades]);
    const calendarEquityPeak = calendarEquityCurve.length ? Math.max(0, ...calendarEquityCurve.map(e => e.equity)) : 0;
    const calendarEquityLow = calendarEquityCurve.length ? Math.min(0, ...calendarEquityCurve.map(e => e.equity)) : 0;
    const calendarEquityCurrent = calendarEquityCurve.length ? calendarEquityCurve[calendarEquityCurve.length - 1].equity : 0;
    const calendarEquityCurrentAnimated = useCountUp(calendarEquityCurrent, 700);
    const equityPeak = equityCurve.length ? Math.max(0, ...equityCurve.map(e => e.equity)) : 0;
    const equityLow = equityCurve.length ? Math.min(0, ...equityCurve.map(e => e.equity)) : 0;
    const equityCurrent = equityCurve.length ? equityCurve[equityCurve.length - 1].equity : 0;
    const equityCurrentAnimated = useCountUp(equityCurrent, 700);
    const matrix = useMemo(() => {
        const symbols = [...new Set(activeTrades.map(t => t.symbol))];
        const cells = {};
        activeTrades.forEach(t => {
            const key = `${t.symbol}|${t.session}`;
            if (!cells[key])
                cells[key] = { pnl: 0, count: 0 };
            cells[key].pnl += t.pnl;
            cells[key].count += 1;
        });
        let bestKey = null, bestVal = -Infinity, worstKey = null, worstVal = Infinity;
        Object.entries(cells).forEach(([k, v]) => {
            if (v.pnl > bestVal) {
                bestVal = v.pnl;
                bestKey = k;
            }
            if (v.pnl < worstVal) {
                worstVal = v.pnl;
                worstKey = k;
            }
        });
        const maxAbs = Math.max(1, ...Object.values(cells).map(v => Math.abs(v.pnl)));
        return { symbols, cells, bestKey, worstKey, maxAbs };
    }, [activeTrades]);
    const bestSession = bySession[0];
    const bestSymbol = bySymbol[0];
    const worstSession = bySession.length ? bySession[bySession.length - 1] : null;
    const worstSymbol = bySymbol.length ? bySymbol[bySymbol.length - 1] : null;
    const bestStrategy = byStrategy[0];
    const worstStrategy = byStrategy.length ? byStrategy[byStrategy.length - 1] : null;
    const byDayOrdered = useMemo(() => {
        const grouped = groupBy(activeTrades, 'day');
        const map = {};
        grouped.forEach(g => { map[g.name] = g; });
        return DAYS.map(d => map[d] || { name: d, total: 0, netPnl: 0, winRate: 0, wins: 0, losses: 0 });
    }, [activeTrades]);
    const dayAvgStats = useMemo(() => {
        const dateMap = {};
        activeTrades.forEach(t => {
            if (!t.day)
                return;
            if (!dateMap[t.date])
                dateMap[t.date] = { day: t.day, pnl: 0 };
            dateMap[t.date].pnl += t.pnl;
        });
        return DAYS.map(day => {
            const occurrencesArr = Object.values(dateMap).filter(v => v.day === day);
            const occurrences = occurrencesArr.length;
            const totalPnl = occurrencesArr.reduce((s, v) => s + v.pnl, 0);
            const totalPercent = activeBalance > 0 ? (totalPnl / activeBalance) * 100 : 0;
            const avgPercent = occurrences ? totalPercent / occurrences : 0;
            const avgPnl = occurrences ? totalPnl / occurrences : 0;
            return { name: day, occurrences, totalPnl, totalPercent, avgPercent, avgPnl };
        });
    }, [activeTrades, activeBalance]);
    const worstDay = dayAvgStats.filter(d => d.occurrences > 0).sort((a, b) => a.avgPercent - b.avgPercent)[0] || null;
    const bestDay = dayAvgStats.filter(d => d.occurrences > 0).sort((a, b) => b.avgPercent - a.avgPercent)[0] || null;
    const weeklyStats = useMemo(() => {
        if (!activeTrades.length)
            return [];
        const byWeek = {};
        activeTrades.forEach(t => {
            const w = weekInfoFromDate(t.date);
            if (!w)
                return;
            if (!byWeek[w.key])
                byWeek[w.key] = { key: w.key, start: w.start, end: w.end, pnl: 0, count: 0, wins: 0 };
            byWeek[w.key].pnl += t.pnl;
            byWeek[w.key].count += 1;
            if (t.pnl > 0)
                byWeek[w.key].wins += 1;
        });
        return Object.values(byWeek).sort((a, b) => a.key.localeCompare(b.key)).map((w, i) => ({
            name: `Week ${i + 1}`,
            range: `${fmtDateShort(w.start)} – ${fmtDateShort(w.end)}`,
            netPnl: Math.round(w.pnl * 100) / 100,
            pips: Math.round(activeTrades.filter(t => { const wi = weekInfoFromDate(t.date); return wi && wi.key === w.key; }).reduce((s, t) => s + calcPips(t), 0) * 10) / 10,
            r: Math.round(activeTrades.filter(t => { const wi = weekInfoFromDate(t.date); return wi && wi.key === w.key; }).reduce((s, t) => s + calcTradeR(t, activeBalance), 0) * 100) / 100,
            percent: activeBalance > 0 ? (w.pnl / activeBalance) * 100 : 0,
            count: w.count,
            winRate: w.count ? (w.wins / w.count) * 100 : 0,
        }));
    }, [activeTrades, activeBalance]);
    const currentWeekInfo = useMemo(() => weekInfoFromDate(toLocalISODate(new Date())), []);
    const currentWeekTrades = useMemo(() => {
        if (!currentWeekInfo)
            return [];
        return activeTrades.filter(t => { const w = weekInfoFromDate(t.date); return w && w.key === currentWeekInfo.key; });
    }, [activeTrades, currentWeekInfo]);
    const currentWeekStats = useMemo(() => computeStats(currentWeekTrades), [currentWeekTrades]);
    const currentWeekPercent = activeBalance > 0 ? (currentWeekStats.netPnl / activeBalance) * 100 : 0;
    const emotionStats = useMemo(() => {
        const map = {};
        activeTrades.forEach(t => {
            if (!t.emotion)
                return;
            if (!map[t.emotion])
                map[t.emotion] = { count: 0, pnl: 0, wins: 0 };
            map[t.emotion].count += 1;
            map[t.emotion].pnl += t.pnl;
            if (t.pnl > 0)
                map[t.emotion].wins += 1;
        });
        return Object.entries(map).map(([name, data]) => ({
            name, count: data.count, pnl: data.pnl, winRate: data.count ? (data.wins / data.count) * 100 : 0,
        })).sort((a, b) => b.pnl - a.pnl);
    }, [activeTrades]);
    const hourlyStats = useMemo(() => {
        const map = {};
        activeTrades.forEach(t => {
            if (!t.time)
                return;
            const hour = t.time.split(':')[0];
            if (!map[hour])
                map[hour] = { count: 0, pnl: 0 };
            map[hour].count += 1;
            map[hour].pnl += t.pnl;
        });
        return Object.entries(map).map(([hour, data]) => ({ hour: `${hour}:00`, count: data.count, pnl: data.pnl, })).sort((a, b) => parseInt(a.hour) - parseInt(b.hour));
    }, [activeTrades]);
    const insights = useMemo(() => {
        const list = [];
        if (activeTrades.length < 5)
            return list;
        if (matrix.worstKey) {
            const [sym, sess] = matrix.worstKey.split('|');
            const cell = matrix.cells[matrix.worstKey];
            if (cell.pnl < 0)
                list.push({ tone: 'bad', text: `Based on your trades, you may want to avoid trading ${sym} in the ${sess} session — your total there is ${money(cell.pnl)}.` });
        }
        if (matrix.bestKey && matrix.bestKey !== matrix.worstKey) {
            const [sym, sess] = matrix.bestKey.split('|');
            const cell = matrix.cells[matrix.bestKey];
            if (cell.pnl > 0)
                list.push({ tone: 'good', text: `On the flip side, your best combination is ${sym} in the ${sess} session — it has brought in ${money(cell.pnl)} in profit.` });
        }
        if (worstDay && worstDay.avgPercent < 0) {
            list.push({ tone: 'bad', text: `${worstDay.name}s have been weak for you — an average loss of ${fmt(Math.abs(worstDay.avgPercent), 2)}% per ${worstDay.name}. You may want to trade less, or more carefully, on that day.` });
        }
        if (bestDay && bestDay.avgPercent > 0 && bestDay.name !== (worstDay && worstDay.name)) {
            list.push({ tone: 'good', text: `${bestDay.name}s are your best days — an average gain of ${fmt(bestDay.avgPercent, 2)}% per ${bestDay.name}.` });
        }
        if (worstStrategy && byStrategy.length > 1 && worstStrategy.netPnl < 0) {
            list.push({ tone: 'bad', text: `The “${worstStrategy.name}” strategy has performed worst (win rate ${fmt(worstStrategy.winRate, 0)}%, ${money(worstStrategy.netPnl)}) — worth reviewing.` });
        }
        if (bestStrategy && byStrategy.length > 1 && bestStrategy.netPnl > 0 && bestStrategy.name !== (worstStrategy && worstStrategy.name)) {
            list.push({ tone: 'good', text: `The “${bestStrategy.name}” strategy has delivered the best results — win rate ${fmt(bestStrategy.winRate, 0)}% and ${money(bestStrategy.netPnl)} in profit.` });
        }
        return list;
    }, [activeTrades, matrix, worstDay, bestDay, worstStrategy, bestStrategy, byStrategy]);
    const riskUnit = activeBalance > 0 ? 1 : 0; // Just a "we have a balance" flag; each trade's R is computed from its own actual risk
    const rStats = useMemo(() => computeRStats(activeTrades, activeBalance), [activeTrades, activeBalance]);
    const totalPips = useMemo(() => activeTrades.reduce((sum, t) => sum + calcPips(t), 0), [activeTrades]);
    const rAdvanced = useMemo(() => {
        let cumulative = 0, peak = 0, maxDrawdown = 0;
        const rows = orderedActiveTrades.map((t, i) => { const r = calcTradeR(t, activeBalance); cumulative += r; peak = Math.max(peak, cumulative); maxDrawdown = Math.max(maxDrawdown, peak - cumulative); return { name: `#${i + 1}`, r: Math.round(r * 100) / 100, cumulativeR: Math.round(cumulative * 100) / 100, drawdownR: Math.round((peak - cumulative) * 100) / 100 }; });
        const rs = rows.map(x => x.r);
        const wins = rs.filter(x => x > 0), losses = rs.filter(x => x < 0).map(Math.abs);
        const expectancy = rs.length ? rs.reduce((a, b) => a + b, 0) / rs.length : 0;
        const avgWin = wins.length ? wins.reduce((a, b) => a + b, 0) / wins.length : 0;
        const avgLoss = losses.length ? losses.reduce((a, b) => a + b, 0) / losses.length : 0;
        return { rows, cumulativeR: cumulative, maxDrawdownR: maxDrawdown, expectancy, avgWin, avgLoss, payoff: avgLoss ? avgWin / avgLoss : 0 };
    }, [orderedActiveTrades, activeBalance]);
    const RESULT_META = {
        win: { label: 'Win', color: C.positive },
        loss: { label: 'Loss', color: C.negative },
        be: { label: 'Break-even', color: C.accent },
    };
    const filteredTrades = useMemo(() => {
        const normQ = (x) => String(x == null ? '' : x).toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[\s\u200c_\-\/.]/g, '');
        const q = normQ(historySearch);
        return [...activeTrades].reverse().filter(t => {
            const matchesQuery = !q || [t.symbol, t.strategy, t.session, t.timeframe, t.notes].some(x => normQ(x).includes(q));
            const matchesFilter = historyFilter === 'all' || resultOf(t) === historyFilter;
            let matchesDate = true;
            if (dateRange.from)
                matchesDate = matchesDate && t.date >= dateRange.from;
            if (dateRange.to)
                matchesDate = matchesDate && t.date <= dateRange.to;
            return matchesQuery && matchesFilter && matchesDate;
        });
    }, [activeTrades, historySearch, historyFilter, dateRange]);
    const CustomTooltip = ({ active, payload, label }) => {
        if (!active || !payload || !payload.length)
            return null;
        return (React.createElement("div", { style: { background: C.bgAlt, border: '1px solid #ffffff22', borderRadius: 8, padding: '10px 14px', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 12 } },
            React.createElement("div", { style: { color: '#c7ccd6', marginBottom: 4 } }, label),
            payload.map((p, i) => (React.createElement("div", { key: i, style: { color: p.value >= 0 ? C.positive : C.negative } },
                p.name ? `${p.name}: ` : '',
                money(p.value))))));
    };
    const StatCard = ({ label: rawLabel, value, sub, tone }) => {
        const label = String(rawLabel).replace(EMOJI_LEAD, '');
        const color = tone === 'good' ? C.positive : tone === 'bad' ? C.negative : C.accent;
        const glow = tone === 'good' ? C.positive : tone === 'bad' ? C.negative : C.accent;
        const ref = useRef(null);
        const onMove = (e) => {
            const el = ref.current;
            if (!el)
                return;
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            el.style.transform = `perspective(600px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg) translateY(-3px)`;
        };
        const onLeave = () => { if (ref.current)
            ref.current.style.transform = 'perspective(600px) rotateX(0) rotateY(0) translateY(0)'; };
        return (React.createElement("div", { ref: ref, className: "stat-card glass-effect", onMouseMove: onMove, onMouseLeave: onLeave, style: { borderRadius: 14, padding: '12px 14px', boxShadow: `0 8px 20px ${glow}0f` } },
            React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, fontFamily: "'Inter', system-ui, sans-serif" } }, label),
            React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 21, fontWeight: 500, color, marginTop: 6 } }, value),
            sub && React.createElement("div", { style: { fontSize: 13, color: `${C.text}77`, marginTop: 6 } }, sub)));
    };
    const DualRateCard = ({ label, rightValue, rightSub, leftValue, leftSub, sub }) => (React.createElement("div", { className: "stat-card glass-effect", style: { borderRadius: 14, padding: '12px 14px', boxShadow: `0 8px 20px ${C.accent}0f` } },
        React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, fontFamily: "'Inter', system-ui, sans-serif" } }, label),
        React.createElement("div", { style: { display: 'flex', marginTop: 10 } },
            React.createElement("div", { style: { flex: 1, textAlign: 'center' } },
                React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 22, fontWeight: 500, color: C.accent } }, rightValue),
                React.createElement("div", { style: { fontSize: 11.5, color: `${C.text}66`, marginTop: 4 } }, rightSub)),
            React.createElement("div", { style: { width: 1, background: `${C.text}18`, margin: '2px 12px' } }),
            React.createElement("div", { style: { flex: 1, textAlign: 'center' } },
                React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 22, fontWeight: 500, color: C.accent } }, leftValue),
                React.createElement("div", { style: { fontSize: 11.5, color: `${C.text}66`, marginTop: 4 } }, leftSub))),
        sub && React.createElement("div", { style: { fontSize: 13, color: `${C.text}77`, marginTop: 6 } }, sub)));
    const sectionLabel = (txt) => React.createElement("div", { className: "sec-h" }, String(txt).replace(EMOJI_LEAD, ''));
    if (loading) {
        const sk = (h, w, x = {}) => React.createElement("div", { className: "sk", style: Object.assign({ height: h, width: w || '100%' }, x) });
        return (React.createElement("div", { style: { minHeight: '100vh', background: DEFAULT_THEME.bg, padding: '76px 20px 40px' } },
            React.createElement("div", { style: { maxWidth: 1180, margin: '0 auto' } },
                React.createElement("div", { style: { display: 'flex', gap: 14, alignItems: 'center', marginBottom: 36 } }, sk(38, 38, { borderRadius: 11 }),
                    React.createElement("div", { style: { flex: 1, display: 'grid', gap: 10 } }, sk(12, 120), sk(24, 220))),
                React.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 28 } },
                    [0, 1, 2, 3].map(i => React.createElement("div", { key: i, className: "sk-card" }, sk(11, '50%'), sk(24, '70%', { marginTop: 12 }), sk(10, '40%', { marginTop: 10 })))),
                React.createElement("div", { className: "sk-card" }, sk(12, '30%'), sk(200, '100%', { marginTop: 18 })))));
    }
    if (showNamePrompt) {
        return (React.createElement("div", { style: {
                minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20,
                fontFamily: "var(--ui-font)", color: DEFAULT_THEME.text,
                background: `radial-gradient(ellipse 900px 500px at 15% -5%, ${DEFAULT_THEME.accent}22, transparent 60%), ${DEFAULT_THEME.bg}`,
            } },
            React.createElement("div", { className: "modal-panel", style: { background: DEFAULT_THEME.bgCard, border: `1px solid ${DEFAULT_THEME.text}18`, borderRadius: 18, padding: 34, width: '100%', maxWidth: 420, textAlign: 'center' } },
                React.createElement("div", { style: { display: 'flex', justifyContent: 'center', marginBottom: 18 } },
                    React.createElement(Logo, { accent: DEFAULT_THEME.accent, size: 46 })),
                React.createElement("div", { style: { fontSize: 18, fontWeight: 700, marginBottom: 8 } }, "Welcome to your trading journal"),
                React.createElement("div", { style: { fontSize: 14, color: `${DEFAULT_THEME.text}88`, marginBottom: 24, lineHeight: 1.8 } }, "To make the dashboard yours, enter your name first. You'll only be asked once."),
                React.createElement("input", { autoFocus: true, placeholder: "e.g. Alex Morgan", value: nameInput, onChange: e => setNameInput(e.target.value), onKeyDown: e => e.key === 'Enter' && saveName(), style: { width: '100%', background: DEFAULT_THEME.bg, border: `1px solid ${DEFAULT_THEME.text}22`, borderRadius: 10, padding: '13px 16px', color: DEFAULT_THEME.text, fontSize: 15, textAlign: 'center', marginBottom: 18 } }),
                React.createElement("button", { onClick: saveName, disabled: !nameInput.trim(), style: { width: '100%', background: DEFAULT_THEME.accent, color: DEFAULT_THEME.bg, border: 'none', borderRadius: 10, padding: '13px', fontWeight: 700, fontSize: 14, cursor: nameInput.trim() ? 'pointer' : 'not-allowed', opacity: nameInput.trim() ? 1 : 0.5 } }, "Get started"))));
    }
    const pageSub = (i) => setSubs(p => ({ ...p, [page]: i }));
    const sh = (title, text) => React.createElement(SlideHead, { title, text });
    const detailTrade = detailId ? trades.find(x => x.id === detailId) : null;
    const lead = (b) => b ? `${b.name} leads with ${b.netPnl >= 0 ? '+' : ''}${money(b.netPnl)}` : 'Not enough data yet';
    const planKn = activeTrades.filter(t => t.followedPlan === 'yes' || t.followedPlan === 'no');
    const planPct = planKn.length ? planKn.filter(t => t.followedPlan === 'yes').length / planKn.length * 100 : null;
    const bestRR = byRR.length ? byRR.slice().sort((a, b) => b.netPnl - a.netPnl)[0] : null;
    const bestCell = matrix.bestKey ? matrix.bestKey.split('|') : null;
    const hs = {
        sum: stats.total ? `${stats.netPnl >= 0 ? 'Up' : 'Down'} ${money(Math.abs(stats.netPnl))} across ${stats.total} trades` : 'Log your first trade to see your summary',
        r: stats.total ? `Average ${fmt(rAdvanced.expectancy, 2)}R per trade · max drawdown ${fmt(rAdvanced.maxDrawdownR, 2)}R` : 'Not enough data yet',
        eq: stats.total ? `Peak ${money(equityPeak)} · now ${money(equityCurrent)}` : 'Not enough data yet',
        beh: planPct !== null ? `${fmt(planPct, 0)}% of trades followed your plan` : 'Tag your emotion and plan adherence to unlock this view',
        sess: lead(bestSession), sym: lead(bestSymbol), strat: lead(bestStrategy),
        rr: bestRR ? `Best ratio: ${bestRR.name}` : 'Not enough data yet',
        week: currentWeekStats.total ? `This week: ${currentWeekStats.netPnl >= 0 ? '+' : ''}${money(currentWeekStats.netPnl)}` : 'No trades logged this week yet.',
        wd: bestDay ? `Best day: ${bestDay.name}` : 'Not enough data yet',
        da: worstDay ? `Weakest day: ${worstDay.name}` : 'Not enough data yet',
        mx: bestCell ? `Most productive: ${bestCell[0]} · ${bestCell[1]}` : 'Not enough data yet',
        hi: `${activeTrades.length} trades logged`,
    };
    const subI = subx ? subInfo(subx) : null;
    const subVal = !subI ? '…' : subI.kind === 'none' ? 'Subscription expired' : subI.daysText;
    const moreGroups = [
        { title: 'Account', rows: [
            { icon: UserIcon, label: 'My profile', onClick: () => setModal('profile') },
            { icon: Layers, label: 'Accounts & plan rules', onClick: () => setModal('accounts') },
            { icon: CardIcon, label: 'Subscription & payment', value: subVal, onClick: () => setModal('sub') },
            { icon: LockIcon, label: 'Change password', onClick: () => setModal('pass') }] },
        { title: 'Data', rows: [
            { icon: Download, label: 'Exports & performance card', onClick: () => setModal('exports') },
            { icon: Download, label: 'Download backup', onClick: () => { setModal(null); exportData(); } },
            { icon: Upload, label: 'Restore from backup', onClick: () => { if (fileInputRef.current) fileInputRef.current.click(); setModal(null); } },
            { icon: FileText, label: 'Print or save report', onClick: () => { setModal(null); setTimeout(() => window.print(), 450); } },
            { icon: RotateCcw, label: 'Clear trades for this account', danger: true, onClick: () => { setModal(null); clearTrades(); } }] },
        { title: 'App', rows: [
            { icon: Palette, label: 'Appearance, style & colors', onClick: () => setModal('appearance') },
            hasLang() && { icon: Globe, label: 'Language', chip: true, onClick: () => window.TradyarI18n.toggle() },
            { icon: AlertTriangle, label: 'Enable alerts for consecutive losses and large drawdowns', toggle: showAlerts, onClick: () => { const v = !showAlerts; setShowAlerts(v); storage.set('journal-alerts', JSON.stringify(v)); } },
            { icon: Target, label: 'Position size calculator', onClick: () => setModal('calc') }] },
        { title: 'Help', rows: [
            { icon: BookIcon, label: 'User guide', onClick: () => setModal('help') },
            { icon: FileText, label: 'Blog & tutorials', href: 'blog.html' },
            { icon: FileText, label: 'Terms & Privacy', onClick: () => setModal('legal') }] },
        { title: '', rows: [{ icon: LogOutIcon, label: 'Log out', danger: true, onClick: () => { setModal(null); onLogout(); } }] },
    ].map(g => ({ ...g, rows: g.rows.filter(Boolean) }));
    return (React.createElement("div", { className: "app-shell ui-app ui-" + (C.ui || 'glass') + (lumOf(C.bg) > 0.6 ? ' is-light' : ''), style: {
            minHeight: '100vh', color: C.text,
            '--card-color': C.bgCard, '--accent-color': C.accent, '--fx-bg': C.bg, '--fx-text': C.text, '--fx-pos': C.positive, '--fx-neg': C.negative, '--nav-color': C.navColor, fontFamily: "var(--ui-font)", transition: 'background .3s, color .3s',
            background: `
        radial-gradient(ellipse 900px 500px at 15% -5%, ${C.accent}22, transparent 60%),
        radial-gradient(ellipse 700px 500px at 100% 20%, ${C.positive}14, transparent 55%),
        radial-gradient(ellipse 800px 600px at 50% 110%, ${C.accent}12, transparent 60%),
        ${C.bg}`,
            backgroundSize: '100% 100%, 100% 100%, 100% 100%, 100% 100%',
        } },
        React.createElement("header", { className: "appbar no-print" },
            React.createElement("button", { type: "button", className: "ab-user", onClick: () => setModal('profile'), "aria-label": "Profile" },
                React.createElement(ProfileAvatar, { size: 38, accent: C.accent, name: userName }),
                React.createElement("span", { className: "ab-txt" },
                    React.createElement("b", null, userName || 'Trader'),
                    React.createElement(SyncBadge, { C: C, onLocked: () => setModal('sub') }))),
            React.createElement("div", { className: "ab-right" },
                React.createElement("button", { type: "button", className: "ab-acc", onClick: () => setModal('accounts'), "aria-label": "Accounts" },
                    React.createElement("span", null, activeAccount.name),
                    React.createElement(ChevronD, { size: 14 })),
                React.createElement("button", { type: "button", className: "ab-icon", onClick: () => setModal('more'), "aria-label": "More" },
                    React.createElement(MoreVertical, { size: 18, color: C.text })))),
        React.createElement("input", { ref: fileInputRef, type: "file", accept: "*/*", onChange: importData, style: { position: 'absolute', width: 1, height: 1, opacity: 0, pointerEvents: 'none', overflow: 'hidden' } }),
        modal === 'more' && React.createElement(Modal, { title: "More", sheet: true, onClose: () => setModal(null) }, React.createElement(MoreList, { C: C, groups: moreGroups, stats: stats })),
        detailTrade && React.createElement(TradeDetail, { key: detailTrade.id, C: C, trade: detailTrade, balance: activeBalance, onClose: () => setDetailId(null), onEdit: () => { const tr = detailTrade; setDetailId(null); editTrade(tr); }, onDelete: () => { const id = detailTrade.id; setDetailId(null); deleteTrade(id); } }),
        modal === 'profile' && React.createElement(ProfileModal, { C: C, user: user, userName: userName, setUserName: setUserName, stats: stats, trades: activeTrades, balance: activeBalance, onClose: () => setModal(null), onAppearance: () => setModal('appearance'), onPass: () => setModal('pass'), sub: subx, onSub: () => setModal('sub'), onBackup: exportData, onLogout: onLogout }),
        modal === 'appearance' && React.createElement(Modal, { title: "Appearance, style & colors", onClose: () => setModal(null) }, React.createElement(PersonalizationPanel, { theme: C, updateTheme: updateTheme, resetTheme: resetTheme })),
        modal === 'calc' && React.createElement(Modal, { title: "Position size calculator", onClose: () => setModal(null) },
            React.createElement(RiskCalc, { balance: balance })),
        modal === 'pass' && React.createElement(Modal, { title: "Change password", onClose: () => setModal(null) },
            React.createElement(ChangePass, { user: user, onDone: () => { setModal(null); showToast('Password changed', 'good'); } })),
        locked && modal !== 'sub' && React.createElement("button", { type: 'button', className: 'no-print', onClick: () => setModal('sub'), style: { position: 'fixed', left: 12, right: 12, bottom: 'calc(84px + env(safe-area-inset-bottom, 0px))', zIndex: 60, border: 0, borderRadius: 14, padding: '11px 14px', fontSize: 13, fontWeight: 700, cursor: 'pointer', background: C.accent, color: '#fff', boxShadow: '0 8px 24px rgba(0,0,0,.28)' } }, 'Your subscription has expired; renew to log new trades →'),
        modal === 'exports' && React.createElement(Modal, { title: "Exports & performance card", onClose: () => setModal(null) },
            React.createElement(ExportHub, { C: C, accounts: accounts, trades: trades, activeAccountId: activeAccountId, onToast: showToast })),
        modal === 'accounts' && React.createElement(Modal, { title: "Accounts & plan rules", onClose: () => setModal(null) },
            React.createElement(AccountsHub, { C: C, accounts: accounts, trades: trades, activeAccountId: activeAccountId, onSwitch: switchAccount, onUpdate: updateAccount, onDelete: deleteAccount, onAdd: addAccount, newName: newAccountName, setNewName: setNewAccountName, subx: subx, onOpenSub: () => setModal('sub') })),
        modal === 'sub' && React.createElement(Modal, { title: "Subscription & payment", onClose: () => setModal(null) },
            React.createElement(SubBody, { onLegal: () => setModal('legal'), sub: subx, onPaid: () => { loadSub(); showToast('Subscription activated ✅', 'good'); } })),
        modal === 'legal' && React.createElement(Modal, { title: "Terms & Privacy", onClose: () => setModal(null) },
            React.createElement(LegalBody, null)),
        modal === 'help' && React.createElement(Modal, { title: "User guide", onClose: () => setModal(null) },
            React.createElement(HelpBody, null)),
        toast && (React.createElement("div", { className: "toast-anim" + (toast.leaving ? " leaving" : ""), style: {
                position: 'fixed', top: 20, left: 0, right: 0, margin: '0 auto', width: 'fit-content', zIndex: 1200,
                background: C.bgCard, border: `1px solid ${toast.tone === 'good' ? C.positive : toast.tone === 'bad' ? C.negative : C.text}55`,
                color: C.text, padding: '13px 22px', borderRadius: 12, fontSize: 14, fontWeight: 600,
                boxShadow: '0 12px 30px rgba(0,0,0,0.4)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
                display: 'flex', alignItems: 'center', gap: 8, maxWidth: '90vw',
            } },
            React.createElement("span", null, toast.tone === 'good' ? '✅' : toast.tone === 'bad' ? '⚠️' : 'ℹ️'),
            React.createElement("span", null, toast.msg))),
        React.createElement("div", { style: { maxWidth: 1180, margin: '0 auto', padding: '8px 16px 120px' } },
            activeTrades.length === 0 && React.createElement("div", { className: "glass-effect no-print", style: { borderRadius: 16, padding: '18px 18px 16px', marginBottom: 16, border: `1px solid ${C.accent}44`, display: 'flex', flexDirection: 'column', gap: 10 } },
                React.createElement("div", { style: { fontSize: 16, fontWeight: 800 } }, "Your journal is still empty"),
                React.createElement("div", { style: { fontSize: 13, color: `${C.text}99`, lineHeight: 1.9 } }, "Log your first trade; with just that one, your P/L, R and stats begin. It takes less than a minute."),
                React.createElement("button", { type: "button", onClick: (e) => { if (lockedNew()) return; setShowForm(true); setEditingId(null); setForm(EMPTY_FORM); createRipple(e, 'rgba(255,255,255,0.4)'); }, style: { alignSelf: 'flex-start', background: C.accent, color: C.bg, border: 0, borderRadius: 10, padding: '10px 18px', fontWeight: 700, fontSize: 14, cursor: 'pointer', fontFamily: 'inherit' } }, "Log your first trade")),
            page === 0 && (React.createElement(PageShell, { key: page, page: page, sub: sub, onSub: pageSub, dir: navDir },
                React.createElement(QuickLog, { onClick: () => { if (lockedNew()) return; setShowForm(true); setEditingId(null); setForm(EMPTY_FORM); } }),
                React.createElement("div", { className: "subnav no-print", role: "tablist" }, SUBS[page].map((lb, i) => React.createElement("button", { key: i, role: "tab", "aria-selected": sub === i, className: sub === i ? 'act' : '', onClick: () => { setSubs(p => ({ ...p, [page]: i })); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, subChip(page, i, lb)))),
                (React.createElement("div", { className: "slide" }, sh('Summary', hs.sum),
                    propSt && React.createElement(PropAlert, { C: C, st: propSt, rules: activeRules }),
                    React.createElement(KpiBoard, { C: C, stats: stats, rStats: rStats, equityCurve: equityCurve, trades: activeTrades, netPnlAnimated: netPnlAnimated, balance: activeBalance, onMore: () => { setSubs(p => ({ ...p, 0: 2 })); window.scrollTo({ top: 0, behavior: 'smooth' }); } }),
                    React.createElement(RecentTrades, { C: C, trades: activeTrades, balance: activeBalance, onEdit: (t) => setDetailId(t.id), onAll: () => { handleNavClick(4); setSubs(p => ({ ...p, 4: 1 })); window.scrollTo({ top: 0 }); } }),
                    React.createElement(CostsCard, { C: C, stats: stats, pips: totalPips }))),

                (React.createElement("div", { className: "slide" }, sh('R & risk', hs.r),
                    sectionLabel('📊 R-based analysis (each R = 1% of balance)'),
                    React.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14, marginBottom: 18 } },
                        React.createElement(StatCard, { label: "📊 Total R", value: `${rStats.totalR >= 0 ? '+' : ''}${fmt(rStats.totalR, 2)}R`, tone: rStats.totalR >= 0 ? 'good' : 'bad', sub: riskUnit ? 'Based on each trade\'s logged risk' : 'Enter your balance' }),
                        React.createElement(StatCard, { label: "📈 Average R of wins", value: `+${fmt(rStats.avgWinR, 2)}R`, tone: "good" }),
                        React.createElement(StatCard, { label: "📉 Average R of losses", value: `-${fmt(rStats.avgLossR, 2)}R`, tone: "bad" }),
                        React.createElement(StatCard, { label: "⚖️ Overall risk/reward", value: rStats.rr === Infinity ? '∞' : `1 : ${fmt(rStats.rr, 2)}`, sub: "Average winning R ÷ average losing R" })),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '18px 18px', marginBottom: 20 } },
                        React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 } },
                            React.createElement("div", { style: { fontSize: 14, fontWeight: 700 } }, "Advanced R"),
                            React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 12.5, color: `${C.text}66` } },
                                React.createElement("span", { className: "icon-float" }, "\uD83D\uDCCA"),
                                " Expectancy ",
                                fmt(rAdvanced.expectancy, 2),
                                "R \u00B7 Payoff ",
                                fmt(rAdvanced.payoff, 2),
                                " \u00B7 Max DD ",
                                fmt(rAdvanced.maxDrawdownR, 2),
                                "R")),
                        React.createElement("div", { style: { fontSize: 13, color: `${C.text}66`, marginBottom: 22 } }, "Orange line = cumulative R; bars = R per trade. For judging risk quality, not just dollars."),
                        rAdvanced.rows.length ? React.createElement(ResponsiveContainer, { width: "100%", height: 240 },
                            React.createElement(ComposedChart, { data: rAdvanced.rows, margin: { top: 10, right: 10, left: -10, bottom: 0 } },
                                React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}45`, tick: { fontSize: 10.5 } }),
                                React.createElement(YAxis, { stroke: `${C.text}45`, tick: { fontSize: 10.5 } }),
                                React.createElement(ReferenceLine, { y: 0, stroke: `${C.text}35`, strokeDasharray: "4 4" }),
                                React.createElement(Tooltip, { content: ({ active, payload, label }) => active && (payload === null || payload === void 0 ? void 0 : payload.length) ? React.createElement("div", { style: { background: C.bgAlt, border: '1px solid #ffffff22', borderRadius: 8, padding: '9px 12px', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 12.5 } },
                                        React.createElement("div", null, label),
                                        payload.map((x, i) => React.createElement("div", { key: i, style: { color: x.dataKey === 'r' ? (x.value >= 0 ? C.positive : C.negative) : C.accent } },
                                            x.dataKey === 'r' ? 'Trade R' : 'Cumulative R',
                                            ": ",
                                            fmt(x.value, 2),
                                            "R"))) : null }),
                                React.createElement(Bar, { dataKey: "r", radius: [4, 4, 0, 0] }, rAdvanced.rows.map((x, i) => React.createElement(Cell, { key: i, fill: x.r >= 0 ? C.positive : C.negative }))),
                                React.createElement(Line, { type: "monotone", dataKey: "cumulativeR", stroke: C.accent, strokeWidth: 2.5, dot: false, isAnimationActive: true, animationDuration: 900 }))) : React.createElement("div", { style: { padding: 25, color: `${C.text}55` } }, "Log trades to see the R chart.")))),
                (React.createElement("div", { className: "slide" }, sh('Equity', hs.eq),
                    React.createElement("div", { className: "ss-grid", style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 } },
                        React.createElement("div", null,
                            sectionLabel('📈 Equity curve (by trade number)'),
                            React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '16px 14px 6px' } },
                                React.createElement("div", { style: { display: 'flex', justifyContent: 'flex-end', gap: 26, marginBottom: 6, flexWrap: 'wrap' } },
                                    React.createElement("div", { style: { textAlign: 'left' } },
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em' } }, "Highest"),
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, color: C.positive, marginTop: 2 } },
                                            money(equityPeak))),
                                    React.createElement("div", { style: { textAlign: 'left' } },
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em' } }, "Current"),
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, color: C.accent, marginTop: 2 } },
                                            equityCurrentAnimated >= 0 ? '+' : '',
                                            money(equityCurrentAnimated))),
                                    React.createElement("div", { style: { textAlign: 'left' } },
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em' } }, "Lowest"),
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, color: C.negative, marginTop: 2 } },
                                            money(equityLow)))),
                                React.createElement(ResponsiveContainer, { width: "100%", height: 260 },
                                    React.createElement(AreaChart, { data: equityCurve, margin: { top: 10, right: 14, left: -6, bottom: 0 } },
                                        React.createElement("defs", null,
                                            React.createElement("linearGradient", { id: "equityFill", x1: "0", y1: "0", x2: "0", y2: "1" },
                                                React.createElement("stop", { offset: "0%", stopColor: C.accent, stopOpacity: 0.38 }),
                                                React.createElement("stop", { offset: "100%", stopColor: C.accent, stopOpacity: 0 })),
                                            React.createElement("filter", { id: "equityGlow", x: "-40%", y: "-40%", width: "180%", height: "180%" },
                                                React.createElement("feGaussianBlur", { stdDeviation: "4", result: "blur" }),
                                                React.createElement("feMerge", null,
                                                    React.createElement("feMergeNode", { in: "blur" }),
                                                    React.createElement("feMergeNode", { in: "SourceGraphic" })))),
                                        React.createElement(CartesianGrid, { stroke: `${C.text}0a`, vertical: false }),
                                        React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}45`, tick: { fontSize: 11.5, fontFamily: 'Inter' }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                        React.createElement(YAxis, { stroke: `${C.text}45`, tick: { fontSize: 11.5, fontFamily: 'Inter' }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                        React.createElement(ReferenceLine, { y: 0, stroke: `${C.text}35`, strokeDasharray: "4 4" }),
                                        React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null), cursor: { stroke: `${C.text}30`, strokeWidth: 1, strokeDasharray: '3 3' } }),
                                        React.createElement(Area, { type: "monotone", dataKey: "equity", stroke: C.accent, strokeWidth: 2.6, fill: "url(#equityFill)", style: { filter: 'url(#equityGlow)' }, dot: false, activeDot: { r: 5.5, fill: C.accent, stroke: C.bgCard, strokeWidth: 2.5 }, isAnimationActive: true, animationDuration: 900, animationEasing: "ease-out" }))))),
                        React.createElement("div", null,
                            sectionLabel('📅 Equity curve (by calendar day)'),
                            React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '16px 14px 6px' } },
                                React.createElement("div", { style: { display: 'flex', justifyContent: 'flex-end', gap: 26, marginBottom: 6, flexWrap: 'wrap' } },
                                    React.createElement("div", { style: { textAlign: 'left' } },
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em' } }, "Highest"),
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, color: C.positive, marginTop: 2 } },
                                            money(calendarEquityPeak))),
                                    React.createElement("div", { style: { textAlign: 'left' } },
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em' } }, "Current"),
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, color: C.accent, marginTop: 2 } },
                                            calendarEquityCurrentAnimated >= 0 ? '+' : '',
                                            money(calendarEquityCurrentAnimated))),
                                    React.createElement("div", { style: { textAlign: 'left' } },
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif", letterSpacing: '0.06em' } }, "Lowest"),
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, color: C.negative, marginTop: 2 } },
                                            money(calendarEquityLow)))),
                                calendarEquityCurve.length === 0 ? React.createElement("div", { style: { fontSize: 14, color: `${C.text}66`, padding: '30px 4px' } }, "No trades logged yet.") : (React.createElement(ResponsiveContainer, { width: "100%", height: 260 },
                                    React.createElement(AreaChart, { data: calendarEquityCurve, margin: { top: 10, right: 14, left: -6, bottom: 0 } },
                                        React.createElement("defs", null,
                                            React.createElement("linearGradient", { id: "calEquityFill", x1: "0", y1: "0", x2: "0", y2: "1" },
                                                React.createElement("stop", { offset: "0%", stopColor: C.positive, stopOpacity: 0.35 }),
                                                React.createElement("stop", { offset: "100%", stopColor: C.positive, stopOpacity: 0 }))),
                                        React.createElement(CartesianGrid, { stroke: `${C.text}0a`, vertical: false }),
                                        React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}45`, tick: { fontSize: 10.5, fontFamily: 'Inter' }, axisLine: { stroke: `${C.text}18` }, tickLine: false, interval: "preserveStartEnd" }),
                                        React.createElement(YAxis, { stroke: `${C.text}45`, tick: { fontSize: 11.5, fontFamily: 'Inter' }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                        React.createElement(ReferenceLine, { y: 0, stroke: `${C.text}35`, strokeDasharray: "4 4" }),
                                        React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null), cursor: { stroke: `${C.text}30`, strokeWidth: 1, strokeDasharray: '3 3' } }),
                                        React.createElement(Area, { type: "monotone", dataKey: "equity", stroke: C.positive, strokeWidth: 2.6, fill: "url(#calEquityFill)", dot: false, activeDot: { r: 5.5, fill: C.positive, stroke: C.bgCard, strokeWidth: 2.5 }, isAnimationActive: true, animationDuration: 900, animationEasing: "ease-out" })))),
                                React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}55`, marginTop: 4, textAlign: 'center' } }, "Days without trades appear as a flat line — Saturdays and Sundays are not in the chart at all"))))
                    )), (React.createElement("div", { className: "slide" }, sh('Behavior', hs.beh), React.createElement(DisciplineCard, { C: C, trades: activeTrades, rules: activeRules }),
                    React.createElement("div", { className: "ss-grid", style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 40 } },
                        emotionStats.length > 0 && (React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px' } },
                            sectionLabel('😊 Emotion analysis'),
                            React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "Performance by emotional state — which feeling has been most profitable for you?"),
                            React.createElement(ResponsiveContainer, { width: "100%", height: 190 },
                                React.createElement(BarChart, { data: emotionStats, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                                    React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                    React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 10.5 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                    React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 10.5 }, axisLine: false, tickLine: false }),
                                    React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                                    React.createElement(Bar, { dataKey: "pnl", radius: [5, 5, 0, 0] }, emotionStats.map((e, i) => React.createElement(Cell, { key: i, fill: e.pnl >= 0 ? C.positive : C.negative }))))),
                            React.createElement("div", { style: { marginTop: 16, display: 'flex', flexWrap: 'wrap', gap: 8 } }, emotionStats.map(e => React.createElement("span", { key: e.name, style: { fontSize: 12.5, background: `${C.text}10`, padding: '4px 10px', borderRadius: 6 } },
                                React.createElement("span", { className: "icon-float" }, e.name),
                                " ",
                                e.count,
                                " trades · ",
                                e.pnl >= 0 ? '+' : '',
                                money(e.pnl)))))),
                        hourlyStats.length > 0 && (React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px' } },
                            sectionLabel('🕐 Hourly performance'),
                            React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "P/L by hour of the day"),
                            React.createElement(ResponsiveContainer, { width: "100%", height: 190 },
                                React.createElement(BarChart, { data: hourlyStats, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                                    React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                    React.createElement(XAxis, { dataKey: "hour", stroke: `${C.text}55`, tick: { fontSize: 8 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                    React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 10.5 }, axisLine: false, tickLine: false }),
                                    React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                                    React.createElement(Bar, { dataKey: "pnl", radius: [5, 5, 0, 0] }, hourlyStats.map((e, i) => React.createElement(Cell, { key: i, fill: e.pnl >= 0 ? C.positive : C.negative })))))))),
                    sectionLabel('💡 Smart suggestions based on your trades'),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '36px 32px', marginTop: 32 } }, insights.length === 0 ? React.createElement("div", { style: { fontSize: 14, color: `${C.text}66` } }, "We need at least 5 trades to give accurate suggestions — log a few more.") : (React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: 18 } }, insights.map((ins, i) => (React.createElement("div", { key: i, style: { display: 'flex', alignItems: 'flex-start', gap: 18, padding: '14px 16px', background: `${ins.tone === 'good' ? C.positive : C.negative}0f`, border: `1px solid ${ins.tone === 'good' ? C.positive : C.negative}33`, borderRadius: 10 } },
                        React.createElement("span", { style: { fontSize: 16, lineHeight: '20px' } }, ins.tone === 'good' ? '💡' : '⚠️'),
                        React.createElement("span", { style: { fontSize: 14, lineHeight: 1.8, color: C.text } }, ins.text))))))))))),
            page === 1 && (React.createElement(PageShell, { key: page, page: page, sub: sub, onSub: pageSub, dir: navDir },
                React.createElement("div", { className: "subnav no-print", role: "tablist" }, SUBS[page].map((lb, i) => React.createElement("button", { key: i, role: "tab", "aria-selected": sub === i, className: sub === i ? 'act' : '', onClick: () => { setSubs(p => ({ ...p, [page]: i })); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, subChip(page, i, lb)))),
                (React.createElement("div", { className: "slide" }, sh('Sessions & symbols', hs.sess),
                    React.createElement("div", { className: "ss-grid", style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, padding: '0 2px' } },
                        React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px' } },
                            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 } },
                                React.createElement("div", { className: "icon-badge", style: { width: 30, height: 30, borderRadius: 9, background: `linear-gradient(150deg, ${C.accent}30, ${C.accent}08)`, border: `1px solid ${C.accent}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 1px 1px rgba(255,255,255,0.15)` } },
                                    React.createElement("span", { className: "icon-float" },
                                        React.createElement(Target, { size: 15, color: C.accent }))),
                                sectionLabel('🎯 Performance by session')),
                            bestSession && React.createElement("div", { style: { fontSize: 13.5, color: C.positive, marginBottom: 28 } },
                                "✦ Best session: ",
                                React.createElement("strong", null, bestSession.name),
                                " (",
                                bestSession.netPnl >= 0 ? '+' : '',
                                money(bestSession.netPnl), ")"),
                            React.createElement(ResponsiveContainer, { width: "100%", height: 190 },
                                React.createElement(BarChart, { data: bySession, margin: { top: 5, right: 5, left: -20, bottom: 0 } },
                                    React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                    React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                    React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: false, tickLine: false }),
                                    React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                                    React.createElement(Bar, { dataKey: "netPnl", radius: [5, 5, 0, 0] }, bySession.map((e, i) => React.createElement(Cell, { key: i, fill: e.netPnl >= 0 ? C.positive : C.negative }))))),
                            React.createElement("div", { style: { marginTop: 22 } }, bySession.map(s => (React.createElement("div", { key: s.name, style: { padding: '12px 2px', borderBottom: `1px solid ${C.text}12` } },
                                React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 14 } },
                                    React.createElement("span", { style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, s.name),
                                    React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: s.netPnl >= 0 ? C.positive : C.negative, flexShrink: 0 } },
                                        s.netPnl >= 0 ? '+' : '',
                                        money(s.netPnl))),
                                React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" } },
                                    s.total,
                                    " trades · win rate ",
                                    fmt(s.winRate, 0),
                                    "%")))))),
                        React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '26px 24px', marginBottom: 20 } },
                            sectionLabel('⏱ Performance by timeframe'),
                            byTimeframe.length === 0
                                ? React.createElement("div", { style: { fontSize: 13, color: `${C.text}77`, lineHeight: 1.9, marginTop: 10 } }, 'You don\'t have any trades with a timeframe yet. Pick an entry timeframe when logging a trade to see each timeframe\'s win rate and profit here.')
                                : React.createElement(React.Fragment, null,
                                    React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                                        React.createElement(BarChart, { data: byTimeframe, margin: { top: 5, right: 5, left: -20, bottom: 0 } },
                                            React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                            React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                            React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: false, tickLine: false }),
                                            React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                                            React.createElement(Bar, { dataKey: "netPnl", radius: [5, 5, 0, 0] }, byTimeframe.map((e, i) => React.createElement(Cell, { key: i, fill: e.netPnl >= 0 ? C.positive : C.negative }))))),
                                    React.createElement("div", { style: { marginTop: 14 } }, byTimeframe.map(tf => React.createElement("div", { key: tf.name, style: { padding: '10px 2px', borderBottom: `1px solid ${C.text}12`, display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' } },
                                        React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 700 } }, tf.name),
                                        React.createElement("span", { style: { fontSize: 12.5, color: `${C.text}77` } }, `${tf.total} trades · win rate ${fmt(tf.winRate, 0)}%`),
                                        React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: tf.netPnl >= 0 ? C.positive : C.negative } }, `${tf.netPnl >= 0 ? '+' : ''}${money(tf.netPnl)}`))))))
                        ), React.createElement("div", { className: "ss-grid", style: { display: 'grid', gridTemplateColumns: '1fr', gap: 32 } },
                        React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px' } },
                            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 } },
                                React.createElement("div", { className: "icon-badge", style: { width: 30, height: 30, borderRadius: 9, background: `linear-gradient(150deg, ${C.accent}30, ${C.accent}08)`, border: `1px solid ${C.accent}35`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `inset 0 1px 1px rgba(255,255,255,0.15)` } },
                                    React.createElement("span", { className: "icon-spin" },
                                        React.createElement(Award, { size: 15, color: C.accent }))),
                                sectionLabel('🏆 Performance by symbol')),
                            bestSymbol && React.createElement("div", { style: { fontSize: 13.5, color: C.positive, marginBottom: 28 } },
                                "✦ Best symbol: ",
                                React.createElement("strong", null, bestSymbol.name),
                                " (",
                                bestSymbol.netPnl >= 0 ? '+' : '',
                                money(bestSymbol.netPnl), ")"),
                            React.createElement(ResponsiveContainer, { width: "100%", height: 190 },
                                React.createElement(BarChart, { data: bySymbol, margin: { top: 5, right: 5, left: -20, bottom: 0 } },
                                    React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                    React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                    React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: false, tickLine: false }),
                                    React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                                    React.createElement(Bar, { dataKey: "netPnl", radius: [5, 5, 0, 0] }, bySymbol.map((e, i) => React.createElement(Cell, { key: i, fill: e.netPnl >= 0 ? C.positive : C.negative }))))),
                            React.createElement("div", { style: { marginTop: 22 } }, bySymbol.map(s => (React.createElement("div", { key: s.name, style: { padding: '12px 2px', borderBottom: `1px solid ${C.text}12` } },
                                React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 14 } },
                                    React.createElement("span", { style: { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, s.name),
                                    React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: s.netPnl >= 0 ? C.positive : C.negative, flexShrink: 0 } },
                                        s.netPnl >= 0 ? '+' : '',
                                        money(s.netPnl))),
                                React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" } },
                                    s.total,
                                    " trades · win rate ",
                                    fmt(s.winRate, 0),
                                    "%"))))))))),
                (React.createElement("div", { className: "slide" }, sh('Strategies & R:R', hs.strat), byStrategy.length > 0 && (React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginTop: 32 } },
                    sectionLabel('📊 Strategy analysis'),
                    bestStrategy && React.createElement("div", { style: { fontSize: 13.5, color: C.positive, marginBottom: 14, marginTop: -4 } },
                        "✦ Best strategy: ",
                        React.createElement("strong", null, bestStrategy.name),
                        " (",
                        bestStrategy.netPnl >= 0 ? '+' : '',
                        money(bestStrategy.netPnl), ")"),
                    React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                        React.createElement(BarChart, { data: byStrategy, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                            React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                            React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 11.5 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                            React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: false, tickLine: false }),
                            React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                            React.createElement(Bar, { dataKey: "netPnl", radius: [5, 5, 0, 0] }, byStrategy.map((e, i) => React.createElement(Cell, { key: i, fill: e.netPnl >= 0 ? C.positive : C.negative }))))),
                    React.createElement("div", { style: { marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 } }, byStrategy.map(s => (React.createElement("div", { key: s.name, className: "glass-soft", style: { borderRadius: 10, padding: '14px 16px' } },
                        React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 } },
                            React.createElement("span", { style: { fontWeight: 700, fontSize: 13.5 } }, s.name),
                            React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 700, color: s.netPnl >= 0 ? C.positive : C.negative } },
                                s.netPnl >= 0 ? '+' : '',
                                money(s.netPnl))),
                        React.createElement("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 12.5, color: `${C.text}88`, fontFamily: "'Inter', system-ui, sans-serif" } },
                            React.createElement("span", null,
                                s.total,
                                " trades"),
                            React.createElement("span", null,
                                "Win rate ",
                                fmt(s.winRate, 0),
                                "%"),
                            React.createElement("span", null,
                                "Profit factor ",
                                s.profitFactor === Infinity ? '∞' : fmt(s.profitFactor, 2)),
                            React.createElement("span", null,
                                "R:R ",
                                s.avgLoss > 0 ? `1:${fmt(s.avgWin / s.avgLoss, 2)}` : (s.avgWin > 0 ? '∞' : '—'))))))))), byRR.length > 0 && (React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginTop: 32 } },
                    sectionLabel('⚖️ Which risk/reward ratio reaches your profit target most often?'),
                    React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "Your trades are grouped by risk/reward ratio — showing which ratios have worked best for you"),
                    React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                        React.createElement(BarChart, { data: byRR, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                            React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                            React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 11.5 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                            React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11 }, axisLine: false, tickLine: false, unit: "%", domain: [0, 100] }),
                            React.createElement(Tooltip, { content: ({ active, payload, label }) => {
                                    if (!active || !payload || !payload.length)
                                        return null;
                                    const d = payload[0].payload;
                                    return React.createElement("div", { style: { background: C.bgAlt, border: '1px solid #ffffff22', borderRadius: 8, padding: '10px 14px', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 13 } },
                                        React.createElement("div", { style: { color: '#c7ccd6', marginBottom: 4 } },
                                            label,
                                            " \u00B7 ",
                                            d.total,
                                            " trades"),
                                        React.createElement("div", { style: { color: C.accent } },
                                            "Win rate: ",
                                            fmt(d.winRate, 0),
                                            "%"),
                                        React.createElement("div", { style: { color: d.netPnl >= 0 ? C.positive : C.negative } },
                                            "P/L: ",
                                            d.netPnl >= 0 ? '+' : '',
                                            money(d.netPnl)));
                                } }),
                            React.createElement(Bar, { dataKey: "winRate", radius: [5, 5, 0, 0] }, byRR.map((e, i) => React.createElement(Cell, { key: i, fill: C.accent, fillOpacity: 0.4 + 0.6 * (e.winRate / 100) }))))),
                    React.createElement("div", { style: { marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 } }, byRR.map(b => (React.createElement("div", { key: b.name, className: "glass-soft", style: { borderRadius: 10, padding: '14px 16px' } },
                        React.createElement("div", { style: { fontWeight: 700, fontSize: 14, marginBottom: 8, fontFamily: "'Inter', system-ui, sans-serif" } }, b.name),
                        React.createElement("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: 12.5, color: `${C.text}88`, fontFamily: "'Inter', system-ui, sans-serif" } },
                            React.createElement("span", null,
                                b.total,
                                " trades"),
                            React.createElement("span", { style: { color: C.accent } },
                                "Win rate ",
                                fmt(b.winRate, 0),
                                "%"),
                            React.createElement("span", { style: { color: b.netPnl >= 0 ? C.positive : C.negative } },
                                b.netPnl >= 0 ? '+' : '',
                                money(b.netPnl))))))))))))),
            page === 3 && (React.createElement(PageShell, { key: page, page: page, sub: sub, onSub: pageSub, dir: navDir },
                React.createElement("div", { className: "subnav no-print", role: "tablist" }, SUBS[page].map((lb, i) => React.createElement("button", { key: i, role: "tab", "aria-selected": sub === i, className: sub === i ? 'act' : '', onClick: () => { setSubs(p => ({ ...p, [page]: i })); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, subChip(page, i, lb)))),
                (React.createElement("div", { className: "slide" }, sh('Weeks', hs.week),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginBottom: 44 } },
                        React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 14, marginBottom: 4 } },
                            sectionLabel('📅 Current week analysis'),
                            React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 12.5, color: `${C.text}66` } }, currentWeekInfo ? `${fmtDateShort(currentWeekInfo.start)} – ${fmtDateShort(currentWeekInfo.end)}` : '')),
                        React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "Only this week's trades — it resets automatically when next week starts"),
                        React.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 14 } },
                            React.createElement(StatCard, { label: "💰 This week's P/L", value: `${currentWeekStats.netPnl >= 0 ? '+' : ''}${money(currentWeekStats.netPnl)}`, sub: balance > 0 ? `${currentWeekPercent >= 0 ? '+' : ''}${fmt(currentWeekPercent, 2)}% of balance` : undefined, tone: currentWeekStats.netPnl >= 0 ? 'good' : 'bad' }),
                            React.createElement(StatCard, { label: "📋 Number of trades", value: currentWeekStats.total }),
                            React.createElement(DualRateCard, { label: "Win rate", rightValue: `${fmt(currentWeekStats.winRate, 0)}%`, rightSub: "of all trades", leftValue: `${fmt(currentWeekStats.winRateExclBE, 0)}%`, leftSub: "excluding BE", sub: `${currentWeekStats.wins} wins / ${currentWeekStats.losses} losses / ${currentWeekStats.bes} break-even` }),
                            React.createElement(StatCard, { label: "🎯 Expectancy", value: `${currentWeekStats.expectancy >= 0 ? '+' : ''}${money(currentWeekStats.expectancy, 1)}`, sub: "per trade" })),
                        currentWeekStats.total === 0 && React.createElement("div", { style: { marginTop: 18, fontSize: 12.5, color: `${C.text}55` } }, "No trades logged this week yet.")),
                    weeklyStats.length > 0 && (React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginBottom: 44 } },
                        sectionLabel('📈 Weekly P/L trend (from the first week to today)'),
                        React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "Each column is one calendar week — Monday to Sunday — with that week's total in dollars and percent"),
                        React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                            React.createElement(BarChart, { data: weeklyStats, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                                React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 12 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11.5 }, axisLine: false, tickLine: false }),
                                React.createElement(Tooltip, { content: ({ active, payload, label }) => {
                                        if (!active || !payload || !payload.length)
                                            return null;
                                        const d = payload[0].payload;
                                        return React.createElement("div", { style: { background: C.bgAlt, border: '1px solid #ffffff22', borderRadius: 8, padding: '10px 14px', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 13 } },
                                            React.createElement("div", { style: { color: '#c7ccd6', marginBottom: 4 } },
                                                label,
                                                " \u00B7 ",
                                                d.range),
                                            React.createElement("div", { style: { color: d.netPnl >= 0 ? C.positive : C.negative } },
                                                d.netPnl >= 0 ? '+' : '',
                                                money(d.netPnl), " \u00B7 ",
                                                d.pips >= 0 ? '+' : '',
                                                fmt(d.pips, 1),
                                                " pip \u00B7 ",
                                                d.r >= 0 ? '+' : '',
                                                fmt(d.r, 2),
                                                "R (",
                                                d.percent >= 0 ? '+' : '',
                                                fmt(d.percent, 2),
                                                "%)"),
                                            React.createElement("div", { style: { color: '#9aa1af' } },
                                                d.count,
                                                " trades · win rate ",
                                                fmt(d.winRate, 0),
                                                "%"));
                                    } }),
                                React.createElement(ReferenceLine, { y: 0, stroke: `${C.text}40` }),
                                React.createElement(Bar, { dataKey: "netPnl", radius: [5, 5, 0, 0] }, weeklyStats.map((e, i) => React.createElement(Cell, { key: i, fill: e.netPnl >= 0 ? C.positive : C.negative }))))),
                        React.createElement("div", { style: { marginTop: 22 } }, weeklyStats.map(w => (React.createElement("div", { key: w.name, style: { padding: '12px 2px', borderBottom: `1px solid ${C.text}12` } },
                            React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 14 } },
                                React.createElement("span", null,
                                    w.name,
                                    " ",
                                    React.createElement("span", { style: { color: `${C.text}55`, fontSize: 12.5 } },
                                        "(",
                                        w.range,
                                        ")")),
                                React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: w.netPnl >= 0 ? C.positive : C.negative } },
                                    w.pips >= 0 ? '+' : '',
                                    fmt(w.pips, 1),
                                    " pip \u00B7 ",
                                    w.r >= 0 ? '+' : '',
                                    fmt(w.r, 2),
                                    "R \u00B7 ",
                                    w.netPnl >= 0 ? '+' : '',
                                    money(w.netPnl), " \u00B7 ",
                                    w.percent >= 0 ? '+' : '',
                                    fmt(w.percent, 2),
                                    "%")),
                            React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" } },
                                w.count,
                                " trades · win rate ",
                                fmt(w.winRate, 0),
                                "%"))))))))),
                (React.createElement("div", { className: "slide" }, sh('Weekdays & daily average', hs.wd),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginBottom: 44 } },
                        sectionLabel('📊 Performance by weekday (total)'),
                        React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "Total P/L for each weekday, summing all trades on that day"),
                        React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                            React.createElement(BarChart, { data: byDayOrdered, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                                React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 12 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11.5 }, axisLine: false, tickLine: false }),
                                React.createElement(Tooltip, { content: React.createElement(CustomTooltip, null) }),
                                React.createElement(Bar, { dataKey: "netPnl", radius: [5, 5, 0, 0] }, byDayOrdered.map((e, i) => React.createElement(Cell, { key: i, fill: e.netPnl >= 0 ? C.positive : C.negative }))))),
                        React.createElement("div", { style: { marginTop: 22 } }, byDayOrdered.map(d => (React.createElement("div", { key: d.name, style: { padding: '12px 2px', borderBottom: `1px solid ${C.text}12` } },
                            React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 14 } },
                                React.createElement("span", null, d.name),
                                React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: d.netPnl >= 0 ? C.positive : C.negative } },
                                    d.netPnl >= 0 ? '+' : '',
                                    money(d.netPnl))),
                            React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" } },
                                d.total,
                                " trades",
                                d.total ? ` · win rate ${fmt(d.winRate, 0)}%` : '')))))),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginBottom: 44 } },
                        sectionLabel('📊 Total P/L per weekday (by number of sessions)'),
                        React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "For example: across the 4 Mondays you traded, how much did you make or lose in total"),
                        React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                            React.createElement(BarChart, { data: dayAvgStats, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                                React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 12 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11.5 }, axisLine: false, tickLine: false }),
                                React.createElement(Tooltip, { content: ({ active, payload, label }) => {
                                        if (!active || !payload || !payload.length)
                                            return null;
                                        const d = payload[0].payload;
                                        return React.createElement("div", { style: { background: C.bgAlt, border: '1px solid #ffffff22', borderRadius: 8, padding: '10px 14px', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 13 } },
                                            React.createElement("div", { style: { color: '#c7ccd6', marginBottom: 4 } },
                                                label,
                                                " \u00B7 ",
                                                d.occurrences,
                                                " sessions"),
                                            React.createElement("div", { style: { color: d.totalPnl >= 0 ? C.positive : C.negative } },
                                                "Total: ",
                                                d.totalPnl >= 0 ? '+' : '',
                                                money(d.totalPnl)));
                                    } }),
                                React.createElement(ReferenceLine, { y: 0, stroke: `${C.text}40` }),
                                React.createElement(Bar, { dataKey: "totalPnl", radius: [5, 5, 0, 0] }, dayAvgStats.map((e, i) => React.createElement(Cell, { key: i, fill: e.totalPnl >= 0 ? C.positive : C.negative }))))),
                        React.createElement("div", { style: { marginTop: 22 } }, dayAvgStats.map(d => (React.createElement("div", { key: d.name, style: { padding: '12px 2px', borderBottom: `1px solid ${C.text}12` } },
                            React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 14 } },
                                React.createElement("span", null, d.name),
                                React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: d.totalPnl >= 0 ? C.positive : C.negative } },
                                    d.totalPnl >= 0 ? '+' : '',
                                    money(d.totalPnl))),
                            React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" } }, d.occurrences ? `${d.occurrences}× ${d.name}` : 'No trades')))))), React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px' } },
                        sectionLabel('📊 Average daily performance by weekday'),
                        React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "For example: if across 3 different Mondays you lost 3% of your balance in total, the average per Monday is a 1% loss"),
                        React.createElement(ResponsiveContainer, { width: "100%", height: 220 },
                            React.createElement(BarChart, { data: dayAvgStats, margin: { top: 5, right: 5, left: -10, bottom: 0 } },
                                React.createElement(CartesianGrid, { stroke: `${C.text}0c`, vertical: false }),
                                React.createElement(XAxis, { dataKey: "name", stroke: `${C.text}55`, tick: { fontSize: 12 }, axisLine: { stroke: `${C.text}18` }, tickLine: false }),
                                React.createElement(YAxis, { stroke: `${C.text}55`, tick: { fontSize: 11.5 }, axisLine: false, tickLine: false, unit: "%" }),
                                React.createElement(Tooltip, { content: ({ active, payload, label }) => {
                                        if (!active || !payload || !payload.length)
                                            return null;
                                        const d = payload[0].payload;
                                        return React.createElement("div", { style: { background: C.bgAlt, border: '1px solid #ffffff22', borderRadius: 8, padding: '10px 14px', fontFamily: "'Inter', system-ui, sans-serif", fontSize: 13 } },
                                            React.createElement("div", { style: { color: '#c7ccd6', marginBottom: 4 } },
                                                label,
                                                " \u00B7 ",
                                                d.occurrences,
                                                " occurrences"),
                                            React.createElement("div", { style: { color: d.avgPercent >= 0 ? C.positive : C.negative } },
                                                "Average: ",
                                                d.avgPercent >= 0 ? '+' : '',
                                                fmt(d.avgPercent, 2),
                                                "%"),
                                            React.createElement("div", { style: { color: '#9aa1af' } },
                                                "Total: ",
                                                d.totalPercent >= 0 ? '+' : '',
                                                fmt(d.totalPercent, 2),
                                                "%"));
                                    } }),
                                React.createElement(ReferenceLine, { y: 0, stroke: `${C.text}40` }),
                                React.createElement(Bar, { dataKey: "avgPercent", radius: [5, 5, 0, 0] }, dayAvgStats.map((e, i) => React.createElement(Cell, { key: i, fill: e.avgPercent >= 0 ? C.positive : C.negative }))))),
                        React.createElement("div", { style: { marginTop: 22 } }, dayAvgStats.map(d => (React.createElement("div", { key: d.name, style: { padding: '12px 2px', borderBottom: `1px solid ${C.text}12` } },
                            React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', gap: 14 } },
                                React.createElement("span", null, d.name),
                                React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", color: d.avgPercent >= 0 ? C.positive : C.negative } },
                                    d.avgPercent >= 0 ? '+' : '',
                                    fmt(d.avgPercent, 2),
                                    "% / day")),
                            React.createElement("div", { style: { fontSize: 12.5, color: `${C.text}66`, marginTop: 4, fontFamily: "'Inter', system-ui, sans-serif" } },
                                d.occurrences,
                                " ",
                                d.name,
                                " · total ",
                                d.totalPercent >= 0 ? '+' : '',
                                fmt(d.totalPercent, 2),
                                "%")))))))))),
            page === 4 && (React.createElement(PageShell, { key: page, page: page, sub: sub, onSub: pageSub, dir: navDir },
                React.createElement("div", { className: "subnav no-print", role: "tablist" }, SUBS[page].map((lb, i) => React.createElement("button", { key: i, role: "tab", "aria-selected": sub === i, className: sub === i ? 'act' : '', onClick: () => { setSubs(p => ({ ...p, [page]: i })); window.scrollTo({ top: 0, behavior: 'smooth' }); } }, subChip(page, i, lb)))),
                (React.createElement("div", { className: "slide" }, sh('Matrix', hs.mx),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px', marginBottom: 20, overflowX: 'auto' } },
                        sectionLabel('📊 Symbol × session matrix'),
                        React.createElement("div", { style: { fontSize: 14, color: `${C.text}88`, marginBottom: 14, marginTop: -4 } }, "Net P/L of each symbol in each session — the brightest cell is your best combination"),
                        React.createElement("table", { style: { borderCollapse: 'collapse', width: '100%', minWidth: 580 } },
                            React.createElement("thead", null,
                                React.createElement("tr", null,
                                    React.createElement("th", { style: { textAlign: 'start', padding: '10px 12px', fontSize: 12.5, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif" } }, "Symbol"),
                                    SESSIONS.map(s => React.createElement("th", { key: s, style: { textAlign: 'center', padding: '10px 12px', fontSize: 12.5, color: `${C.text}55`, fontFamily: "'Inter', system-ui, sans-serif" } }, s)))),
                            React.createElement("tbody", null, matrix.symbols.map(sym => (React.createElement("tr", { key: sym },
                                React.createElement("td", { style: { padding: '12px', fontSize: 13.5, fontWeight: 600, borderTop: `1px solid ${C.text}12` } }, sym),
                                SESSIONS.map(sess => {
                                    const key = `${sym}|${sess}`;
                                    const cell = matrix.cells[key];
                                    const isBest = key === matrix.bestKey;
                                    const opacity = cell ? 0.16 + 0.55 * (Math.abs(cell.pnl) / matrix.maxAbs) : 0;
                                    const posRgb = hexToRgb(C.positive), negRgb = hexToRgb(C.negative);
                                    const bg = cell ? (cell.pnl >= 0 ? `rgba(${posRgb},${opacity})` : `rgba(${negRgb},${opacity})`) : 'transparent';
                                    return (React.createElement("td", { key: sess, style: { padding: '12px', textAlign: 'center', borderTop: `1px solid ${C.text}12`, background: bg, borderRadius: 6 } }, cell ? React.createElement("div", null,
                                        React.createElement("div", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14, fontWeight: isBest ? 700 : 500, color: cell.pnl >= 0 ? C.positive : C.negative } },
                                            cell.pnl >= 0 ? '+' : '',
                                            money(cell.pnl), " ",
                                            isBest && '★'),
                                        React.createElement("div", { style: { fontSize: 12, color: `${C.text}55`, marginTop: 3 } },
                                            cell.count,
                                            " trades")) : React.createElement("span", { style: { color: `${C.text}30`, fontSize: 13 } }, "—")));
                                })))))),
                        matrix.bestKey && React.createElement("div", { style: { marginTop: 22, fontSize: 13.5, color: C.accent } },
                            "★ Most productive: ",
                            React.createElement("strong", null, matrix.bestKey.split('|')[0]),
                            " in session ",
                            React.createElement("strong", null, matrix.bestKey.split('|')[1]))))),
                (React.createElement("div", { className: "slide" }, sh('History', hs.hi),
                    React.createElement("div", { className: "glass-effect", style: { borderRadius: 14, padding: '38px 32px' } },
                        React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, flexWrap: 'wrap', gap: 18 } },
                            sectionLabel(`📋 Trade history (${trades.length})`),
                            React.createElement("div", { style: { display: 'flex', gap: 8 } },
                                React.createElement("button", { onClick: () => window.print(), className: "no-print", style: { background: `${C.text}20`, color: C.text, border: 'none', borderRadius: 8, padding: '9px 14px', fontWeight: 600, fontSize: 13, cursor: 'pointer' } }, "🖨 Print"),
                                React.createElement("button", { onClick: (e) => { if (lockedNew()) return; setShowForm(true); setEditingId(null); setForm(EMPTY_FORM); createRipple(e, 'rgba(255,255,255,0.4)'); }, className: "ripple-btn", style: { display: 'flex', alignItems: 'center', gap: 7, background: C.accent, color: C.bg, border: 'none', borderRadius: 8, padding: '9px 16px', fontWeight: 700, fontSize: 14, cursor: 'pointer', position: 'relative', overflow: 'hidden' } },
                                    React.createElement("span", { className: "icon-bounce" },
                                        React.createElement(Plus, { size: 15 })),
                                    " Log trade"))),
                        React.createElement("div", { style: { display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 16, marginBottom: 24 } },
                            React.createElement("input", { placeholder: "Search by symbol, strategy or session...", value: historySearch, onChange: e => setHistorySearch(e.target.value), style: { flex: 1, minWidth: 160, background: C.bg, border: `1px solid ${C.text}18`, borderRadius: 8, padding: '9px 14px', color: C.text, fontSize: 14 } }),
                            React.createElement("div", { style: { display: 'flex', gap: 6, flexWrap: 'wrap' } }, [{ k: 'all', l: 'All' }, { k: 'win', l: 'Win' }, { k: 'loss', l: 'Loss' }, { k: 'be', l: 'Break-even' }].map(f => (React.createElement("button", { key: f.k, onClick: () => setHistoryFilter(f.k), style: { padding: '9px 14px', borderRadius: 8, fontSize: 12.5, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap', border: `1px solid ${historyFilter === f.k ? C.accent : C.text + '18'}`, background: historyFilter === f.k ? `${C.accent}22` : 'transparent', color: historyFilter === f.k ? C.accent : `${C.text}88` } }, f.l))))),
                        React.createElement("div", { style: { display: 'flex', gap: 18, marginBottom: 24, flexWrap: 'wrap' } },
                            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6 } },
                                React.createElement("span", { style: { fontSize: 12.5, color: `${C.text}66` } }, "From:"),
                                React.createElement("input", { type: "date", value: dateRange.from, onChange: e => setDateRange({ ...dateRange, from: e.target.value }), style: { background: C.bg, border: `1px solid ${C.text}18`, borderRadius: 6, padding: '6px 10px', color: C.text, fontSize: 13 } })),
                            React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6 } },
                                React.createElement("span", { style: { fontSize: 12.5, color: `${C.text}66` } }, "To:"),
                                React.createElement("input", { type: "date", value: dateRange.to, onChange: e => setDateRange({ ...dateRange, to: e.target.value }), style: { background: C.bg, border: `1px solid ${C.text}18`, borderRadius: 6, padding: '6px 10px', color: C.text, fontSize: 13 } })),
                            (dateRange.from || dateRange.to) && React.createElement("button", { onClick: () => setDateRange({ from: '', to: '' }), style: { background: 'none', border: 'none', color: C.negative, fontSize: 13, cursor: 'pointer' } }, "✕ Clear")),
                        React.createElement("div", { style: { maxHeight: 560, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14 } },
                            filteredTrades.length === 0 && React.createElement("div", { style: { padding: '30px 4px', textAlign: 'center', color: `${C.text}55`, fontSize: 14 } }, "No trades match this filter"),
                            filteredTrades.map((t, idx) => {
                                const rm = RESULT_META[resultOf(t)];
                                const lossPercent = balance > 0 && t.pnl < 0 ? (Math.abs(t.pnl) / balance) * 100 : 0;
                                const isBigLoss = lossPercent > 2;
                                return (React.createElement("div", { key: t.id, className: "trade-item glass-soft", onClick: (e) => { if (!e.target.closest('button')) setDetailId(t.id); }, style: { cursor: 'pointer', animationDelay: `${Math.min(idx, 12) * 35}ms`, borderRadius: 10, padding: '12px 14px' } },
                                    React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14, marginBottom: 6 } },
                                        React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' } },
                                            React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 15, fontWeight: 700 } }, t.symbol),
                                            React.createElement("span", { style: { fontSize: 12, color: `${C.text}88`, border: `1px solid ${C.text}22`, borderRadius: 10, padding: '1px 8px' } }, t.direction),
                                            React.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: rm.color, border: `1px solid ${rm.color}55`, background: `${rm.color}18`, borderRadius: 10, padding: '1px 8px' } }, rm.label),
                                            typeof t.rr === 'number' && React.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: C.accent, border: `1px solid ${C.accent}55`, background: `${C.accent}18`, borderRadius: 10, padding: '1px 8px', fontFamily: "'Inter', system-ui, sans-serif" } },
                                                "R:R 1:",
                                                fmt(t.rr, 1)),
                                            isBigLoss && React.createElement("span", { style: { fontSize: 12, fontWeight: 700, color: C.negative, border: `1px solid ${C.negative}66`, background: `${C.negative}22`, borderRadius: 10, padding: '1px 8px' } },
                                                "⚠ Loss over 2% (",
                                                fmt(lossPercent, 1),
                                                "%)"),
                                            (t.commission !== undefined && t.commission !== 0) && React.createElement("span", { style: { fontSize: 11.5, color: `${C.text}55`, border: `1px solid ${C.text}22`, borderRadius: 10, padding: '1px 6px' } },
                                                "Commission: ",
                                                money(t.commission)),
                                            (t.swap !== undefined && t.swap !== 0) && React.createElement("span", { style: { fontSize: 11.5, color: `${C.text}55`, border: `1px solid ${C.text}22`, borderRadius: 10, padding: '1px 6px' } },
                                                "Swap: ",
                                                t.swap >= 0 ? '+' : '',
                                                money(t.swap))),
                                        React.createElement("div", { style: { display: 'flex', gap: 4, flexShrink: 0 } },
                                            React.createElement("button", { onClick: () => editTrade(t), style: { background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5 } },
                                                React.createElement(Edit, { size: 13, color: C.accent })),
                                            React.createElement("button", { onClick: () => deleteTrade(t.id), style: { background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5 } },
                                                React.createElement(Trash2, { size: 13, color: C.negative })))),
                                    React.createElement("div", { style: { fontSize: 12, color: `${C.text}66`, marginBottom: (t.entryPrice || t.exitPrice) ? 4 : 8, fontFamily: "'Inter', system-ui, sans-serif" } },
                                        t.date,
                                        t.day ? ` · ${t.day}` : '',
                                        t.time ? ` · ${t.time}` : '',
                                        " \u00B7 ",
                                        t.session,
                                        t.timeframe ? ` · ${t.timeframe}` : '',
                                        t.strategy ? ` · ` : '',
                                        t.strategy && React.createElement("span", { style: { color: C.accent } }, t.strategy)),
                                    (t.entryPrice || t.exitPrice || t.stopLoss || t.target) && React.createElement("div", { style: { display: 'flex', flexWrap: 'wrap', gap: 18, marginBottom: 8, fontSize: 12.5, fontFamily: "'Inter', system-ui, sans-serif", color: `${C.text}77` } },
                                        t.entryPrice && React.createElement("span", null,
                                            "Entry ",
                                            React.createElement("b", { style: { color: C.text } }, t.entryPrice)),
                                        t.exitPrice && React.createElement("span", null,
                                            "Exit ",
                                            React.createElement("b", { style: { color: C.text } }, t.exitPrice)),
                                        t.stopLoss && React.createElement("span", null,
                                            "Stop ",
                                            React.createElement("b", { style: { color: C.negative } }, t.stopLoss)),
                                        t.target && React.createElement("span", null,
                                            "Target ",
                                            React.createElement("b", { style: { color: C.positive } }, t.target)),
                                        t.volume && React.createElement("span", null,
                                            "Volume ",
                                            React.createElement("b", { style: { color: C.text } }, t.volume)),
                                        t.riskPercent && React.createElement("span", null,
                                            "Risk ",
                                            React.createElement("b", { style: { color: C.accent } },
                                                t.riskPercent,
                                                "%"))),
                                    React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, borderTop: `1px solid ${C.text}0f` } },
                                        React.createElement("span", { style: { fontSize: 12.5, color: `${C.text}66`, fontStyle: t.emotion ? 'italic' : 'normal' } }, t.emotion || ''),
                                        React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
                                            riskUnit > 0 && React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 12.5, color: `${C.text}66` } },
                                                t.pnl >= 0 ? '+' : '',
                                                fmt(calcTradeR(t, activeBalance), 2),
                                                "R"),
                                            t.pnl >= 0 ? React.createElement("span", { className: "icon-float" },
                                                React.createElement(TrendingUp, { size: 13, color: C.positive })) : React.createElement("span", { className: "icon-pulse" },
                                                React.createElement(TrendingDown, { size: 13, color: C.negative })),
                                            React.createElement("span", { style: { fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14, fontWeight: 700, color: t.pnl >= 0 ? C.positive : C.negative } },
                                                t.pnl >= 0 ? '+' : '',
                                                money(t.pnl))))));
                            })))))))),
        React.createElement("div", { className: "floating-nav-wrapper no-print" },
            React.createElement("div", { className: "floating-nav" },
                React.createElement("div", { className: `slider-indicator pos-${activeNav === 0 ? 1 : activeNav === 1 ? 2 : activeNav === 3 ? 4 : 5}` }),
                React.createElement("button", { className: `nav-btn-item ${activeNav === 0 ? 'active' : ''}`, onClick: () => handleNavClick(0) },
                    React.createElement(LayoutDashboard, { size: 20 }),
                    React.createElement("span", null, "Overview")),
                React.createElement("button", { className: `nav-btn-item ${activeNav === 1 ? 'active' : ''}`, onClick: () => handleNavClick(1) },
                    React.createElement(Layers, { size: 20 }),
                    React.createElement("span", null, "Analysis")),
                React.createElement("button", { className: "nav-add-btn attention-spin", onClick: (e) => { if (lockedNew()) return; setShowForm(true); setEditingId(null); setForm(EMPTY_FORM); createRipple(e, 'rgba(255,255,255,0.4)'); } },
                    React.createElement("svg", { viewBox: "0 0 24 24" },
                        React.createElement("line", { x1: "12", y1: "5", x2: "12", y2: "19" }),
                        React.createElement("line", { x1: "5", y1: "12", x2: "19", y2: "12" }))),
                React.createElement("button", { className: `nav-btn-item ${activeNav === 3 ? 'active' : ''}`, onClick: () => handleNavClick(3) },
                    React.createElement(CalendarDays, { size: 20 }),
                    React.createElement("span", null, "Weeks")),
                React.createElement("button", { className: `nav-btn-item ${activeNav === 4 ? 'active' : ''}`, onClick: () => handleNavClick(4) },
                    React.createElement(FileText, { size: 20 }),
                    React.createElement("span", null, "History")))),
        showForm && (React.createElement("div", { className: "modal-backdrop", onMouseDown: (e) => { if (e.target === e.currentTarget) { closeFormSoft(); } }, style: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 300, padding: 20 } },
            React.createElement(SheetPanel, { className: "modal-panel trade-form fx-tf glass-effect", style: { background: C.bgCard, width: '100%', maxHeight: '92vh' }, onClose: closeFormSoft, handle: '.tf-head' }, React.createElement(FormGuard, { onClose: closeFormSoft }, React.createElement(TradeFormBody, { C: C, form: form, setForm: setForm, editingId: editingId, strategies: strategies, newStrategy: newStrategy, setNewStrategy: setNewStrategy, addStrategyOption: addStrategyOption, removeStrategyOption: removeStrategyOption, setExitFrom: setExitFrom, calcPnlFromPrices: calcPnlFromPrices, addTrade: addTrade, closeFormSoft: closeFormSoft, balance: activeBalance, ruleEval: formEval, rules: activeRules, propSt: propSt })))))));
}
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(React.createElement(Root, null));

  
