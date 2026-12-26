window.__ModuleLoader__.load({
	id: "dsh-task-interview",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// task-brief/src/client/entry.jsx
var entry_exports = {};
__export(entry_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(entry_exports);
var React10 = __toESM(require("react"), 1);

// task-brief/src/client/generated-css.js
var generated_css_default = '/* dsh-task-interview */\n/* Shared design tokens, shell frame and primitives for the \u4EFB\u52A1\u5E03\u7F6E panel.\n   Owned by the plugin shell (Lead); page-specific styling lives in page.css. */\n\n.tb-shell {\n  --tb-paper: #ffffff;\n  --tb-paper-soft: #fbf9f6;\n  --tb-paper-warm: #f5f0e8;\n  --tb-ink: #211e1a;\n  --tb-ink-soft: #4d4840;\n  --tb-ink-mute: #8b8478;\n  --tb-line: rgba(33, 30, 26, 0.1);\n  --tb-line-strong: rgba(33, 30, 26, 0.18);\n  --tb-accent: #b4552d;\n  --tb-accent-ink: #8c3f1e;\n  --tb-accent-soft: #f8ebe3;\n  --tb-accent-wash: rgba(180, 85, 45, 0.08);\n  --tb-green: #4d7a58;\n  --tb-green-soft: #eaf1e6;\n  --tb-amber: #a9771c;\n  --tb-amber-soft: #f9efdb;\n  --tb-danger: #ad3d2c;\n  --tb-radius-lg: 20px;\n  --tb-radius: 14px;\n  --tb-radius-sm: 10px;\n  --tb-shadow: 0 1px 2px rgba(33, 30, 26, 0.04), 0 10px 28px -18px rgba(33, 30, 26, 0.25);\n  --tb-shadow-float: 0 2px 6px rgba(33, 30, 26, 0.06), 0 18px 48px -24px rgba(33, 30, 26, 0.35);\n  --tb-font: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif;\n  --tb-font-display: "Noto Serif SC", "Songti SC", "STSong", "SimSun", Georgia, serif;\n  --tb-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, monospace;\n  --tb-ease: cubic-bezier(0.22, 1, 0.36, 1);\n  --tb-fast: 140ms;\n  --tb-mid: 240ms;\n\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  width: 100%;\n  padding-top: var(--dsh-frame-top-clearance, 0px);\n  box-sizing: border-box;\n  background: var(--tb-paper);\n  color: var(--tb-ink);\n  font-family: var(--tb-font);\n  font-size: 14px;\n  line-height: 1.6;\n  -webkit-font-smoothing: antialiased;\n  text-rendering: optimizeLegibility;\n}\n\n.tb-shell *,\n.tb-shell *::before,\n.tb-shell *::after {\n  box-sizing: border-box;\n}\n\n.tb-shell ::selection {\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n}\n\n.tb-scroll {\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(33, 30, 26, 0.18) transparent;\n}\n.tb-scroll::-webkit-scrollbar {\n  width: 8px;\n  height: 8px;\n}\n.tb-scroll::-webkit-scrollbar-thumb {\n  background: rgba(33, 30, 26, 0.16);\n  border-radius: 999px;\n  border: 2px solid transparent;\n  background-clip: padding-box;\n}\n.tb-scroll::-webkit-scrollbar-track {\n  background: transparent;\n}\n\n/* ---------- buttons ---------- */\n.tb-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 7px;\n  height: 38px;\n  padding: 0 16px;\n  border-radius: 999px;\n  border: 1px solid var(--tb-line-strong);\n  background: var(--tb-paper);\n  color: var(--tb-ink);\n  font: inherit;\n  font-size: 13.5px;\n  font-weight: 500;\n  letter-spacing: 0.01em;\n  cursor: pointer;\n  transition: transform var(--tb-fast) var(--tb-ease), background var(--tb-fast) ease, border-color var(--tb-fast) ease, box-shadow var(--tb-fast) ease, color var(--tb-fast) ease;\n  text-decoration: none;\n  white-space: nowrap;\n}\n.tb-btn:hover {\n  background: var(--tb-paper-warm);\n  border-color: var(--tb-line-strong);\n}\n.tb-btn:active {\n  transform: scale(0.985);\n}\n.tb-btn:focus-visible {\n  outline: 2px solid var(--tb-accent);\n  outline-offset: 2px;\n}\n.tb-btn[disabled] {\n  opacity: 0.45;\n  cursor: not-allowed;\n  transform: none;\n}\n.tb-btn-primary {\n  background: var(--tb-accent);\n  border-color: var(--tb-accent);\n  color: #fff9f4;\n  box-shadow: 0 8px 20px -12px rgba(180, 85, 45, 0.75);\n}\n.tb-btn-primary:hover:not([disabled]) {\n  background: var(--tb-accent-ink);\n  border-color: var(--tb-accent-ink);\n}\n.tb-btn-ghost {\n  border-color: transparent;\n  background: transparent;\n  color: var(--tb-ink-soft);\n}\n.tb-btn-ghost:hover {\n  background: var(--tb-paper-warm);\n  color: var(--tb-ink);\n}\n.tb-btn-danger {\n  border-color: rgba(173, 61, 44, 0.35);\n  color: var(--tb-danger);\n  background: var(--tb-paper);\n}\n.tb-btn-danger:hover {\n  background: #fbeeea;\n  border-color: rgba(173, 61, 44, 0.55);\n}\n\n/* ---------- chips / badges / cards ---------- */\n.tb-chip {\n  appearance: none;\n  border: 1px solid var(--tb-line-strong);\n  background: var(--tb-paper);\n  color: var(--tb-ink-soft);\n  border-radius: 999px;\n  height: 34px;\n  padding: 0 14px;\n  font: inherit;\n  font-size: 13px;\n  cursor: pointer;\n  transition: all var(--tb-fast) var(--tb-ease);\n}\n.tb-chip:hover {\n  border-color: var(--tb-accent);\n  color: var(--tb-accent-ink);\n}\n.tb-chip[data-selected="true"],\n.tb-chip[aria-pressed="true"] {\n  border-color: var(--tb-accent);\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n  font-weight: 600;\n}\n\n.tb-badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 26px;\n  padding: 0 10px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 500;\n  border: 1px solid var(--tb-line);\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink-soft);\n}\n.tb-badge-warm {\n  background: var(--tb-amber-soft);\n  border-color: rgba(169, 119, 28, 0.25);\n  color: var(--tb-amber);\n}\n.tb-badge-accent {\n  background: var(--tb-accent-soft);\n  border-color: rgba(180, 85, 45, 0.25);\n  color: var(--tb-accent-ink);\n}\n.tb-badge-green {\n  background: var(--tb-green-soft);\n  border-color: rgba(77, 122, 88, 0.25);\n  color: var(--tb-green);\n}\n\n.tb-dot {\n  display: inline-block;\n  width: 7px;\n  height: 7px;\n  border-radius: 999px;\n  background: var(--tb-ink-mute);\n  flex: none;\n}\n.tb-dot-live {\n  background: var(--tb-accent);\n  box-shadow: 0 0 0 0 rgba(180, 85, 45, 0.45);\n  animation: tb-live 1.8s ease-out infinite;\n}\n.tb-dot-ok {\n  background: var(--tb-green);\n}\n\n.tb-card {\n  background: var(--tb-paper);\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius);\n  box-shadow: var(--tb-shadow);\n}\n\n.tb-input {\n  font: inherit;\n  color: var(--tb-ink);\n  background: var(--tb-paper);\n  border: 1px solid var(--tb-line-strong);\n  border-radius: var(--tb-radius-sm);\n  padding: 9px 12px;\n  outline: none;\n  transition: border-color var(--tb-fast) ease, box-shadow var(--tb-fast) ease;\n  width: 100%;\n}\n.tb-input:focus {\n  border-color: var(--tb-accent);\n  box-shadow: 0 0 0 3px var(--tb-accent-wash);\n}\n.tb-input::placeholder {\n  color: var(--tb-ink-mute);\n}\n\n.tb-hairline {\n  height: 1px;\n  background: var(--tb-line);\n  border: 0;\n  margin: 0;\n}\n\n.tb-spin {\n  width: 16px;\n  height: 16px;\n  border-radius: 999px;\n  border: 2px solid currentColor;\n  border-right-color: transparent;\n  animation: tb-spin 0.8s linear infinite;\n  flex: none;\n}\n\n.tb-loading,\n.tb-crash {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  justify-content: center;\n  gap: 10px;\n  height: 100%;\n  padding: 48px;\n  color: var(--tb-ink-soft);\n}\n.tb-loading h1,\n.tb-crash h2 {\n  font-family: var(--tb-font-display);\n  font-size: 26px;\n  margin: 0;\n  color: var(--tb-ink);\n}\n\n@keyframes tb-live {\n  0% { box-shadow: 0 0 0 0 rgba(180, 85, 45, 0.45); }\n  70% { box-shadow: 0 0 0 7px rgba(180, 85, 45, 0); }\n  100% { box-shadow: 0 0 0 0 rgba(180, 85, 45, 0); }\n}\n@keyframes tb-spin {\n  to { transform: rotate(360deg); }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .tb-shell *,\n  .tb-shell *::before,\n  .tb-shell *::after {\n    animation-duration: 0.001ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.001ms !important;\n  }\n}\n\n/* =========================================================================\n   \u4EFB\u52A1\u5E03\u7F6E \xB7 \u8BED\u97F3\u9700\u6C42\u8BBF\u8C08 \u2014 \u9875\u9762\u7EA7\u6837\u5F0F\n   Owned by: ui-interview\n   \u4EC5\u4F7F\u7528 base.css \u4E2D\u7684 --tb-* token\uFF1B\u5168\u90E8 class \u4EE5 tb- \u524D\u7F00\u547D\u540D\u3002\n   \u7ED3\u6784\uFF1A\u5F00\u59CB\u9875 / \u8BBF\u8C08\u9875\uFF08\u9876\u680F + \u5BF9\u8BDD + \u5B9E\u65F6\u9700\u6C42 + \u8F93\u5165\u680F\uFF09/ \u7ED3\u675F\u9875 / \u5F39\u5C42\n   ========================================================================= */\n\n.tb-page {\n  /* base.css \u7684 .tb-shell \u7528 0 \u515C\u5E95\uFF1B\u8FD9\u91CC\u6309\u9875\u9762\u9700\u6C42\u8865\u8DB3\u9876\u90E8\u6E05\u7A7A\u533A\u57DF */\n  position: relative;\n  padding: var(--dsh-frame-top-clearance, 48px) clamp(16px, 2.2vw, 30px) 22px;\n  overflow: hidden;\n  background:\n    radial-gradient(1100px 460px at 8% -12%, rgba(245, 240, 232, 0.9), transparent 62%),\n    linear-gradient(180deg, #fdfcfa 0%, var(--tb-paper) 34%, var(--tb-paper) 100%);\n}\n\n.tb-interview {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-height: 0;\n  width: 100%;\n}\n\n/* Right-sidebar host: no page frame padding, single-column chat + brief. */\n.tb-embedded {\n  padding: 0 12px 10px;\n  background: var(--tb-paper);\n}\n\n.tb-embedded .tb-topbar {\n  padding: 8px 2px;\n}\n\n.tb-embedded .tb-topbar-title {\n  font-size: 16px;\n}\n\n.tb-embedded .tb-workspace {\n  display: flex;\n  flex-direction: column;\n  min-height: 0;\n  overflow: hidden;\n}\n\n.tb-embedded .tb-chat {\n  flex: 1 1 auto;\n  min-height: 180px;\n}\n\n.tb-embedded .tb-brief {\n  flex: 0 1 auto;\n  max-height: 36%;\n  border-left: none;\n  border-top: 1px solid var(--tb-line);\n}\n\n.tb-embedded .tb-col-head,\n.tb-embedded .tb-brief-head {\n  padding-left: 12px;\n  padding-right: 12px;\n}\n\n.tb-embedded .tb-brief-body {\n  grid-template-columns: 1fr;\n  padding: 10px 12px 12px;\n}\n\n.tb-embedded .tb-messages {\n  padding: 12px;\n}\n\n.tb-embedded .tb-composer {\n  padding: 8px 8px 10px;\n}\n\n.tb-embedded .tb-start {\n  padding: 6px 0 18px;\n}\n\n.tb-embedded .tb-start-inner {\n  width: 100%;\n}\n\n.tb-embedded .tb-hero-title {\n  font-size: 23px;\n}\n\n.tb-embedded .tb-hero-sub {\n  font-size: 12.8px;\n}\n\n.tb-embedded .tb-start-card {\n  padding: 16px 14px;\n}\n\n.tb-embedded .tb-start-notes {\n  display: none;\n}\n\n.tb-embedded .tb-start-foot {\n  align-items: flex-start;\n  text-align: left;\n}\n\n.tb-embedded .tb-ended {\n  padding: 4px 0 18px;\n}\n\n.tb-embedded .tb-ended-inner {\n  width: 100%;\n  gap: 14px;\n}\n\n.tb-embedded .tb-doc-title {\n  font-size: 22px;\n}\n\n.tb-embedded .tb-ended-actions {\n  flex-direction: column;\n  align-items: stretch;\n  border-radius: var(--tb-radius);\n  padding: 10px;\n}\n\n.tb-embedded .tb-ended-actions .tb-btn {\n  width: 100%;\n  justify-content: center;\n}\n\n.tb-embedded .tb-execute-btn {\n  min-width: 0;\n}\n\n/* Conversation header entry: mirrors the compact utilities around it. */\n.tb-header-trigger {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  margin: 0 2px;\n  border: 1px solid transparent;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--tb-ink-3, #6f6a63);\n  cursor: pointer;\n  transition: background 160ms var(--tb-ease), color 160ms var(--tb-ease), border-color 160ms var(--tb-ease);\n}\n\n.tb-header-trigger:hover {\n  background: var(--tb-paper-soft, #f7f3ed);\n  border-color: var(--tb-line, #e4ddd2);\n  color: var(--tb-ink, #211e1a);\n}\n\n.tb-header-trigger:focus-visible {\n  outline: 2px solid var(--tb-accent, #c45b3c);\n  outline-offset: 1px;\n}\n\n/* =========================================================================\n   \u5F00\u59CB\u9875\n   ========================================================================= */\n.tb-start {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  display: flex;\n  justify-content: center;\n  padding: 12px 0 36px;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(33, 30, 26, 0.18) transparent;\n}\n\n.tb-start-inner {\n  width: min(760px, 100%);\n  margin: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 26px;\n}\n\n.tb-eyebrow {\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  align-self: flex-start;\n  height: 26px;\n  padding: 0 12px;\n  border-radius: 999px;\n  border: 1px solid var(--tb-line);\n  background: var(--tb-paper-soft);\n  color: var(--tb-accent-ink);\n  font-size: 11.5px;\n  font-weight: 600;\n  letter-spacing: 0.08em;\n  animation: tb-rise 420ms var(--tb-ease) both;\n}\n\n.tb-hero-title {\n  margin: 14px 0 0;\n  font-family: var(--tb-font-display);\n  font-size: clamp(30px, 3.6vw, 43px);\n  font-weight: 600;\n  line-height: 1.24;\n  letter-spacing: 0.005em;\n  color: var(--tb-ink);\n  animation: tb-rise 480ms var(--tb-ease) 40ms both;\n}\n\n.tb-hero-sub {\n  max-width: 35em;\n  margin: 14px 0 0;\n  color: var(--tb-ink-soft);\n  font-size: 14.5px;\n  line-height: 1.85;\n  animation: tb-rise 480ms var(--tb-ease) 90ms both;\n}\n\n.tb-start-card {\n  position: relative;\n  padding: 26px 26px 24px;\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius-lg);\n  background: linear-gradient(180deg, #ffffff 0%, var(--tb-paper-soft) 100%);\n  box-shadow: var(--tb-shadow);\n  animation: tb-rise 500ms var(--tb-ease) 140ms both;\n}\n\n.tb-start-card-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 18px;\n  margin-bottom: 18px;\n}\n\n.tb-start-card-title {\n  margin: 0;\n  font-family: var(--tb-font-display);\n  font-size: 20px;\n  font-weight: 600;\n  line-height: 1.4;\n  color: var(--tb-ink);\n}\n\n.tb-start-card-sub {\n  margin: 5px 0 0;\n  color: var(--tb-ink-mute);\n  font-size: 12.5px;\n  line-height: 1.6;\n}\n\n.tb-start-selected {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  flex: none;\n  height: 26px;\n  padding: 0 11px;\n  border-radius: 999px;\n  border: 1px solid rgba(180, 85, 45, 0.22);\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n  font-size: 11.5px;\n  font-weight: 600;\n  animation: tb-fade 200ms ease both;\n}\n\n.tb-dur-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(94px, 1fr));\n  gap: 10px;\n}\n\n.tb-dur {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 3px;\n  min-height: 74px;\n  padding: 10px 8px;\n  border: 1px solid var(--tb-line-strong);\n  border-radius: var(--tb-radius);\n  background: var(--tb-paper);\n  color: var(--tb-ink);\n  font: inherit;\n  cursor: pointer;\n  transition:\n    transform var(--tb-fast) var(--tb-ease),\n    border-color var(--tb-fast) ease,\n    background var(--tb-fast) ease,\n    box-shadow var(--tb-fast) ease;\n}\n\n.tb-dur:hover {\n  transform: translateY(-2px);\n  border-color: rgba(180, 85, 45, 0.45);\n  box-shadow: 0 10px 22px -18px rgba(33, 30, 26, 0.55);\n}\n\n.tb-dur:active {\n  transform: translateY(0) scale(0.99);\n}\n\n.tb-dur:focus-visible {\n  outline: 2px solid var(--tb-accent);\n  outline-offset: 2px;\n}\n\n.tb-dur.is-selected {\n  border-color: var(--tb-accent);\n  background: var(--tb-accent-soft);\n  box-shadow: inset 0 0 0 1px rgba(180, 85, 45, 0.35);\n}\n\n.tb-dur-value {\n  font-size: 20px;\n  font-weight: 650;\n  font-variant-numeric: tabular-nums;\n  line-height: 1.15;\n  letter-spacing: 0.01em;\n}\n\n.tb-dur-unit {\n  color: var(--tb-ink-mute);\n  font-size: 11.5px;\n  letter-spacing: 0.02em;\n}\n\n.tb-dur.tb-dur-custom .tb-dur-value {\n  font-size: 15px;\n  font-weight: 600;\n}\n\n.tb-custom-row {\n  margin-top: 16px;\n  animation: tb-rise 220ms var(--tb-ease) both;\n}\n\n.tb-custom-field {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  color: var(--tb-ink-soft);\n  font-size: 12.5px;\n}\n\n.tb-custom-input-wrap {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  width: min(220px, 100%);\n}\n\n.tb-custom-input {\n  padding-right: 52px;\n  height: 40px;\n  font-size: 14px;\n  font-variant-numeric: tabular-nums;\n  -moz-appearance: textfield;\n  appearance: textfield;\n}\n\n.tb-custom-input::-webkit-outer-spin-button,\n.tb-custom-input::-webkit-inner-spin-button {\n  -webkit-appearance: none;\n  margin: 0;\n}\n\n.tb-custom-unit {\n  position: absolute;\n  right: 12px;\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  pointer-events: none;\n}\n\n.tb-field-error {\n  margin: 8px 0 0;\n  color: var(--tb-danger);\n  font-size: 12.5px;\n}\n\n/* \u901A\u7528\u63D0\u793A\u6761 */\n.tb-alert {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-top: 14px;\n  padding: 10px 13px;\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius-sm);\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink-soft);\n  font-size: 13px;\n  line-height: 1.55;\n  animation: tb-rise 200ms var(--tb-ease) both;\n}\n\n.tb-alert > span {\n  flex: 1;\n  min-width: 0;\n}\n\n.tb-alert-error {\n  border-color: rgba(173, 61, 44, 0.28);\n  background: #fdf4f1;\n  color: var(--tb-danger);\n}\n\n.tb-alert-retry {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  flex: none;\n  height: 26px;\n  padding: 0 10px;\n  border: 1px solid rgba(173, 61, 44, 0.35);\n  border-radius: 999px;\n  background: transparent;\n  color: var(--tb-danger);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n  transition: background var(--tb-fast) ease;\n}\n\n.tb-alert-retry:hover {\n  background: rgba(173, 61, 44, 0.08);\n}\n\n.tb-start-btn {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  width: 100%;\n  height: 50px;\n  margin-top: 22px;\n  border: 1px solid var(--tb-accent);\n  border-radius: 999px;\n  background: var(--tb-accent);\n  color: #fff9f4;\n  font: inherit;\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: 0.03em;\n  cursor: pointer;\n  box-shadow: 0 16px 34px -20px rgba(180, 85, 45, 0.8);\n  transition:\n    transform var(--tb-fast) var(--tb-ease),\n    background var(--tb-fast) ease,\n    box-shadow var(--tb-fast) ease,\n    opacity var(--tb-fast) ease;\n}\n\n.tb-start-btn:hover:not([disabled]) {\n  transform: translateY(-1px);\n  background: var(--tb-accent-ink);\n  border-color: var(--tb-accent-ink);\n  box-shadow: 0 20px 38px -20px rgba(140, 63, 30, 0.85);\n}\n\n.tb-start-btn:active:not([disabled]) {\n  transform: translateY(0) scale(0.995);\n}\n\n.tb-start-btn[disabled] {\n  opacity: 0.42;\n  cursor: not-allowed;\n  box-shadow: none;\n}\n\n.tb-start-btn-meta {\n  margin-left: 4px;\n  padding: 2px 9px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.16);\n  font-size: 12px;\n  font-weight: 500;\n}\n\n.tb-start-hint {\n  margin: 12px 0 0;\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  line-height: 1.6;\n  text-align: center;\n}\n\n.tb-start-notes {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 16px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.tb-note {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  animation: tb-rise 440ms var(--tb-ease) both;\n}\n\n.tb-note:nth-child(1) { animation-delay: 200ms; }\n.tb-note:nth-child(2) { animation-delay: 260ms; }\n.tb-note:nth-child(3) { animation-delay: 320ms; }\n\n.tb-note-icon {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 30px;\n  height: 30px;\n  border-radius: 999px;\n  border: 1px solid var(--tb-line);\n  background: var(--tb-paper-warm);\n  color: var(--tb-accent-ink);\n}\n\n.tb-note h3 {\n  margin: 3px 0 3px;\n  color: var(--tb-ink);\n  font-size: 13.5px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.tb-note p {\n  margin: 0;\n  color: var(--tb-ink-mute);\n  font-size: 12.5px;\n  line-height: 1.65;\n}\n\n.tb-start-foot {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 7px;\n  margin: 0;\n  padding-top: 4px;\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  line-height: 1.6;\n  text-align: center;\n  animation: tb-fade 500ms ease 380ms both;\n}\n\n/* =========================================================================\n   \u8BBF\u8C08\u9875 \u2014 \u9876\u680F\n   ========================================================================= */\n.tb-topbar {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n  align-items: center;\n  gap: 18px;\n  flex: none;\n  padding: 12px 20px;\n  border-bottom: 1px solid var(--tb-line);\n  background: rgba(255, 255, 255, 0.86);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  position: relative;\n  z-index: 6;\n}\n\n.tb-topbar-left {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-width: 0;\n}\n\n.tb-topbar-titles {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n\n.tb-topbar-eyebrow {\n  color: var(--tb-ink-mute);\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.16em;\n  line-height: 1.4;\n}\n\n.tb-topbar-title {\n  margin: 0;\n  font-family: var(--tb-font-display);\n  font-size: 19px;\n  font-weight: 600;\n  line-height: 1.35;\n  color: var(--tb-ink);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.tb-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n  height: 24px;\n  padding: 0 10px;\n  border: 1px solid var(--tb-line);\n  border-radius: 999px;\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink-soft);\n  font-size: 11.5px;\n  font-weight: 500;\n  letter-spacing: 0.02em;\n  transition: color var(--tb-mid) ease, background var(--tb-mid) ease, border-color var(--tb-mid) ease;\n}\n\n.tb-status-dot {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  background: currentColor;\n  flex: none;\n}\n\n.tb-status.is-live {\n  border-color: rgba(180, 85, 45, 0.25);\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n}\n\n.tb-status.is-live .tb-status-dot {\n  animation: tb-live 1.8s ease-out infinite;\n}\n\n.tb-status.is-amber {\n  border-color: rgba(169, 119, 28, 0.28);\n  background: var(--tb-amber-soft);\n  color: var(--tb-amber);\n}\n\n.tb-status.is-accent {\n  border-color: rgba(180, 85, 45, 0.25);\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n}\n\n.tb-status.is-accent .tb-status-dot {\n  animation: tb-breathe 1.6s ease-in-out infinite;\n}\n\n.tb-status.is-muted {\n  color: var(--tb-ink-mute);\n}\n\n/* \u5012\u8BA1\u65F6 */\n.tb-countdown {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 172px;\n  padding: 4px 18px;\n  border-left: 1px solid var(--tb-line);\n  border-right: 1px solid var(--tb-line);\n}\n\n.tb-countdown-top {\n  display: flex;\n  align-items: baseline;\n  justify-content: center;\n  gap: 9px;\n}\n\n.tb-countdown-label {\n  color: var(--tb-ink-mute);\n  font-size: 11px;\n  letter-spacing: 0.06em;\n  white-space: nowrap;\n}\n\n.tb-countdown-value {\n  color: var(--tb-ink);\n  font-size: 21px;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: 0.04em;\n  line-height: 1.1;\n  transition: color var(--tb-mid) ease;\n}\n\n.tb-countdown-track {\n  height: 3px;\n  border-radius: 999px;\n  background: var(--tb-line);\n  overflow: hidden;\n}\n\n.tb-countdown-bar {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: linear-gradient(90deg, rgba(180, 85, 45, 0.55), var(--tb-accent));\n  transition: width 480ms linear, background var(--tb-mid) ease;\n}\n\n.tb-countdown.is-critical .tb-countdown-value {\n  color: var(--tb-danger);\n  animation: tb-breathe 1.5s ease-in-out infinite;\n}\n\n.tb-countdown.is-critical .tb-countdown-bar {\n  background: var(--tb-danger);\n}\n\n.tb-countdown.is-overtime .tb-countdown-value {\n  color: var(--tb-amber);\n}\n\n.tb-countdown.is-overtime .tb-countdown-bar {\n  background: var(--tb-amber);\n}\n\n.tb-countdown.is-concluding .tb-countdown-bar {\n  background: var(--tb-accent);\n}\n\n.tb-topbar-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  min-width: 0;\n}\n\n.tb-conclude-btn {\n  height: 34px;\n  padding: 0 14px;\n  font-size: 12.5px;\n}\n\n.tb-concluding-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 12px;\n  border: 1px solid rgba(180, 85, 45, 0.25);\n  border-radius: 999px;\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n  font-size: 12px;\n  font-weight: 500;\n  animation: tb-fade 200ms ease both;\n}\n\n.tb-end-btn {\n  height: 34px;\n  padding: 0 12px;\n  font-size: 12.5px;\n}\n\n/* =========================================================================\n   \u8BBF\u8C08\u9875 \u2014 \u5DE5\u4F5C\u533A\u9AA8\u67B6\n   ========================================================================= */\n.tb-workspace {\n  display: grid;\n  grid-template-columns: minmax(0, 44fr) minmax(0, 56fr);\n  flex: 1;\n  min-height: 0;\n}\n\n.tb-col-head {\n  display: flex;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 12px;\n  flex: none;\n  padding: 14px 20px 11px;\n  border-bottom: 1px solid var(--tb-line);\n}\n\n.tb-col-eyebrow {\n  display: block;\n  color: var(--tb-ink-mute);\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 0.16em;\n  line-height: 1.4;\n}\n\n.tb-col-title {\n  margin: 2px 0 0;\n  font-family: var(--tb-font-display);\n  font-size: 17px;\n  font-weight: 600;\n  line-height: 1.35;\n  color: var(--tb-ink);\n}\n\n/* =========================================================================\n   \u8BBF\u8C08\u9875 \u2014 \u5BF9\u8BDD\n   ========================================================================= */\n.tb-chat {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n}\n\n.tb-chat-hint {\n  flex: none;\n  max-width: 52%;\n  color: var(--tb-ink-mute);\n  font-size: 11.5px;\n  line-height: 1.5;\n  text-align: right;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.tb-messages {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 15px;\n  flex: 1;\n  min-height: 0;\n  padding: 18px 20px 22px;\n  overflow-y: auto;\n  scroll-behavior: smooth;\n}\n\n.tb-msg {\n  display: flex;\n  align-items: flex-start;\n  gap: 9px;\n  max-width: 100%;\n  animation: tb-msg-in 240ms var(--tb-ease) both;\n}\n\n.tb-msg-user {\n  flex-direction: row-reverse;\n}\n\n.tb-msg-avatar {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 30px;\n  height: 30px;\n  margin-top: 2px;\n  border-radius: 999px;\n  font-size: 11.5px;\n  font-weight: 600;\n  line-height: 1;\n}\n\n.tb-msg-avatar.is-assistant {\n  border: 1px solid var(--tb-line);\n  background: var(--tb-paper-warm);\n  color: var(--tb-accent-ink);\n}\n\n.tb-msg-avatar.is-user {\n  background: var(--tb-ink);\n  color: #f4eee5;\n}\n\n.tb-msg-main {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  min-width: 0;\n  max-width: min(84%, 600px);\n}\n\n.tb-msg-user .tb-msg-main {\n  align-items: flex-end;\n}\n\n.tb-msg-bubble {\n  min-width: 0;\n  padding: 10px 14px;\n  border-radius: 15px;\n  font-size: 13.8px;\n  line-height: 1.72;\n  overflow-wrap: anywhere;\n  word-break: break-word;\n  white-space: pre-wrap;\n}\n\n.tb-msg-assistant .tb-msg-bubble {\n  border: 1px solid var(--tb-line);\n  border-top-left-radius: 5px;\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink);\n}\n\n.tb-msg-user .tb-msg-bubble {\n  border: 1px solid var(--tb-ink);\n  border-top-right-radius: 5px;\n  background: var(--tb-ink);\n  color: #f6f1e8;\n}\n\n.tb-msg-text {\n  min-width: 0;\n}\n\n.tb-msg-tag {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.03em;\n}\n\n.tb-msg-conclusion .tb-msg-bubble {\n  border-color: rgba(180, 85, 45, 0.32);\n  background: linear-gradient(180deg, #fffdfb, var(--tb-accent-wash));\n  box-shadow: inset 2px 0 0 var(--tb-accent);\n}\n\n.tb-msg-failed .tb-msg-bubble {\n  border-color: rgba(173, 61, 44, 0.3);\n  background: #fdf4f1;\n}\n\n.tb-msg-attachments {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.tb-msg-attachment {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 2px 9px;\n  border: 1px solid var(--tb-line);\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.7);\n  color: var(--tb-ink-soft);\n  font-size: 11.5px;\n  line-height: 1.6;\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.tb-msg-user .tb-msg-attachment {\n  border-color: rgba(255, 255, 255, 0.22);\n  background: rgba(255, 255, 255, 0.1);\n  color: rgba(246, 241, 232, 0.85);\n}\n\n.tb-msg-typing {\n  animation: tb-fade 200ms ease both;\n}\n\n.tb-typing {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 12px 15px;\n  border: 1px solid var(--tb-line);\n  border-radius: 15px;\n  border-top-left-radius: 5px;\n  background: var(--tb-paper-soft);\n}\n\n.tb-typing span {\n  width: 6px;\n  height: 6px;\n  border-radius: 999px;\n  background: var(--tb-ink-mute);\n  animation: tb-typing 1.2s ease-in-out infinite;\n}\n\n.tb-typing span:nth-child(2) { animation-delay: 150ms; }\n.tb-typing span:nth-child(3) { animation-delay: 300ms; }\n\n.tb-caret {\n  display: inline-block;\n  width: 2px;\n  height: 1.05em;\n  margin-left: 2px;\n  border-radius: 2px;\n  background: var(--tb-accent);\n  vertical-align: -0.16em;\n  animation: tb-blink 1.05s steps(2, start) infinite;\n}\n\n.tb-jump-bottom {\n  position: sticky;\n  bottom: 0;\n  align-self: center;\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  flex: none;\n  height: 30px;\n  margin-top: 4px;\n  padding: 0 13px;\n  border: 1px solid var(--tb-line-strong);\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.95);\n  color: var(--tb-ink-soft);\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n  box-shadow: var(--tb-shadow);\n  animation: tb-fade 180ms ease both;\n  z-index: 2;\n}\n\n.tb-jump-bottom:hover {\n  border-color: var(--tb-accent);\n  color: var(--tb-accent-ink);\n}\n\n.tb-chat-guide {\n  margin-top: 2px;\n  padding: 16px;\n  border: 1px dashed var(--tb-line-strong);\n  border-radius: var(--tb-radius);\n  background: rgba(251, 249, 246, 0.72);\n  animation: tb-rise 320ms var(--tb-ease) both;\n}\n\n.tb-chat-guide > p {\n  margin: 0 0 10px;\n  color: var(--tb-ink-mute);\n  font-size: 12.5px;\n}\n\n.tb-chat-suggestions {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.tb-suggestion {\n  width: 100%;\n  padding: 10px 13px;\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius-sm);\n  background: var(--tb-paper);\n  color: var(--tb-ink-soft);\n  font: inherit;\n  font-size: 13px;\n  line-height: 1.6;\n  text-align: left;\n  cursor: pointer;\n  transition:\n    transform var(--tb-fast) var(--tb-ease),\n    border-color var(--tb-fast) ease,\n    background var(--tb-fast) ease,\n    color var(--tb-fast) ease;\n}\n\n.tb-suggestion:hover {\n  transform: translateX(3px);\n  border-color: rgba(180, 85, 45, 0.4);\n  background: var(--tb-accent-wash);\n  color: var(--tb-ink);\n}\n\n.tb-chat-error {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  border: 1px solid rgba(173, 61, 44, 0.3);\n  border-radius: var(--tb-radius);\n  background: #fdf4f1;\n  animation: tb-rise 220ms var(--tb-ease) both;\n}\n\n.tb-chat-error-head {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  color: var(--tb-danger);\n  font-size: 12.5px;\n}\n\n.tb-chat-error > p {\n  margin: 0;\n  color: var(--tb-ink-soft);\n  font-size: 12.5px;\n  line-height: 1.65;\n}\n\n.tb-chat-error-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-top: 2px;\n}\n\n.tb-btn-sm {\n  height: 32px;\n  padding: 0 13px;\n  font-size: 12.5px;\n}\n\n/* =========================================================================\n   \u8BBF\u8C08\u9875 \u2014 \u5B9E\u65F6\u9700\u6C42\u9762\u677F\n   ========================================================================= */\n.tb-brief {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  border-left: 1px solid var(--tb-line);\n  background: linear-gradient(180deg, rgba(251, 249, 246, 0.85), rgba(255, 255, 255, 0) 34%);\n}\n\n.tb-brief-head {\n  flex: none;\n  padding: 14px 22px 12px;\n  border-bottom: 1px solid var(--tb-line);\n}\n\n.tb-brief-head-row {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 14px;\n}\n\n.tb-brief-score {\n  display: flex;\n  align-items: baseline;\n  gap: 2px;\n  flex: none;\n  padding-top: 2px;\n  font-variant-numeric: tabular-nums;\n}\n\n.tb-brief-score-value {\n  color: var(--tb-accent-ink);\n  font-family: var(--tb-font-display);\n  font-size: 27px;\n  font-weight: 600;\n  line-height: 1;\n  transition: color var(--tb-mid) ease;\n}\n\n.tb-brief-score-total {\n  color: var(--tb-ink-mute);\n  font-size: 12.5px;\n  font-weight: 500;\n}\n\n.tb-brief-progress {\n  height: 4px;\n  margin-top: 11px;\n  border-radius: 999px;\n  background: var(--tb-line);\n  overflow: hidden;\n}\n\n.tb-brief-progress-bar {\n  display: block;\n  height: 100%;\n  border-radius: inherit;\n  background: linear-gradient(90deg, rgba(180, 85, 45, 0.5), var(--tb-accent));\n  transition: width 460ms var(--tb-ease);\n}\n\n.tb-brief-status {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  margin: 9px 0 0;\n  color: var(--tb-ink-mute);\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n\n.tb-brief-status svg {\n  flex: none;\n}\n\n.tb-brief-body {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));\n  align-content: start;\n  gap: 11px;\n  flex: 1;\n  min-height: 0;\n  padding: 16px 22px 20px;\n  overflow-y: auto;\n}\n\n.tb-brief-sec {\n  position: relative;\n  overflow: hidden;\n  padding: 10px 13px 11px;\n  border: 1px solid var(--tb-line);\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.92);\n  transition: border-color var(--tb-mid) ease, background var(--tb-mid) ease, box-shadow var(--tb-mid) ease;\n}\n\n.tb-brief-sec.is-filled {\n  border-color: rgba(180, 85, 45, 0.2);\n  background: #fffefc;\n  box-shadow: 0 1px 0 rgba(33, 30, 26, 0.02);\n}\n\n.tb-brief-sec.is-empty {\n  background: rgba(251, 249, 246, 0.66);\n  border-style: dashed;\n}\n\n.tb-brief-flash {\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n  pointer-events: none;\n  background: rgba(180, 85, 45, 0.16);\n  animation: tb-flash 680ms var(--tb-ease) forwards;\n}\n\n.tb-brief-sec-label {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0 0 6px;\n  color: var(--tb-ink-mute);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.09em;\n  line-height: 1.4;\n}\n\n.tb-brief-sec.is-filled .tb-brief-sec-label {\n  color: var(--tb-accent-ink);\n}\n\n.tb-brief-text {\n  margin: 0;\n  color: var(--tb-ink);\n  font-size: 12.8px;\n  line-height: 1.68;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n}\n\n.tb-brief-list {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.tb-brief-list li {\n  display: flex;\n  align-items: flex-start;\n  gap: 7px;\n  color: var(--tb-ink);\n  font-size: 12.8px;\n  line-height: 1.65;\n  overflow-wrap: anywhere;\n}\n\n.tb-brief-bullet {\n  flex: none;\n  width: 4px;\n  height: 4px;\n  margin-top: 8px;\n  border-radius: 999px;\n  background: var(--tb-accent);\n  opacity: 0.7;\n}\n\n.tb-brief-placeholder {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  line-height: 1.6;\n}\n\n.tb-brief-placeholder-dot {\n  flex: none;\n  width: 5px;\n  height: 5px;\n  border: 1px solid var(--tb-ink-mute);\n  border-radius: 999px;\n  opacity: 0.65;\n}\n\n.tb-brief-foot {\n  grid-column: 1 / -1;\n  margin: 2px 0 0;\n  padding-top: 12px;\n  border-top: 1px dashed var(--tb-line);\n  color: var(--tb-ink-mute);\n  font-size: 11.5px;\n  line-height: 1.6;\n  text-align: center;\n}\n\n/* =========================================================================\n   \u8BBF\u8C08\u9875 \u2014 \u8F93\u5165\u680F\n   ========================================================================= */\n.tb-composer {\n  position: relative;\n  z-index: 5;\n  flex: none;\n  padding: 11px 20px 15px;\n  border-top: 1px solid var(--tb-line);\n  background: rgba(255, 255, 255, 0.94);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  box-shadow: 0 -10px 30px -26px rgba(33, 30, 26, 0.5);\n}\n\n.tb-attach-chips {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 8px;\n  animation: tb-fade 180ms ease both;\n}\n\n.tb-attach-chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  max-width: 100%;\n  height: 28px;\n  padding: 0 5px 0 10px;\n  border: 1px solid var(--tb-line-strong);\n  border-radius: 999px;\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink-soft);\n  font-size: 11.5px;\n  animation: tb-rise 180ms var(--tb-ease) both;\n}\n\n.tb-attach-chip.is-error {\n  border-color: rgba(173, 61, 44, 0.3);\n  background: #fdf4f1;\n  color: var(--tb-danger);\n}\n\n.tb-attach-name {\n  max-width: 180px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-weight: 500;\n}\n\n.tb-attach-size {\n  color: var(--tb-ink-mute);\n  font-variant-numeric: tabular-nums;\n  flex: none;\n}\n\n.tb-attach-state {\n  color: var(--tb-accent-ink);\n  flex: none;\n}\n\n.tb-attach-chip.is-error .tb-attach-state {\n  color: var(--tb-danger);\n}\n\n.tb-attach-remove {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 19px;\n  height: 19px;\n  padding: 0;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  opacity: 0.7;\n  transition: background var(--tb-fast) ease, opacity var(--tb-fast) ease;\n}\n\n.tb-attach-remove:hover {\n  background: rgba(33, 30, 26, 0.1);\n  opacity: 1;\n}\n\n/* \u8BED\u97F3\u72B6\u6001\u6761 */\n.tb-voice-strip {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n  padding: 7px 11px;\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius-sm);\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink-soft);\n  font-size: 12px;\n  line-height: 1.5;\n  animation: tb-rise 200ms var(--tb-ease) both;\n}\n\n.tb-voice-strip.is-listening {\n  border-color: rgba(180, 85, 45, 0.28);\n  background: var(--tb-accent-wash);\n}\n\n.tb-voice-dot {\n  flex: none;\n  width: 8px;\n  height: 8px;\n  border-radius: 999px;\n  background: var(--tb-accent);\n  animation: tb-live 1.4s ease-out infinite;\n}\n\n.tb-voice-label {\n  flex: none;\n  color: var(--tb-accent-ink);\n  font-weight: 600;\n  font-size: 12px;\n}\n\n.tb-wave {\n  display: inline-flex;\n  align-items: center;\n  gap: 2.5px;\n  height: 20px;\n  flex: none;\n}\n\n.tb-wave i {\n  display: block;\n  width: 3px;\n  border-radius: 2px;\n  background: var(--tb-accent);\n  opacity: 0.8;\n  transition: height 90ms linear;\n}\n\n.tb-voice-interim {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--tb-ink-soft);\n}\n\n.tb-voice-stop {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  height: 25px;\n  padding: 0 10px;\n  border: 1px solid rgba(180, 85, 45, 0.35);\n  border-radius: 999px;\n  background: var(--tb-paper);\n  color: var(--tb-accent-ink);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n  transition: background var(--tb-fast) ease;\n}\n\n.tb-voice-stop:hover {\n  background: var(--tb-accent-soft);\n}\n\n.tb-voice-strip.is-preparing {\n  border-color: var(--tb-line-strong);\n  background: var(--tb-paper-soft);\n}\n\n.tb-voice-progress {\n  position: relative;\n  flex: 0 1 150px;\n  height: 4px;\n  border-radius: 999px;\n  background: var(--tb-line);\n  overflow: hidden;\n}\n\n.tb-voice-progress > span {\n  position: absolute;\n  inset: 0 auto 0 0;\n  border-radius: inherit;\n  background: var(--tb-accent);\n  transition: width 260ms ease;\n}\n\n.tb-voice-detail {\n  flex: 1;\n  min-width: 0;\n  color: var(--tb-ink-mute);\n  font-size: 11.5px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.tb-voice-strip.is-error {\n  border-color: rgba(173, 61, 44, 0.3);\n  background: #fdf4f1;\n  color: var(--tb-danger);\n}\n\n.tb-voice-strip.is-error .tb-voice-interim {\n  color: var(--tb-danger);\n}\n\n.tb-voice-dismiss {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 20px;\n  height: 20px;\n  padding: 0;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  opacity: 0.75;\n}\n\n.tb-voice-dismiss:hover {\n  background: rgba(33, 30, 26, 0.08);\n  opacity: 1;\n}\n\n.tb-voice-strip.is-speaking {\n  border-color: rgba(77, 122, 88, 0.28);\n  background: var(--tb-green-soft);\n  color: var(--tb-green);\n}\n\n.tb-voice-strip.is-speaking .tb-voice-label {\n  color: var(--tb-green);\n}\n\n/* \u8F93\u5165\u4E3B\u4F53 */\n.tb-inputbar {\n  display: flex;\n  align-items: flex-end;\n  gap: 9px;\n  padding: 6px 6px 6px 8px;\n  border: 1px solid var(--tb-line-strong);\n  border-radius: 20px;\n  background: var(--tb-paper);\n  transition: border-color var(--tb-fast) ease, box-shadow var(--tb-fast) ease, background var(--tb-fast) ease;\n}\n\n.tb-inputbar:focus-within {\n  border-color: rgba(180, 85, 45, 0.55);\n  box-shadow: 0 0 0 3px var(--tb-accent-wash);\n}\n\n.tb-inputbar.is-listening {\n  border-color: rgba(180, 85, 45, 0.5);\n  background: #fffdfb;\n}\n\n.tb-mic {\n  position: relative;\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 42px;\n  height: 42px;\n  padding: 0;\n  border: 1px solid var(--tb-accent);\n  border-radius: 999px;\n  background: var(--tb-accent);\n  color: #fff9f4;\n  cursor: pointer;\n  transition:\n    transform var(--tb-fast) var(--tb-ease),\n    background var(--tb-fast) ease,\n    border-color var(--tb-fast) ease,\n    opacity var(--tb-fast) ease;\n}\n\n.tb-mic:hover:not([disabled]) {\n  transform: scale(1.05);\n  background: var(--tb-accent-ink);\n  border-color: var(--tb-accent-ink);\n}\n\n.tb-mic:active:not([disabled]) {\n  transform: scale(0.98);\n}\n\n.tb-mic:focus-visible {\n  outline: 2px solid var(--tb-accent);\n  outline-offset: 3px;\n}\n\n.tb-mic[disabled] {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.tb-mic.needs-setup {\n  border: 1px dashed rgba(180, 85, 45, 0.55);\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n}\n\n.tb-mic.is-preparing {\n  border-color: var(--tb-line-strong);\n  background: var(--tb-paper-warm);\n  color: var(--tb-accent-ink);\n}\n\n.tb-mic.is-listening {\n  background: var(--tb-accent-ink);\n  border-color: var(--tb-accent-ink);\n}\n\n.tb-mic-pulse {\n  position: absolute;\n  inset: -6px;\n  border: 2px solid rgba(180, 85, 45, 0.5);\n  border-radius: 999px;\n  pointer-events: none;\n  animation: tb-pulse 1.4s ease-out infinite;\n}\n\n.tb-inputbox {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  min-width: 0;\n  padding: 3px 2px;\n}\n\n.tb-textarea {\n  width: 100%;\n  min-height: 30px;\n  max-height: 168px;\n  padding: 5px 7px 0;\n  border: none;\n  outline: none;\n  background: transparent;\n  color: var(--tb-ink);\n  font: inherit;\n  font-size: 13.8px;\n  line-height: 1.65;\n  resize: none;\n  overflow-y: auto;\n  scrollbar-width: thin;\n}\n\n.tb-textarea::placeholder {\n  color: var(--tb-ink-mute);\n}\n\n.tb-input-tools {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px;\n  padding: 2px 2px 1px;\n}\n\n.tb-tool-btn {\n  display: grid;\n  place-items: center;\n  width: 29px;\n  height: 27px;\n  padding: 0;\n  border: none;\n  border-radius: 8px;\n  background: transparent;\n  color: var(--tb-ink-mute);\n  cursor: pointer;\n  transition: background var(--tb-fast) ease, color var(--tb-fast) ease;\n}\n\n.tb-tool-btn:hover:not([disabled]) {\n  background: var(--tb-paper-warm);\n  color: var(--tb-ink);\n}\n\n.tb-tool-btn[disabled] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.tb-tool-btn.is-on {\n  color: var(--tb-accent-ink);\n  background: var(--tb-accent-wash);\n}\n\n.tb-tool-btn.is-speaking {\n  color: var(--tb-green);\n  background: var(--tb-green-soft);\n}\n\n.tb-send {\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 40px;\n  height: 40px;\n  padding: 0;\n  border: 1px solid var(--tb-line-strong);\n  border-radius: 999px;\n  background: var(--tb-paper-soft);\n  color: var(--tb-ink-mute);\n  cursor: pointer;\n  transition:\n    transform var(--tb-fast) var(--tb-ease),\n    background var(--tb-fast) ease,\n    border-color var(--tb-fast) ease,\n    color var(--tb-fast) ease,\n    opacity var(--tb-fast) ease;\n}\n\n.tb-send.is-ready {\n  border-color: var(--tb-accent);\n  background: var(--tb-accent);\n  color: #fff9f4;\n  box-shadow: 0 8px 18px -12px rgba(180, 85, 45, 0.8);\n}\n\n.tb-send.is-ready:hover:not([disabled]) {\n  transform: scale(1.05);\n  background: var(--tb-accent-ink);\n  border-color: var(--tb-accent-ink);\n}\n\n.tb-send[disabled] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.tb-send:focus-visible {\n  outline: 2px solid var(--tb-accent);\n  outline-offset: 3px;\n}\n\n.tb-composer-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  margin-top: 7px;\n  padding: 0 2px;\n  font-size: 11.5px;\n  line-height: 1.5;\n}\n\n.tb-privacy-note {\n  margin: 6px 2px 0;\n  font-size: 10.5px;\n  line-height: 1.5;\n  color: var(--tb-muted);\n  opacity: 0.9;\n}\n\n.tb-composer-hint {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n  color: var(--tb-ink-mute);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  transition: color var(--tb-fast) ease;\n}\n\n.tb-composer-hint.is-notice {\n  color: var(--tb-accent-ink);\n}\n\n.tb-composer-wave {\n  flex: none;\n  color: var(--tb-accent);\n}\n\n.tb-composer-keys {\n  flex: none;\n  color: var(--tb-ink-mute);\n  white-space: nowrap;\n}\n\n.tb-file-input {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  margin: -1px;\n  padding: 0;\n  border: 0;\n  overflow: hidden;\n  clip: rect(0 0 0 0);\n  clip-path: inset(50%);\n  white-space: nowrap;\n}\n\n.tb-spin-sm {\n  width: 13px;\n  height: 13px;\n  border-width: 1.6px;\n}\n\n/* =========================================================================\n   \u8BBF\u8C08\u9875 \u2014 \u7ED3\u675F\u906E\u7F69\n   ========================================================================= */\n.tb-ending-mask {\n  position: absolute;\n  inset: 0;\n  z-index: 40;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 12px;\n  background: rgba(255, 255, 255, 0.74);\n  backdrop-filter: blur(3px);\n  -webkit-backdrop-filter: blur(3px);\n  color: var(--tb-ink-soft);\n  font-size: 13.5px;\n  animation: tb-fade 200ms ease both;\n}\n\n.tb-ending-mask .tb-spin {\n  color: var(--tb-accent);\n  width: 22px;\n  height: 22px;\n  border-width: 2.2px;\n}\n\n.tb-ending-mask p {\n  margin: 0;\n}\n\n/* =========================================================================\n   \u7ED3\u675F\u9875\n   ========================================================================= */\n.tb-ended {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  overflow-x: hidden;\n  display: flex;\n  justify-content: center;\n  padding: 10px 0 32px;\n  scrollbar-width: thin;\n  scrollbar-color: rgba(33, 30, 26, 0.18) transparent;\n}\n\n.tb-ended-inner {\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n  width: min(860px, 100%);\n  margin: auto;\n  animation: tb-rise 380ms var(--tb-ease) both;\n}\n\n.tb-ended-head {\n  padding-bottom: 18px;\n  border-bottom: 1px solid var(--tb-line);\n}\n\n.tb-ended-head .tb-eyebrow {\n  animation: none;\n}\n\n.tb-doc-title {\n  margin: 12px 0 0;\n  font-family: var(--tb-font-display);\n  font-size: clamp(26px, 3vw, 34px);\n  font-weight: 600;\n  line-height: 1.3;\n  letter-spacing: 0.005em;\n  color: var(--tb-ink);\n  overflow-wrap: anywhere;\n}\n\n.tb-doc-meta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 16px;\n  margin: 12px 0 0;\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  line-height: 1.6;\n}\n\n.tb-doc-meta > span {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n}\n\n.tb-doc-lead {\n  max-width: 46em;\n  margin: 14px 0 0;\n  padding-left: 13px;\n  border-left: 2px solid var(--tb-accent-soft);\n  color: var(--tb-ink-soft);\n  font-size: 14px;\n  line-height: 1.85;\n}\n\n.tb-doc {\n  display: flex;\n  flex-direction: column;\n}\n\n.tb-doc-sec {\n  padding: 16px 0;\n  border-bottom: 1px solid var(--tb-line);\n}\n\n.tb-doc-sec:last-child {\n  border-bottom: none;\n}\n\n.tb-doc-sec-title {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  margin: 0 0 9px;\n  color: var(--tb-ink);\n  font-family: var(--tb-font-display);\n  font-size: 16.5px;\n  font-weight: 600;\n  line-height: 1.4;\n}\n\n.tb-doc-sec-index {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  min-width: 24px;\n  height: 20px;\n  padding: 0 6px;\n  border-radius: 999px;\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n  font-family: var(--tb-mono);\n  font-size: 10.5px;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n}\n\n.tb-doc-sec.is-empty .tb-doc-sec-title {\n  color: var(--tb-ink-soft);\n}\n\n.tb-doc-text {\n  margin: 0;\n  color: var(--tb-ink-soft);\n  font-size: 13.8px;\n  line-height: 1.85;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n}\n\n.tb-doc-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n\n.tb-doc-list li {\n  position: relative;\n  padding-left: 15px;\n  color: var(--tb-ink-soft);\n  font-size: 13.8px;\n  line-height: 1.8;\n  overflow-wrap: anywhere;\n}\n\n.tb-doc-list li::before {\n  content: "";\n  position: absolute;\n  left: 2px;\n  top: 11px;\n  width: 4px;\n  height: 4px;\n  border-radius: 999px;\n  background: var(--tb-accent);\n  opacity: 0.75;\n}\n\n.tb-doc-empty {\n  margin: 0;\n  color: var(--tb-ink-mute);\n  font-size: 12.8px;\n  line-height: 1.7;\n}\n\n.tb-doc-next {\n  margin-top: 4px;\n  padding: 16px 18px;\n  border: 1px solid rgba(180, 85, 45, 0.18);\n  border-radius: var(--tb-radius);\n  background: var(--tb-accent-wash);\n  border-bottom: none;\n}\n\n.tb-doc-next .tb-doc-sec-index {\n  background: var(--tb-accent);\n  color: #fff9f4;\n}\n\n.tb-doc-ordered {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  margin: 0;\n  padding-left: 20px;\n  color: var(--tb-ink-soft);\n  font-size: 13.5px;\n  line-height: 1.75;\n}\n\n.tb-doc-ordered li::marker {\n  color: var(--tb-accent-ink);\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n\n/* \u5BF9\u8BDD\u8BB0\u5F55\u6298\u53E0 */\n.tb-transcript {\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius);\n  background: var(--tb-paper-soft);\n  overflow: hidden;\n}\n\n.tb-transcript > summary {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 12px 16px;\n  color: var(--tb-ink-soft);\n  font-size: 13px;\n  line-height: 1.5;\n  cursor: pointer;\n  list-style: none;\n  user-select: none;\n  transition: background var(--tb-fast) ease, color var(--tb-fast) ease;\n}\n\n.tb-transcript > summary::-webkit-details-marker {\n  display: none;\n}\n\n.tb-transcript > summary:hover {\n  background: var(--tb-paper-warm);\n  color: var(--tb-ink);\n}\n\n.tb-transcript[open] > summary {\n  border-bottom: 1px solid var(--tb-line);\n  color: var(--tb-ink);\n}\n\n.tb-transcript-body {\n  max-height: 340px;\n  padding: 4px 16px 14px;\n  overflow-y: auto;\n}\n\n.tb-transcript-row {\n  padding: 10px 0;\n  border-bottom: 1px dashed var(--tb-line);\n}\n\n.tb-transcript-row:last-child {\n  border-bottom: none;\n}\n\n.tb-transcript-speaker {\n  display: inline-block;\n  margin-bottom: 3px;\n  color: var(--tb-accent-ink);\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: 0.06em;\n}\n\n.tb-transcript-row.is-user .tb-transcript-speaker {\n  color: var(--tb-ink-soft);\n}\n\n.tb-transcript-text {\n  margin: 0;\n  color: var(--tb-ink-soft);\n  font-size: 12.8px;\n  line-height: 1.72;\n  overflow-wrap: anywhere;\n  white-space: pre-wrap;\n}\n\n.tb-transcript-empty {\n  margin: 12px 0;\n  color: var(--tb-ink-mute);\n  font-size: 12.5px;\n}\n\n/* \u7ED3\u675F\u9875\u63D0\u793A\u4E0E\u64CD\u4F5C */\n.tb-ended-notice {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 14px;\n  border: 1px solid var(--tb-line);\n  border-radius: var(--tb-radius-sm);\n  font-size: 12.5px;\n  line-height: 1.6;\n  animation: tb-rise 220ms var(--tb-ease) both;\n}\n\n.tb-ended-notice.is-ok {\n  border-color: rgba(77, 122, 88, 0.28);\n  background: var(--tb-green-soft);\n  color: var(--tb-green);\n}\n\n.tb-ended-notice.is-error {\n  border-color: rgba(173, 61, 44, 0.28);\n  background: #fdf4f1;\n  color: var(--tb-danger);\n}\n\n.tb-execute-done {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 14px 16px;\n  border: 1px solid rgba(77, 122, 88, 0.28);\n  border-radius: var(--tb-radius);\n  background: var(--tb-green-soft);\n  color: var(--tb-green);\n  animation: tb-rise 240ms var(--tb-ease) both;\n}\n\n.tb-execute-done > svg {\n  flex: none;\n  margin-top: 2px;\n}\n\n.tb-execute-done strong {\n  display: block;\n  font-size: 13.5px;\n  line-height: 1.5;\n}\n\n.tb-execute-done p {\n  margin: 4px 0 0;\n  color: var(--tb-ink-soft);\n  font-size: 12.5px;\n  line-height: 1.65;\n}\n\n.tb-ended-actions {\n  position: sticky;\n  bottom: 0;\n  z-index: 3;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  gap: 9px;\n  padding: 12px;\n  border: 1px solid var(--tb-line);\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.94);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  box-shadow: var(--tb-shadow-float);\n}\n\n.tb-execute-btn {\n  min-width: 168px;\n}\n\n.tb-ended-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px 16px;\n  padding-top: 14px;\n  border-top: 1px dashed var(--tb-line);\n}\n\n.tb-ended-foot p {\n  margin: 0;\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  line-height: 1.65;\n}\n\n.tb-ended-restart {\n  padding: 0;\n  border: none;\n  background: transparent;\n  color: var(--tb-accent-ink);\n  font: inherit;\n  font-size: 12.5px;\n  line-height: 1.6;\n  cursor: pointer;\n  text-decoration: underline;\n  text-underline-offset: 3px;\n  text-decoration-color: rgba(180, 85, 45, 0.35);\n  transition: color var(--tb-fast) ease;\n}\n\n.tb-ended-restart:hover {\n  color: var(--tb-accent);\n}\n\n/* =========================================================================\n   \u786E\u8BA4\u5F39\u5C42\n   ========================================================================= */\n.tb-modal {\n  position: absolute;\n  inset: 0;\n  z-index: 60;\n  display: grid;\n  place-items: center;\n  padding: 24px;\n  background: rgba(33, 30, 26, 0.32);\n  backdrop-filter: blur(2px);\n  -webkit-backdrop-filter: blur(2px);\n  animation: tb-fade 170ms ease both;\n}\n\n.tb-dialog {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  width: min(430px, 100%);\n  padding: 22px 22px 18px;\n  border: 1px solid var(--tb-line);\n  border-radius: 18px;\n  background: var(--tb-paper);\n  box-shadow: var(--tb-shadow-float);\n  animation: tb-dialog-in 230ms var(--tb-ease) both;\n}\n\n.tb-dialog-close {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  display: grid;\n  place-items: center;\n  width: 26px;\n  height: 26px;\n  padding: 0;\n  border: none;\n  border-radius: 999px;\n  background: transparent;\n  color: var(--tb-ink-mute);\n  cursor: pointer;\n  transition: background var(--tb-fast) ease, color var(--tb-fast) ease;\n}\n\n.tb-dialog-close:hover:not([disabled]) {\n  background: var(--tb-paper-warm);\n  color: var(--tb-ink);\n}\n\n.tb-dialog-close[disabled] {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n\n.tb-dialog-icon {\n  display: grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 999px;\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n}\n\n.tb-dialog.is-danger .tb-dialog-icon {\n  background: #fbece8;\n  color: var(--tb-danger);\n}\n\n.tb-dialog-title {\n  margin: 4px 0 0;\n  font-family: var(--tb-font-display);\n  font-size: 19px;\n  font-weight: 600;\n  line-height: 1.4;\n  color: var(--tb-ink);\n}\n\n.tb-dialog-text {\n  margin: 0;\n  color: var(--tb-ink-soft);\n  font-size: 13px;\n  line-height: 1.75;\n}\n\n.tb-dialog-detail {\n  margin: 2px 0 0;\n  padding-top: 9px;\n  border-top: 1px dashed var(--tb-line);\n  color: var(--tb-ink-mute);\n  font-size: 12px;\n  line-height: 1.6;\n  font-variant-numeric: tabular-nums;\n}\n\n.tb-dialog-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 12px;\n}\n\n/* =========================================================================\n   \u6062\u590D / \u542F\u52A8\u5360\u4F4D\n   ========================================================================= */\n.tb-boot {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 14px;\n  min-height: 0;\n  color: var(--tb-ink-soft);\n  font-size: 13.5px;\n  animation: tb-fade 240ms ease both;\n}\n\n.tb-boot-mark {\n  display: grid;\n  place-items: center;\n  width: 52px;\n  height: 52px;\n  border-radius: 999px;\n  border: 1px solid rgba(180, 85, 45, 0.2);\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n  animation: tb-breathe 2.4s ease-in-out infinite;\n}\n\n.tb-boot p {\n  margin: 0;\n}\n\n.tb-boot-bar {\n  position: relative;\n  width: 168px;\n  height: 3px;\n  border-radius: 999px;\n  background: var(--tb-line);\n  overflow: hidden;\n}\n\n.tb-boot-bar::after {\n  content: "";\n  position: absolute;\n  top: 0;\n  bottom: 0;\n  left: -40%;\n  width: 40%;\n  border-radius: inherit;\n  background: var(--tb-accent);\n  animation: tb-loading-bar 1.25s var(--tb-ease) infinite;\n}\n\n/* =========================================================================\n   \u52A8\u753B\n   ========================================================================= */\n@keyframes tb-rise {\n  from {\n    opacity: 0;\n    transform: translateY(9px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n@keyframes tb-fade {\n  from { opacity: 0; }\n  to { opacity: 1; }\n}\n\n@keyframes tb-msg-in {\n  from {\n    opacity: 0;\n    transform: translateY(7px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n\n@keyframes tb-typing {\n  0%, 60%, 100% {\n    opacity: 0.35;\n    transform: translateY(0);\n  }\n  30% {\n    opacity: 1;\n    transform: translateY(-2px);\n  }\n}\n\n@keyframes tb-blink {\n  0%, 49% { opacity: 1; }\n  50%, 100% { opacity: 0; }\n}\n\n@keyframes tb-flash {\n  from { opacity: 1; }\n  to { opacity: 0; }\n}\n\n@keyframes tb-pulse {\n  0% {\n    transform: scale(0.92);\n    opacity: 0.8;\n  }\n  70% {\n    transform: scale(1.35);\n    opacity: 0;\n  }\n  100% {\n    transform: scale(1.35);\n    opacity: 0;\n  }\n}\n\n@keyframes tb-breathe {\n  0%, 100% { opacity: 1; }\n  50% { opacity: 0.62; }\n}\n\n@keyframes tb-dialog-in {\n  from {\n    opacity: 0;\n    transform: translateY(8px) scale(0.985);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}\n\n@keyframes tb-loading-bar {\n  0% { left: -40%; }\n  60%, 100% { left: 100%; }\n}\n\n/* =========================================================================\n   \u7A84\u5C4F\u9002\u914D\uFF1A\u4E0A\u4E0B\u5806\u53E0\n   ========================================================================= */\n@media (max-width: 900px) {\n  .tb-page {\n    padding-left: 14px;\n    padding-right: 14px;\n  }\n\n  .tb-start-notes {\n    grid-template-columns: 1fr;\n    gap: 12px;\n  }\n\n  .tb-topbar {\n    grid-template-columns: minmax(0, 1fr) auto;\n    gap: 10px 12px;\n    padding: 10px 14px;\n  }\n\n  .tb-topbar-left {\n    gap: 10px;\n  }\n\n  .tb-topbar-title {\n    font-size: 17px;\n  }\n\n  .tb-countdown {\n    grid-column: 1 / -1;\n    grid-row: 2;\n    flex-direction: row;\n    align-items: center;\n    justify-content: space-between;\n    gap: 14px;\n    min-width: 0;\n    padding: 0;\n    border: none;\n  }\n\n  .tb-countdown-top {\n    justify-content: flex-start;\n  }\n\n  .tb-countdown-track {\n    flex: 1;\n  }\n\n  .tb-topbar-actions {\n    grid-row: 1;\n  }\n\n  .tb-workspace {\n    display: flex;\n    flex-direction: column;\n    min-height: 0;\n    overflow: hidden;\n  }\n\n  .tb-chat {\n    flex: 1 1 auto;\n    min-height: 220px;\n  }\n\n  .tb-brief {\n    flex: 0 1 auto;\n    max-height: 42vh;\n    border-left: none;\n    border-top: 1px solid var(--tb-line);\n  }\n\n  .tb-brief-body {\n    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\n    padding: 14px 16px 16px;\n  }\n\n  .tb-col-head,\n  .tb-brief-head {\n    padding-left: 16px;\n    padding-right: 16px;\n  }\n\n  .tb-messages {\n    padding: 16px;\n  }\n\n  .tb-composer {\n    padding: 10px 14px 13px;\n  }\n\n  .tb-ended {\n    padding-bottom: 24px;\n  }\n\n  .tb-ended-actions {\n    border-radius: var(--tb-radius);\n  }\n\n  .tb-doc-title {\n    font-size: 25px;\n  }\n}\n\n@media (max-width: 560px) {\n  .tb-page {\n    padding-top: var(--dsh-frame-top-clearance, 44px);\n  }\n\n  .tb-start-card {\n    padding: 20px 16px 18px;\n  }\n\n  .tb-start-card-head {\n    flex-direction: column;\n    gap: 8px;\n  }\n\n  .tb-dur-grid {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n\n  .tb-dur {\n    min-height: 64px;\n  }\n\n  .tb-dur-value {\n    font-size: 18px;\n  }\n\n  .tb-chat-hint {\n    display: none;\n  }\n\n  .tb-msg-main {\n    max-width: 88%;\n  }\n\n  .tb-brief {\n    max-height: 38vh;\n  }\n\n  .tb-brief-body {\n    grid-template-columns: 1fr;\n  }\n\n  .tb-composer-foot {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 3px;\n  }\n\n  .tb-ended-actions {\n    justify-content: stretch;\n  }\n\n  .tb-ended-actions .tb-btn {\n    flex: 1 1 auto;\n  }\n\n  .tb-execute-btn {\n    min-width: 0;\n  }\n}\n\n/* \u51CF\u5C11\u52A8\u6001\u6548\u679C\u65F6\u7684\u964D\u7EA7\uFF08base.css \u5DF2\u7EDF\u4E00\u515C\u5E95\uFF0C\u8FD9\u91CC\u8865\u9F50\u9875\u9762\u7EA7\u7EC6\u8282\uFF09 */\n@media (prefers-reduced-motion: reduce) {\n  .tb-page *,\n  .tb-page *::before,\n  .tb-page *::after {\n    animation-duration: 0.001ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.001ms !important;\n    scroll-behavior: auto !important;\n  }\n}\n\n/* =========================================================================\n   \u5B8C\u6574\u9700\u6C42\u6587\u6863\uFF08\u7ED3\u675F\u9875\uFF09/ \u6267\u884C\u4F4D\u7F6E\u9009\u62E9\u5F39\u5C42\n   ========================================================================= */\n.tb-doc-full {\n  margin: 18px 0 6px;\n  padding: 20px 22px 18px;\n  border: 1px solid var(--tb-line);\n  border-radius: 16px;\n  background: var(--tb-paper-soft);\n}\n\n.tb-doc-full-head {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 14px;\n  margin-bottom: 10px;\n}\n\n.tb-doc-full-title {\n  margin: 0;\n  font-size: 18px;\n  letter-spacing: 0.01em;\n  color: var(--tb-ink);\n}\n\n.tb-doc-full-state {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  color: var(--tb-ink-soft);\n}\n\n.tb-doc-full-body {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  max-height: 460px;\n  overflow-y: auto;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: #fff;\n  border: 1px solid rgba(33, 30, 26, 0.07);\n  scrollbar-width: thin;\n}\n\n.tb-doc-full-h {\n  margin: 12px 0 2px;\n  font-size: 15.5px;\n  color: var(--tb-ink);\n  letter-spacing: 0.01em;\n}\n\n.tb-doc-full-h4 {\n  margin: 8px 0 0;\n  font-size: 13.5px;\n  color: var(--tb-accent-ink);\n}\n\n.tb-doc-full-p,\n.tb-doc-full-num {\n  margin: 0;\n  font-size: 13.5px;\n  line-height: 1.8;\n  color: var(--tb-ink-body, #3c3731);\n}\n\n.tb-doc-full-list {\n  margin: 0;\n  padding-left: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.tb-doc-full-list li {\n  font-size: 13.5px;\n  line-height: 1.75;\n  color: var(--tb-ink-body, #3c3731);\n}\n\n.tb-doc-full-waiting,\n.tb-doc-full-note {\n  margin: 6px 0 0;\n  font-size: 12.5px;\n  color: var(--tb-ink-soft);\n}\n\n.tb-doc-full-error {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n  padding: 10px 12px;\n  border-radius: 10px;\n  background: rgba(176, 84, 62, 0.08);\n  color: #9c4a34;\n  font-size: 12.5px;\n}\n\n.tb-exec-dialog {\n  max-width: 520px;\n  width: min(520px, calc(100vw - 40px));\n}\n\n.tb-exec-options {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 12px 0 16px;\n  max-height: 46vh;\n  overflow-y: auto;\n  padding-right: 2px;\n}\n\n.tb-exec-option {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 10px 12px;\n  border: 1px solid var(--tb-line);\n  border-radius: 12px;\n  background: #fff;\n  cursor: pointer;\n  transition: border-color 140ms ease, background 140ms ease;\n}\n\n.tb-exec-option:hover {\n  border-color: rgba(176, 84, 62, 0.35);\n}\n\n.tb-exec-option.is-active {\n  border-color: var(--tb-accent);\n  background: rgba(176, 84, 62, 0.05);\n}\n\n.tb-exec-option input {\n  margin-top: 2px;\n  accent-color: var(--tb-accent);\n}\n\n.tb-exec-option-main {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.tb-exec-option-main strong {\n  font-size: 13.5px;\n  color: var(--tb-ink);\n  font-weight: 600;\n}\n\n.tb-exec-option-main span {\n  font-size: 12px;\n  color: var(--tb-ink-soft);\n  word-break: break-all;\n}\n\n.tb-exec-new {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px 12px 12px;\n  margin-top: -2px;\n  border-left: 2px solid rgba(176, 84, 62, 0.25);\n}\n\n.tb-exec-new label {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  font-size: 12px;\n  color: var(--tb-ink-soft);\n}\n\n.tb-exec-input {\n  width: 100%;\n  padding: 8px 10px;\n  border: 1px solid var(--tb-line);\n  border-radius: 9px;\n  background: #fff;\n  font-size: 13px;\n  color: var(--tb-ink);\n  outline: none;\n}\n\n.tb-exec-input:focus {\n  border-color: var(--tb-accent);\n}\n\n/* =========================================================================\n   AI \u56DE\u590D\u97F3\u8272\uFF08OmniVoice\uFF09\n   ========================================================================= */\n.tb-tool-text {\n  display: inline-flex;\n  align-items: center;\n  width: auto;\n  padding: 0 7px;\n  font-size: 11.5px;\n  line-height: 1;\n}\n\n.tb-voice-select {\n  max-width: 104px;\n  height: 27px;\n  padding: 0 4px;\n  border: 1px solid var(--tb-line);\n  border-radius: 8px;\n  background: transparent;\n  color: var(--tb-ink-soft);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n}\n\n.tb-voice-select:hover:not([disabled]) {\n  border-color: var(--tb-accent);\n  color: var(--tb-ink);\n}\n\n.tb-voice-select[disabled] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.tb-voice-modal {\n  position: fixed;\n  z-index: 80;\n}\n\n.tb-voice-dialog {\n  width: min(560px, 100%);\n  max-height: calc(100vh - 48px);\n  overflow-y: auto;\n}\n\n.tb-voice-list {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  max-height: 230px;\n  overflow-y: auto;\n  padding-right: 2px;\n  margin-top: 6px;\n}\n\n.tb-voice-item {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  padding: 7px 9px;\n  border: 1px solid var(--tb-line);\n  border-radius: 10px;\n  background: var(--tb-paper);\n}\n\n.tb-voice-item.is-selected {\n  border-color: rgba(180, 85, 45, 0.28);\n  background: var(--tb-accent-wash);\n}\n\n.tb-voice-item-main {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.tb-voice-item-label {\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--tb-ink);\n}\n\n.tb-voice-item-meta {\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--tb-ink-mute);\n  word-break: break-word;\n}\n\n.tb-voice-item-actions {\n  display: flex;\n  align-items: center;\n  flex: none;\n  gap: 5px;\n}\n\n.tb-voice-item-current {\n  font-size: 11px;\n  color: var(--tb-accent-ink);\n  white-space: nowrap;\n}\n\n.tb-mini-btn {\n  height: 24px;\n  padding: 0 8px;\n  border: 1px solid var(--tb-line);\n  border-radius: 7px;\n  background: var(--tb-paper);\n  color: var(--tb-ink-soft);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n  transition: border-color var(--tb-fast) ease, color var(--tb-fast) ease;\n}\n\n.tb-mini-btn:hover:not([disabled]) {\n  border-color: var(--tb-accent);\n  color: var(--tb-ink);\n}\n\n.tb-mini-btn.is-danger {\n  color: var(--tb-danger);\n}\n\n.tb-mini-btn[disabled] {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n.tb-voice-form {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 4px;\n  padding-top: 11px;\n  border-top: 1px dashed var(--tb-line);\n}\n\n.tb-voice-form-title {\n  margin: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--tb-ink);\n}\n\n.tb-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.tb-field > span {\n  font-size: 11.5px;\n  color: var(--tb-ink-mute);\n}\n\n.tb-field input,\n.tb-field textarea {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 7px 9px;\n  border: 1px solid var(--tb-line);\n  border-radius: 8px;\n  background: var(--tb-paper);\n  color: var(--tb-ink);\n  font: inherit;\n  font-size: 12.5px;\n  line-height: 1.5;\n  resize: vertical;\n}\n\n.tb-field input[type="file"] {\n  padding: 4px 6px;\n  font-size: 11.5px;\n}\n\n.tb-field input:focus,\n.tb-field textarea:focus {\n  outline: none;\n  border-color: var(--tb-accent);\n}\n\n.tb-field input[disabled],\n.tb-field textarea[disabled] {\n  opacity: 0.55;\n}\n\n.tb-voice-mode-switch {\n  display: flex;\n  gap: 5px;\n}\n\n.tb-mode-btn {\n  padding: 4px 10px;\n  border: 1px solid var(--tb-line);\n  border-radius: 999px;\n  background: transparent;\n  color: var(--tb-ink-soft);\n  font: inherit;\n  font-size: 11.5px;\n  cursor: pointer;\n}\n\n.tb-mode-btn.is-active {\n  border-color: transparent;\n  background: var(--tb-accent-soft);\n  color: var(--tb-accent-ink);\n}\n\n.tb-mode-btn[disabled] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.tb-voice-hint {\n  margin: 0;\n  color: var(--tb-ink-mute);\n  font-size: 11.5px;\n  line-height: 1.6;\n}\n\n.tb-voice-error {\n  margin: 0;\n  color: var(--tb-danger);\n  font-size: 12px;\n  line-height: 1.6;\n}\n\n.tb-voice-status {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  margin: 0;\n  color: var(--tb-ink-soft);\n  font-size: 12px;\n  line-height: 1.6;\n}\n\n/* ---------- \u8BED\u97F3\u6A21\u5F0F\u5361\u7247 / \u97F3\u8272\u8BD5\u542C\uFF08\u5FEB\u901F vs \u9AD8\u8D28\u611F\uFF09 ---------- */\n.tb-voice-modes {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n  margin-top: 10px;\n}\n\n.tb-voice-mode {\n  appearance: none;\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  padding: 10px 12px;\n  text-align: left;\n  border: 1px solid var(--tb-line);\n  border-radius: 12px;\n  background: var(--tb-paper);\n  color: var(--tb-ink);\n  font: inherit;\n  cursor: pointer;\n  transition: border-color var(--tb-fast) ease, background var(--tb-fast) ease, box-shadow var(--tb-fast) ease;\n}\n\n.tb-voice-mode:hover:not([disabled]) {\n  border-color: var(--tb-accent);\n}\n\n.tb-voice-mode.is-active {\n  border-color: rgba(180, 85, 45, 0.42);\n  background: var(--tb-accent-wash);\n  box-shadow: 0 0 0 2px rgba(180, 85, 45, 0.08);\n}\n\n.tb-voice-mode[disabled] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.tb-voice-mode-head {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex-wrap: wrap;\n}\n\n.tb-voice-mode-title {\n  font-size: 12.5px;\n  font-weight: 700;\n  color: var(--tb-ink);\n}\n\n.tb-voice-mode-tag {\n  font-size: 10px;\n  font-weight: 600;\n  padding: 1px 6px;\n  border-radius: 999px;\n  background: var(--tb-green-soft);\n  color: var(--tb-green);\n}\n\n.tb-voice-mode-check {\n  margin-left: auto;\n  font-size: 10.5px;\n  font-weight: 600;\n  color: var(--tb-accent-ink);\n  white-space: nowrap;\n}\n\n.tb-voice-mode-desc {\n  font-size: 11px;\n  line-height: 1.55;\n  color: var(--tb-ink-mute);\n}\n\n.tb-voice-play {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex: none;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  border: 1px solid var(--tb-line);\n  border-radius: 999px;\n  background: var(--tb-paper);\n  color: var(--tb-accent-ink);\n  cursor: pointer;\n  transition: border-color var(--tb-fast) ease, background var(--tb-fast) ease, transform var(--tb-fast) ease;\n}\n\n.tb-voice-play:hover:not([disabled]) {\n  border-color: var(--tb-accent);\n  background: var(--tb-accent-wash);\n}\n\n.tb-voice-play:active:not([disabled]) {\n  transform: scale(0.94);\n}\n\n.tb-voice-play[disabled] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.tb-voice-item-play {\n  appearance: none;\n  flex: 1 1 auto;\n  align-items: flex-start;\n  padding: 2px 4px;\n  border: none;\n  border-radius: 6px;\n  background: transparent;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n  transition: color var(--tb-fast) ease;\n}\n\n.tb-voice-item-play:hover:not([disabled]) .tb-voice-item-label {\n  color: var(--tb-accent-ink);\n}\n\n.tb-voice-item-play:disabled {\n  cursor: default;\n}\n\n.tb-voice-item.is-previewing {\n  border-color: rgba(180, 85, 45, 0.34);\n}\n\n.tb-voice-strip.is-synthesizing {\n  border-color: rgba(180, 85, 45, 0.26);\n  background: var(--tb-accent-wash);\n  color: var(--tb-accent-ink);\n}\n\n.tb-voice-strip.is-synthesizing .tb-voice-label {\n  color: var(--tb-accent-ink);\n}\n\n@media (max-width: 560px) {\n  .tb-voice-modes {\n    grid-template-columns: 1fr;\n  }\n}\n\n/* \u8BED\u97F3\u8BC6\u522B\u4E2D\uFF08\u957F\u5F55\u97F3\u8F6C\u5199\uFF09\uFF1A\u8F6C\u5199\u671F\u95F4\u6301\u7EED\u663E\u793A\u5DF2\u5F55\u65F6\u957F\u4E0E\u5DF2\u7B49\u5F85\u65F6\u95F4 */\n.tb-voice-strip.is-transcribing {\n  border-color: rgba(180, 85, 45, 0.26);\n  background: var(--tb-accent-wash);\n  color: var(--tb-accent-ink);\n}\n\n.tb-voice-strip.is-transcribing .tb-voice-label {\n  color: var(--tb-accent-ink);\n  flex: 0 0 auto;\n}\n\n.tb-voice-strip.is-transcribing .tb-voice-detail {\n  white-space: normal;\n  line-height: 1.45;\n}\n\n.tb-mic.is-transcribing {\n  border-color: var(--tb-line-strong);\n  background: var(--tb-paper-warm);\n  color: var(--tb-accent-ink);\n}\n';

// task-brief/src/client/host-api.js
var API_PATH = "task-interview/api/";
function baseUrl() {
  const href = typeof document !== "undefined" && document.baseURI ? document.baseURI : "http://127.0.0.1:3080/";
  return new URL(API_PATH, href).href;
}
function endpoint(name) {
  return new URL(name, baseUrl()).href;
}
async function postJson(name, body, signal) {
  const response = await fetch(endpoint(name), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body ?? {}),
    signal
  });
  const text = await response.text();
  let payload;
  try {
    payload = text.length > 0 ? JSON.parse(text) : {};
  } catch {
    throw new ApiError("bad-response", `\u670D\u52A1\u8FD4\u56DE\u4E86\u65E0\u6CD5\u89E3\u6790\u7684\u5185\u5BB9\uFF08HTTP ${response.status}\uFF09`, false);
  }
  if (!response.ok || payload.ok === false) {
    throw new ApiError(payload.code ?? "http-error", payload.message ?? `\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${response.status}\uFF09`, payload.retryable !== false);
  }
  return payload;
}
var ApiError = class extends Error {
  constructor(code, message, retryable) {
    super(message);
    this.name = "ApiError";
    this.code = code;
    this.retryable = retryable !== false;
  }
};
async function postStream(name, body, options = {}) {
  const { signal, onEvent } = options;
  const response = await fetch(endpoint(name), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body ?? {}),
    signal
  });
  if (!response.ok || response.headers.get("content-type")?.includes("application/json")) {
    const text = await response.text();
    let payload = {};
    try {
      payload = text.length > 0 ? JSON.parse(text) : {};
    } catch {
      payload = {};
    }
    throw new ApiError(payload.code ?? "http-error", payload.message ?? `\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${response.status}\uFF09`, payload.retryable !== false);
  }
  if (response.body === null) throw new ApiError("bad-response", "\u670D\u52A1\u6CA1\u6709\u8FD4\u56DE\u6570\u636E\u6D41", true);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let failure = null;
  for (; ; ) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let boundary = buffer.indexOf("\n\n");
    while (boundary !== -1) {
      const frame = buffer.slice(0, boundary);
      buffer = buffer.slice(boundary + 2);
      for (const line of frame.split("\n")) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data.length === 0) continue;
        let event;
        try {
          event = JSON.parse(data);
        } catch {
          continue;
        }
        if (event.type === "error" && failure === null) {
          failure = new ApiError(event.code ?? "stream-error", event.message ?? "\u670D\u52A1\u51FA\u9519", event.retryable !== false);
        }
        if (onEvent) onEvent(event);
        if (event.type === "error") {
          try {
            await reader.cancel();
          } catch {
          }
          throw failure;
        }
      }
      boundary = buffer.indexOf("\n\n");
    }
  }
  if (failure !== null) throw failure;
}
function createInterviewApi() {
  return {
    /** Start a new interview. @param {{ durationSec: number }} request */
    startInterview(request, signal) {
      return postJson("start", request, signal);
    },
    /** Send one user turn. */
    chat(request, options) {
      return postStream("chat", request, options);
    },
    /** Ask for the conclusion document (only allowed once the duration elapsed). */
    conclude(request, options) {
      return postStream("conclude", request, options);
    },
    /** Generate the full requirement Markdown document from the interview. */
    document(request, options) {
      return postStream("document", request, options);
    },
    /** End the interview at the user's request. */
    endInterview(request, signal) {
      return postJson("end", request, signal);
    },
    /** Read one interview snapshot (reconnect / reload support). */
    getSnapshot(interviewIdOrRequest, signal) {
      const request = interviewIdOrRequest && typeof interviewIdOrRequest === "object" ? interviewIdOrRequest : { interviewId: interviewIdOrRequest };
      return postJson("state", request, signal);
    },
    /** Read the latest interview of a DSH conversation. */
    getSnapshotForSession(sessionId, signal) {
      return postJson("state", { sessionId }, signal);
    },
    /** Remember that this round's brief was sent back to the conversation. */
    markDelivered(request, signal) {
      return postJson("delivered", request, signal);
    },
    /** Create a project directory on the Host (native picker has no browse capability). */
    createProjectDir(request, signal) {
      return postJson("project/create", request, signal);
    },
    /** Host home directory, used as the default parent for a new project. */
    home(signal) {
      return postJson("home", {}, signal);
    },
    /** Diagnostic health probe. */
    health(signal) {
      return postJson("health", {}, signal);
    }
  };
}

// task-brief/src/client/executor.js
var FIELD_LABELS = {
  title: "\u4EFB\u52A1\u540D",
  summary: "\u9700\u6C42\u6982\u8FF0",
  background: "\u80CC\u666F\u4E0E\u73B0\u72B6",
  goals: "\u76EE\u6807\u4E0E\u6210\u529F\u6807\u51C6",
  audience: "\u4F7F\u7528\u5BF9\u8C61\u4E0E\u573A\u666F",
  deliverables: "\u4EA4\u4ED8\u7269",
  scope: "\u8303\u56F4\u4E0E\u4E0D\u505A\u4EC0\u4E48",
  workflow: "\u5173\u952E\u6D41\u7A0B",
  dataSources: "\u6570\u636E\u4E0E\u7CFB\u7EDF",
  constraints: "\u7EA6\u675F\u6761\u4EF6",
  qualityBar: "\u8D28\u91CF\u4E0E\u9A8C\u6536",
  materials: "\u5DF2\u6709\u6750\u6599",
  timeline: "\u65F6\u95F4\u8981\u6C42",
  assumptions: "\u9ED8\u8BA4\u5047\u8BBE\uFF08\u4E0B\u6E38\u81EA\u4E3B\u51B3\u5B9A\uFF09",
  risks: "\u98CE\u9669\u4E0E\u4F9D\u8D56",
  openQuestions: "\u5F85\u786E\u8BA4\u95EE\u9898",
  nextActions: "\u6267\u884C\u9879"
};
function asText(value) {
  if (typeof value === "string") return value.trim();
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string" && item.trim().length > 0).map((item) => item.trim());
  return "";
}
function formatTranscript(transcript) {
  if (!Array.isArray(transcript)) return "";
  return transcript.filter((message) => message && typeof message.text === "string" && message.text.trim().length > 0).map((message) => `**${message.role === "assistant" ? "\u8BBF\u8C08\u5458" : "\u7528\u6237"}**\uFF1A${message.text.trim()}`).join("\n\n");
}
function deriveTitle(brief, document2, transcript) {
  const direct = asText(brief && brief.title);
  if (direct.length > 0) return direct;
  if (typeof document2 === "string") {
    const first = document2.match(/^#{1,3}\s+(.+)$/m);
    if (first) {
      const cleaned = first[1].replace(/[·•].*$/, "").trim();
      if (cleaned.length > 0) return cleaned.slice(0, 40);
    }
  }
  if (Array.isArray(transcript)) {
    const firstUser = transcript.find((message) => message && message.role === "user" && typeof message.text === "string" && message.text.trim().length > 0);
    if (firstUser) {
      const text = firstUser.text.trim().replace(/\s+/g, " ").slice(0, 24);
      if (text.length > 0) return text;
    }
  }
  return "\u4EFB\u52A1\u9700\u6C42";
}
function briefToMarkdown(brief, transcript, document2) {
  const source = brief ?? {};
  const title = deriveTitle(source, document2, transcript);
  const generated = typeof document2 === "string" ? document2.trim() : "";
  if (generated.length > 0) {
    const transcriptText2 = formatTranscript(transcript);
    return `# ${title}

> \u7531\u300C\u4EFB\u52A1\u5E03\u7F6E\u300D\u8BED\u97F3\u9700\u6C42\u8BBF\u8C08\u6574\u7406 \xB7 ${(/* @__PURE__ */ new Date()).toLocaleString("zh-CN")}

${generated}
${transcriptText2 ? `
---

## \u9644\uFF1A\u8BBF\u8C08\u8BB0\u5F55

${transcriptText2}
` : ""}`;
  }
  const lines = [];
  lines.push(`# ${title}`, "");
  lines.push(`> \u7531\u300C\u4EFB\u52A1\u5E03\u7F6E\u300D\u8BED\u97F3\u9700\u6C42\u8BBF\u8C08\u6574\u7406 \xB7 ${(/* @__PURE__ */ new Date()).toLocaleString("zh-CN")}`, "");
  for (const [key, label] of Object.entries(FIELD_LABELS)) {
    if (key === "title") continue;
    const value = asText(source[key]);
    if (Array.isArray(value)) {
      if (value.length === 0) continue;
      lines.push(`## ${label}`, "");
      for (const item of value) lines.push(`- ${item}`);
      lines.push("");
    } else if (typeof value === "string" && value.length > 0) {
      lines.push(`## ${label}`, "", value, "");
    }
  }
  const transcriptText = formatTranscript(transcript);
  if (transcriptText) {
    lines.push("---", "", "## \u8BBF\u8C08\u8BB0\u5F55", "", transcriptText, "");
  }
  return lines.join("\n");
}
function slugify(title) {
  const fallback = "\u4EFB\u52A1\u9700\u6C42";
  const base = (typeof title === "string" && title.trim().length > 0 ? title : fallback).replace(/[\\/:*?"<>|\n\r]/g, " ").replace(/\s+/g, "-").slice(0, 40);
  return `${base || fallback}-\u9700\u6C42.md`;
}
function buildRequirementBody(brief, document2) {
  const source = brief ?? {};
  const title = deriveTitle(source, document2);
  const generated = typeof document2 === "string" ? document2.trim() : "";
  const sections = [];
  const section = (label, value) => {
    const text = asText(value);
    if (Array.isArray(text)) {
      if (text.length === 0) return;
      sections.push(`### ${label}`, ...text.map((item) => `- ${item}`), "");
    } else if (typeof text === "string" && text.length > 0) {
      sections.push(`### ${label}`, "", text, "");
    }
  };
  if (generated.length === 0) {
    section("\u9700\u6C42\u6982\u8FF0", source.summary);
    section("\u80CC\u666F\u4E0E\u73B0\u72B6", source.background);
    section("\u76EE\u6807\u4E0E\u6210\u529F\u6807\u51C6", source.goals);
    section("\u4F7F\u7528\u5BF9\u8C61\u4E0E\u573A\u666F", source.audience);
    section("\u4EA4\u4ED8\u7269", source.deliverables);
    section("\u8303\u56F4\u4E0E\u4E0D\u505A\u4EC0\u4E48", source.scope);
    section("\u5173\u952E\u6D41\u7A0B", source.workflow);
    section("\u6570\u636E\u4E0E\u7CFB\u7EDF", source.dataSources);
    section("\u7EA6\u675F\u6761\u4EF6", source.constraints);
    section("\u8D28\u91CF\u4E0E\u9A8C\u6536", source.qualityBar);
    section("\u5DF2\u6709\u6750\u6599", source.materials);
    section("\u65F6\u95F4\u8981\u6C42", source.timeline);
    section("\u9ED8\u8BA4\u5047\u8BBE\uFF08\u4E0B\u6E38\u81EA\u4E3B\u51B3\u5B9A\uFF09", source.assumptions);
    section("\u98CE\u9669\u4E0E\u4F9D\u8D56", source.risks);
    section("\u5F85\u786E\u8BA4\u4E8B\u9879", source.openQuestions);
  }
  const actions = asText(source.nextActions);
  const checklist = Array.isArray(actions) && actions.length > 0 ? [...actions] : [];
  if (checklist.length === 0 && generated.length === 0) {
    const deliverables = asText(source.deliverables);
    if (Array.isArray(deliverables)) for (const item of deliverables) checklist.push(`\u5B8C\u6210\uFF1A${item}`);
  }
  const body = generated.length > 0 ? `\u4EE5\u4E0B\u662F\u672C\u6B21\u4EFB\u52A1\u7684\u9700\u6C42\u6587\u6863\uFF08\u7531\u8BED\u97F3\u9700\u6C42\u8BBF\u8C08\u6574\u7406\uFF09\uFF1A

${generated}` : sections.join("\n");
  return { title, body, checklist };
}
function renderRequirement(title, body, checklist) {
  return `## \u4EFB\u52A1\uFF1A${title}

${body}
${checklist.length > 0 ? `
### \u6267\u884C\u9879\uFF08\u9010\u9879\u5B8C\u6210\uFF09

${checklist.map((item, index) => `${index + 1}. ${item}`).join("\n")}
` : ""}`;
}
function briefToExecutionPrompt(brief, document2) {
  const { title, body, checklist } = buildRequirementBody(brief, document2);
  return `\u8FD9\u662F\u4E00\u4EFD\u7531\u7528\u6237\u901A\u8FC7\u8BED\u97F3\u9700\u6C42\u8BBF\u8C08\u786E\u8BA4\u7684\u4EFB\u52A1\u9700\u6C42\uFF0C\u8BF7\u76F4\u63A5\u5F00\u59CB\u6267\u884C\u3002

${renderRequirement(title, body, checklist)}
## \u6267\u884C\u8981\u6C42

1. \u5148\u7528 todo_write \u628A\u9700\u6C42\u62C6\u6210\u4EFB\u52A1\u6E05\u5355\uFF08\u9010\u9879\u4E00\u6761\uFF0C\u6807\u6CE8\u5148\u540E\u987A\u5E8F\uFF09\u3002
2. \u4ECE\u7B2C\u4E00\u9879\u5F00\u59CB\u9010\u9879\u6267\u884C\uFF1B\u6BCF\u5B8C\u6210\u4E00\u9879\u5C31\u66F4\u65B0\u4EFB\u52A1\u6E05\u5355\u5E76\u7B80\u8981\u8BF4\u660E\u7ED3\u679C\uFF0C\u4E0D\u8981\u4E00\u6B21\u6027\u7A7A\u8C08\u65B9\u6848\u3002
3. \u9700\u6C42\u91CC\u300C\u9ED8\u8BA4\u5047\u8BBE\u300D\u89C6\u4E3A\u5DF2\u786E\u8BA4\uFF1A\u6309\u5047\u8BBE\u76F4\u63A5\u505A\uFF0C\u4E0D\u9700\u8981\u56DE\u6765\u786E\u8BA4\uFF1B\u9700\u8981\u7528\u6237\u62CD\u677F\u4E14\u4F1A\u963B\u585E\u7684\uFF0C\u4E00\u6B21\u53EA\u95EE\u5173\u952E\u7684\u4E00\u4E2A\u95EE\u9898\u3002
4. \u5168\u90E8\u5B8C\u6210\u540E\uFF0C\u7ED9\u51FA\u7ED3\u679C\u6E05\u5355\uFF1A\u5B8C\u6210\u4E86\u4EC0\u4E48\u3001\u4EA7\u7269\u5728\u54EA\u91CC\u3001\u8FD8\u5269\u4EC0\u4E48\u3002
`;
}
function briefToFollowUpPrompt(brief, document2) {
  const { title, body, checklist } = buildRequirementBody(brief, document2);
  return `\u8BF7\u7EE7\u7EED\u5904\u7406\u5F53\u524D\u5BF9\u8BDD\u91CC\u7684\u4EFB\u52A1\u3002\u7528\u6237\u521A\u521A\u901A\u8FC7\u8BED\u97F3\u8BBF\u8C08\u5BF9\u73B0\u6709\u7ED3\u679C\u63D0\u51FA\u4E86\u8C03\u6574\uFF1A\u8FD9\u662F\u5728\u5DF2\u7ECF\u5B8C\u6210\u7684\u5DE5\u4F5C\u57FA\u7840\u4E0A\u7684\u540E\u7EED\u4FEE\u6539\uFF0C\u4E0D\u662F\u4ECE\u96F6\u91CD\u505A\u3002

${renderRequirement(`\u672C\u8F6E\u8C03\u6574\uFF1A${title}`, body, checklist)}
## \u672C\u8F6E\u8C03\u6574\u8981\u6C42

1. \u5148\u7ED3\u5408\u5F53\u524D\u5BF9\u8BDD\u548C\u5DF2\u6709\u4EA7\u7269\uFF0C\u786E\u8BA4\u8FD9\u6B21\u8981\u6539\u7684\u8303\u56F4\uFF1B\u5DF2\u7ECF\u6B63\u786E\u7684\u90E8\u5206\u4FDD\u6301\u4E0D\u52A8\uFF0C\u4E0D\u8981\u6574\u4F53\u91CD\u5199\u3002
2. \u53EA\u4FEE\u6539\u4E0E\u672C\u6B21\u8C03\u6574\u6709\u5173\u7684\u5185\u5BB9\uFF0C\u5E76\u8865\u505A\u5FC5\u8981\u7684\u9A8C\u8BC1\uFF1B\u6709\u4F9D\u8D56\u7684\u5730\u65B9\u4E00\u8D77\u5904\u7406\u3002
3. \u5982\u679C\u9700\u6C42\u91CC\u8FD8\u6709\u300C\u5F85\u786E\u8BA4\u4E8B\u9879\u300D\u4F1A\u5F71\u54CD\u6267\u884C\uFF0C\u4E00\u6B21\u53EA\u95EE\u6700\u5173\u952E\u7684\u4E00\u4E2A\uFF1B\u300C\u9ED8\u8BA4\u5047\u8BBE\u300D\u76F4\u63A5\u91C7\u7528\uFF0C\u4E0D\u5FC5\u56DE\u6765\u786E\u8BA4\u3002
4. \u5B8C\u6210\u540E\u8BF4\u660E\uFF1A\u8FD9\u6B21\u6539\u4E86\u4EC0\u4E48\u3001\u4EA7\u7269\u5728\u54EA\u91CC\u3001\u9A8C\u8BC1\u7ED3\u679C\u5982\u4F55\u3001\u8FD8\u5269\u4EC0\u4E48\u3002
`;
}
function textFromMessage(message) {
  if (!message || typeof message !== "object") return "";
  if (typeof message.text === "string") return message.text.trim();
  const fromBlocks = (content) => {
    if (typeof content === "string") return content.trim();
    if (!Array.isArray(content)) return "";
    return content.filter((block) => block && block.type === "text" && typeof block.text === "string").map((block) => block.text).join("\n").trim();
  };
  if (Array.isArray(message.content)) return fromBlocks(message.content);
  if (message.content && typeof message.content === "object") return fromBlocks(message.content.content);
  return "";
}
function downloadText(filename, text) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  window.setTimeout(() => {
    anchor.remove();
    URL.revokeObjectURL(url);
  }, 1e3);
}
function createExecutor(ctx) {
  const api = createInterviewApi();
  const service = (name) => {
    try {
      return ctx.get(name);
    } catch {
      return void 0;
    }
  };
  const uiWorkspaceOf = () => service("uiWorkspace") ?? (ctx && ctx.uiWorkspace);
  return {
    /**
     * Stream-generate the full requirement document for an interview.
     * @returns {Promise<{ markdown: string }>}
     */
    async generateDocument(interviewId, options = {}) {
      if (!interviewId) throw new Error("\u8BBF\u8C08\u5DF2\u5931\u6548\uFF0C\u65E0\u6CD5\u751F\u6210\u6587\u6863");
      let markdown = "";
      await api.document({ interviewId, refresh: options.refresh === true }, {
        signal: options.signal,
        onEvent(event) {
          if (event && event.type === "delta" && typeof event.text === "string") {
            markdown += event.text;
            if (typeof options.onDelta === "function") options.onDelta(event.text);
          } else if (event && event.type === "done" && typeof event.markdown === "string") {
            markdown = event.markdown;
          }
        }
      });
      return { markdown };
    },
    /** Download the brief as Markdown; returns the file name. */
    exportMarkdown(brief, transcript, document2) {
      const filename = slugify(brief && brief.title);
      downloadText(filename, briefToMarkdown(brief, transcript, document2));
      return filename;
    },
    /**
     * Read the recent conversation so the interviewer can ask about adjustments
     * against what was actually done. Returns recent user/assistant text only.
     * @returns {Promise<{text: string, messageCount: number, hasMore: boolean, truncated: boolean}>}
     */
    async collectSessionContext(sessionId, options = {}) {
      if (!sessionId) throw new Error("\u5F53\u524D\u5BF9\u8BDD\u4E0D\u5B58\u5728\uFF0C\u65E0\u6CD5\u8BFB\u53D6\u4E0A\u4E0B\u6587");
      const sessions = service("sessions");
      if (!sessions || typeof sessions.using !== "function") {
        throw new Error("\u4F1A\u8BDD\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      }
      const maxChars = Math.max(1e3, Math.min(4e4, Number(options.maxChars) || 18e3));
      let snapshot = null;
      await sessions.using(sessionId, { source: "task-interview-context" }, async (reference) => {
        const eventSource = reference.binding && reference.binding.eventSource;
        if (eventSource && typeof eventSource.getSnapshot === "function") {
          snapshot = await eventSource.getSnapshot();
        }
      });
      if (!snapshot) return { text: "", messageCount: 0, hasMore: false, truncated: false };
      const messages = [];
      const entries = Array.isArray(snapshot.entries) ? snapshot.entries : [];
      for (const entry of entries) {
        if (!entry || entry.type !== "event" || !entry.event) continue;
        const event = entry.event;
        const data = event.data && typeof event.data === "object" ? event.data : {};
        const message = data.message && typeof data.message === "object" ? data.message : data;
        if (event.type === "user/message") {
          const sourceKind = message.source && message.source.kind;
          if (typeof sourceKind === "string" && sourceKind !== "user") continue;
          const text2 = textFromMessage(message);
          if (!text2) continue;
          if (text2.startsWith("\u8BF7\u7EE7\u7EED\u5904\u7406\u5F53\u524D\u5BF9\u8BDD\u91CC\u7684\u4EFB\u52A1\u3002\u7528\u6237\u521A\u521A\u901A\u8FC7\u8BED\u97F3\u8BBF\u8C08")) continue;
          messages.push({ role: "\u7528\u6237", text: text2 });
        } else if (event.type === "assistant/message") {
          const text2 = textFromMessage(message);
          if (text2) messages.push({ role: "\u52A9\u624B", text: text2 });
        }
      }
      const selected = [];
      let remaining = maxChars;
      let truncated = false;
      for (let index = messages.length - 1; index >= 0; index -= 1) {
        const item = messages[index];
        const prefix = `${item.role}\uFF1A`;
        const budget = remaining - prefix.length - 2;
        if (budget <= 0) {
          truncated = true;
          break;
        }
        let body = item.text;
        if (body.length > Math.min(6e3, budget)) {
          body = body.slice(0, Math.min(6e3, budget)).trimEnd();
          truncated = true;
        }
        selected.unshift(`${prefix}${body}`);
        remaining -= prefix.length + body.length + 2;
      }
      const more = snapshot.hasMore === true;
      let text = selected.join("\n\n");
      if (more || truncated) {
        const note = more ? "\uFF08\u5F53\u524D\u5BF9\u8BDD\u53EA\u8BFB\u53D6\u4E86\u6700\u8FD1\u4E00\u90E8\u5206\uFF0C\u66F4\u65E9\u7684\u5185\u5BB9\u6CA1\u6709\u5C55\u5F00\u3002\uFF09" : "\uFF08\u4E0A\u4E0B\u6587\u8FC7\u957F\uFF0C\u53EA\u4FDD\u7559\u4E86\u6700\u8FD1\u7684\u5185\u5BB9\u3002\uFF09";
        text = `${text ? `${text}

` : ""}${note}`;
      }
      return { text, messageCount: messages.length, hasMore: more, truncated };
    },
    /** Host workspaces available as execution locations. */
    async listWorkspaces() {
      const workspaces = service("workspaces");
      const list = workspaces && workspaces.list;
      if (!list || typeof list.getSnapshot !== "function") return [];
      const snapshot = list.getSnapshot();
      const items = Array.isArray(snapshot && snapshot.items) ? snapshot.items : [];
      return items.map((item) => ({ workspaceId: item.workspaceId, title: item.title, path: item.path }));
    },
    /** Host home directory (default parent for a new project). */
    async getHomeDirectory() {
      const uiWorkspace = uiWorkspaceOf();
      if (uiWorkspace && typeof uiWorkspace.listDirectory === "function") {
        try {
          const listing = await uiWorkspace.listDirectory();
          const home = listing && (listing.home || listing.path) || "";
          if (home) return home;
        } catch {
        }
      }
      try {
        const payload = await api.home();
        return payload && typeof payload.home === "string" && payload.home || "";
      } catch {
        return "";
      }
    },
    /** Create a directory + register it as a workspace (new project). */
    async createProject(input = {}) {
      const parentPath = String(input.parentPath || "").trim().replace(/[\\/]+$/, "");
      const name = String(input.name || "").trim().replace(/^[\\/]+/, "");
      if (!parentPath) throw new Error("\u8BF7\u586B\u5199\u9879\u76EE\u6240\u5728\u76EE\u5F55");
      if (!name) throw new Error("\u8BF7\u586B\u5199\u9879\u76EE\u540D");
      if (/[\\/]/.test(name)) throw new Error("\u9879\u76EE\u540D\u4E0D\u80FD\u5305\u542B\u8DEF\u5F84\u5206\u9694\u7B26");
      let resolved = "";
      const uiWorkspace = uiWorkspaceOf();
      if (uiWorkspace && typeof uiWorkspace.createDirectory === "function") {
        try {
          const created = await uiWorkspace.createDirectory(parentPath, name);
          if (typeof created === "string" && created.length > 0) resolved = created;
        } catch {
        }
      }
      if (!resolved) {
        const payload = await api.createProjectDir({ parentPath, name });
        resolved = payload && typeof payload.path === "string" ? payload.path : "";
      }
      if (!resolved) throw new Error("\u521B\u5EFA\u9879\u76EE\u76EE\u5F55\u5931\u8D25\uFF0C\u8BF7\u6362\u4E2A\u76EE\u5F55\u540D\u91CD\u8BD5");
      const workspaces = service("workspaces");
      if (!workspaces || typeof workspaces.create !== "function") throw new Error("\u5DE5\u4F5C\u533A\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA");
      const workspace = await workspaces.create({ path: resolved });
      const workspaceId = workspace && (workspace.workspaceId ?? workspace.id);
      if (!workspaceId) throw new Error("\u9879\u76EE\u5DF2\u521B\u5EFA\uFF0C\u4F46\u6CA1\u6709\u62FF\u5230\u5DE5\u4F5C\u533A\u6807\u8BC6");
      return { workspaceId, path: resolved };
    },
    /**
     * Send an adjusted brief back into the conversation that is already on
     * screen, then keep the user there. Nothing is created or navigated to.
     * @returns {Promise<{ sessionId: string, sent: true }>}
     */
    async executeFollowUp(brief, options = {}) {
      const sessionId = options.sessionId;
      if (!sessionId) throw new Error("\u5F53\u524D\u5BF9\u8BDD\u4E0D\u5B58\u5728\uFF0C\u65E0\u6CD5\u53D1\u9001\u540E\u7EED\u5B89\u6392");
      const sessions = service("sessions");
      if (!sessions || typeof sessions.using !== "function") {
        throw new Error("\u4F1A\u8BDD\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      }
      const prompt = briefToFollowUpPrompt(brief, options.document);
      await sessions.using(sessionId, { source: "task-interview-followup" }, async (reference) => {
        const result = await reference.binding.session.prompt(
          [{ type: "text", text: prompt }],
          "queue",
          options.signal
        );
        if (result && result.ok === false) {
          throw new Error(result.error && result.error.message ? result.error.message : "\u53D1\u9001\u540E\u7EED\u5B89\u6392\u5931\u8D25");
        }
      });
      return { sessionId, sent: true };
    },
    /**
     * Create a Session in the chosen workspace (default workspace when omitted),
     * instruct it to execute the requirement, and reveal it.
     * @returns {Promise<{ sessionId: string }>}
     */
    async executeBrief(brief, transcript, options = {}) {
      const sessions = service("sessions");
      if (!sessions || typeof sessions.create !== "function") throw new Error("\u4F1A\u8BDD\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      const prompt = briefToExecutionPrompt(brief, options.document);
      const createOptions = {};
      if (options.workspaceId) createOptions.workspaceId = options.workspaceId;
      const sessionId = await sessions.create(createOptions);
      await sessions.using(sessionId, { source: "task-interview" }, async (reference) => {
        await reference.binding.session.prompt([{ type: "text", text: prompt }], "queue");
      });
      const layout = service("layout");
      if (layout && typeof layout.selectPanel === "function") layout.selectPanel(null);
      const uiWorkspace = uiWorkspaceOf();
      if (uiWorkspace && typeof uiWorkspace.openSession === "function") {
        try {
          uiWorkspace.openSession(sessionId);
        } catch (error) {
          console.warn("[task-interview] openSession failed:", error);
        }
      }
      return { sessionId };
    }
  };
}

// task-brief/src/client/voice.jsx
var TTS_STORAGE_KEY = "task-brief:tts";
var PREPARE_POLL_INTERVAL_MS = 600;
var PREPARE_POLL_MAX_TICKS = 1200;
var LEVEL_INTERVAL_MS = 80;
var SPEECH_WATCHDOG_MS = 6e3;
var SPEECH_INJECT_TIMEOUT_MS = 6e3;
var DEFAULT_MAX_DURATION_SECONDS = 600;
var MIN_MAX_DURATION_SECONDS = 5;
var MAX_MAX_DURATION_SECONDS = 600;
var TRANSCRIPT_CHAR_LIMIT = 8e3;
var HOST_ASR_TRANSCRIBE = "task-interview/api/transcribe";
var HOST_ASR_PREWARM = "task-interview/api/asr/prewarm";
var HOST_ASR_MAX_WAV_BYTES = 24 * 1024 * 1024;
var HOST_TTS = "task-interview/api/tts";
var HOST_TTS_JOB_STATUS = "task-interview/api/tts/job/status";
var HOST_TTS_JOB_AUDIO = "task-interview/api/tts/job/audio";
var HOST_TTS_MODE = "task-interview/api/tts/mode";
var HOST_TTS_VOICE_PREVIEW = "task-interview/api/tts/voice/preview";
var HOST_TTS_VOICE_PREVIEW_STATUS = "task-interview/api/tts/voice/preview/status";
var HOST_TTS_VOICE_PREVIEW_AUDIO = "task-interview/api/tts/voice/preview/audio";
var TTS_JOB_POLL_MS = 700;
var TTS_JOB_WAIT_MAX_MS = 24e4;
var TTS_PREVIEW_POLL_MS = 900;
var TTS_PREVIEW_WAIT_MAX_MS = 24e4;
var LANGUAGE_VALUES = { zh: "zh", en: "en", auto: "auto" };
var LANGUAGE_PREFERENCE = ["zh", "en", "auto"];
var TRANSIENT_PREPARATION_PHASES = /* @__PURE__ */ new Set([
  "unprepared",
  "checking",
  "downloading",
  "loading",
  "waking",
  "cancelling"
]);
function clampNumber(value, min, max) {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
function readStoredValue(key) {
  try {
    if (typeof localStorage === "undefined" || !localStorage) return null;
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function writeStoredValue(key, value) {
  try {
    if (typeof localStorage === "undefined" || !localStorage) return;
    localStorage.setItem(key, value);
  } catch {
  }
}
function isAbortError(error) {
  return Boolean(error) && (error.name === "AbortError" || error.code === "ABORT_ERR");
}
function waitFor(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
var RECORDING_SAMPLE_RATE = 16e3;
function encodeWave(samples) {
  const bytesPerSample = 2;
  const dataLength = samples.length * bytesPerSample;
  const view = new DataView(new ArrayBuffer(44 + dataLength));
  const writeAscii = (offset, text) => {
    for (let index = 0; index < text.length; index += 1) view.setUint8(offset + index, text.charCodeAt(index));
  };
  writeAscii(0, "RIFF");
  view.setUint32(4, 36 + dataLength, true);
  writeAscii(8, "WAVE");
  writeAscii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, RECORDING_SAMPLE_RATE, true);
  view.setUint32(28, RECORDING_SAMPLE_RATE * bytesPerSample, true);
  view.setUint16(32, bytesPerSample, true);
  view.setUint16(34, 8 * bytesPerSample, true);
  writeAscii(36, "data");
  view.setUint32(40, dataLength, true);
  for (let index = 0; index < samples.length; index += 1) {
    const value = Math.max(-1, Math.min(1, samples[index]));
    view.setInt16(44 + index * bytesPerSample, Math.round(value * (value < 0 ? 32768 : 32767)), true);
  }
  return new Uint8Array(view.buffer);
}
function audioBase64(bytes) {
  let text = "";
  for (let index = 0; index < bytes.length; index += 8192) {
    text += String.fromCharCode(...bytes.subarray(index, index + 8192));
  }
  return btoa(text);
}
function hostApiUrl(path) {
  return new URL(path, `${location.origin}/`).href;
}
async function postHostJson(path, payload, signal) {
  const response = await fetch(hostApiUrl(path), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    signal
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }
  if (!response.ok || !data || data.ok !== true) {
    const error = new Error(data && data.message || `\u8BED\u97F3\u8BC6\u522B\u8BF7\u6C42\u5931\u8D25\uFF08HTTP ${response.status}\uFF09`);
    if (data && typeof data.code === "string") error.code = data.code;
    throw error;
  }
  return data;
}
var RecordingError = class extends Error {
  constructor(kind) {
    super(kind);
    this.name = "RecordingError";
    this.kind = kind;
  }
};
function abortIfCancelled(signal) {
  if (signal && signal.aborted) throw new RecordingError("cancelled");
}
var Recording = class {
  constructor() {
    this.stream = null;
    this.recorder = null;
    this.context = null;
    this.analyser = null;
    this.samples = new Float32Array(256);
    this.chunks = [];
    this.lifetime = new AbortController();
    this.releasePromise = null;
    this.stopPromise = null;
    this.disposed = false;
  }
  get mimeType() {
    return this.recorder && typeof this.recorder.mimeType === "string" ? this.recorder.mimeType : "";
  }
  async preview(onInterrupted) {
    abortIfCancelled(this.lifetime.signal);
    if (typeof navigator === "undefined" || !navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== "function") {
      throw new RecordingError("unavailable");
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, channelCount: 1 },
        video: false
      });
      abortIfCancelled(this.lifetime.signal);
    } catch (error) {
      if (isAbortError(error)) throw new RecordingError("cancelled");
      if (error && (error.name === "NotAllowedError" || error.name === "SecurityError")) {
        throw new RecordingError("permission");
      }
      if (error && (error.name === "NotFoundError" || error.name === "OverconstrainedError")) {
        throw new RecordingError("deviceMissing");
      }
      throw new RecordingError("unavailable");
    }
    this.stream = stream;
    const AudioCtor = typeof window !== "undefined" ? window.AudioContext || window.webkitAudioContext : void 0;
    if (!AudioCtor) {
      this.stopTracks();
      throw new RecordingError("unavailable");
    }
    this.context = new AudioCtor();
    this.analyser = this.context.createAnalyser();
    this.analyser.fftSize = 256;
    this.context.createMediaStreamSource(stream).connect(this.analyser);
    for (const track of stream.getTracks()) {
      track.addEventListener("ended", () => {
        if (this.disposed || this.releasePromise) return;
        if (onInterrupted) onInterrupted();
      });
    }
  }
  async start(onInterrupted) {
    abortIfCancelled(this.lifetime.signal);
    if (typeof MediaRecorder === "undefined") throw new RecordingError("unavailable");
    await this.preview(onInterrupted);
    abortIfCancelled(this.lifetime.signal);
    const recorder = new MediaRecorder(this.stream);
    this.recorder = recorder;
    recorder.ondataavailable = (event) => {
      if (this.lifetime.signal.aborted) return;
      if (event.data && event.data.size > 0) this.chunks.push(event.data);
    };
    recorder.onerror = () => {
      if (onInterrupted) onInterrupted();
    };
    try {
      recorder.start();
    } catch (error) {
      if (onInterrupted) onInterrupted();
      throw isAbortError(error) ? new RecordingError("cancelled") : new RecordingError("unavailable");
    }
  }
  /** Current RMS level (0..1) of the live stream, for the waveform. */
  amplitude() {
    if (!this.analyser) return 0;
    this.analyser.getFloatTimeDomainData(this.samples);
    let sum = 0;
    for (let index = 0; index < this.samples.length; index += 1) sum += this.samples[index] * this.samples[index];
    return Math.min(1, Math.sqrt(sum / this.samples.length));
  }
  /** Stop recording and return a 16 kHz mono PCM16 WAV byte array. */
  async stop(maxDurationSeconds) {
    if (this.stopPromise) return this.stopPromise;
    this.stopPromise = this.finishStop(maxDurationSeconds);
    return this.stopPromise;
  }
  async finishStop(maxDurationSeconds) {
    const recorder = this.recorder;
    const context = this.context;
    const stream = this.stream;
    if (!recorder || !context || recorder.state !== "recording") {
      await this.dispose();
      throw new RecordingError("empty");
    }
    try {
      await new Promise((resolve, reject) => {
        recorder.onstop = () => resolve();
        recorder.onerror = () => reject(new RecordingError("empty"));
        try {
          recorder.stop();
        } catch (error) {
          reject(error);
        }
      });
      for (const track of stream.getTracks()) track.stop();
      abortIfCancelled(this.lifetime.signal);
      const blob = new Blob(this.chunks, { type: this.mimeType });
      this.chunks = [];
      if (blob.size === 0) throw new RecordingError("empty");
      const decoded = await context.decodeAudioData(await blob.arrayBuffer());
      abortIfCancelled(this.lifetime.signal);
      const seconds = Number.isFinite(maxDurationSeconds) ? maxDurationSeconds : DEFAULT_MAX_DURATION_SECONDS;
      const frameCount = Math.max(1, Math.floor(Math.min(decoded.duration, seconds) * RECORDING_SAMPLE_RATE));
      const OfflineCtor = typeof window !== "undefined" ? window.OfflineAudioContext || window.webkitOfflineAudioContext : void 0;
      if (!OfflineCtor) throw new RecordingError("unavailable");
      const resampler = new OfflineCtor(1, frameCount, RECORDING_SAMPLE_RATE);
      const source = resampler.createBufferSource();
      source.buffer = decoded;
      source.connect(resampler.destination);
      source.start();
      const resampled = await resampler.startRendering();
      abortIfCancelled(this.lifetime.signal);
      return encodeWave(resampled.getChannelData(0));
    } finally {
      await this.dispose();
    }
  }
  /** Release the microphone, timers and AudioContext. Idempotent. */
  async dispose() {
    if (this.releasePromise) return this.releasePromise;
    this.disposed = true;
    this.releasePromise = this.release();
    return this.releasePromise;
  }
  async release() {
    try {
      this.lifetime.abort(new RecordingError("cancelled"));
      this.analyser = null;
      if (this.recorder && this.recorder.state === "recording") {
        try {
          this.recorder.stop();
        } catch {
        }
      }
      this.recorder = null;
      this.stopTracks();
      this.chunks = [];
      const context = this.context;
      this.context = null;
      if (context && context.state !== "closed") {
        await Promise.resolve(context.close()).catch(() => void 0);
      }
    } finally {
      this.releasePromise = null;
    }
  }
  stopTracks() {
    const stream = this.stream;
    this.stream = null;
    if (!stream) return;
    for (const track of stream.getTracks()) {
      try {
        track.stop();
      } catch {
      }
    }
  }
};
function captureErrorMessage(error) {
  if (!error) return "\u5F55\u97F3\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
  if (isAbortError(error)) return "";
  if (error instanceof RecordingError) {
    switch (error.kind) {
      case "permission":
        return "\u9EA6\u514B\u98CE\u6743\u9650\u88AB\u62D2\u7EDD";
      case "unavailable":
        return "\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5F55\u97F3";
      case "deviceMissing":
        return "\u672A\u627E\u5230\u53EF\u7528\u7684\u9EA6\u514B\u98CE\u8BBE\u5907";
      case "empty":
        return "\u6CA1\u6709\u5F55\u5230\u58F0\u97F3\uFF0C\u8BF7\u91CD\u8BD5";
      case "interrupted":
        return "\u5F55\u97F3\u88AB\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5";
      case "cancelled":
        return "";
      default:
        return "\u5F55\u97F3\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
    }
  }
  const message = error && error.message ? String(error.message) : String(error);
  return message ? `\u5F55\u97F3\u5931\u8D25\uFF1A${message}` : "\u5F55\u97F3\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
}
function getSynthesis() {
  if (typeof window === "undefined") return null;
  const synthesis = window.speechSynthesis;
  if (!synthesis || typeof synthesis.speak !== "function") return null;
  return synthesis;
}
function getUtteranceCtor() {
  if (typeof window === "undefined") return null;
  const Ctor = window.SpeechSynthesisUtterance;
  return typeof Ctor === "function" ? Ctor : null;
}
function pickChineseVoice() {
  const synthesis = getSynthesis();
  if (!synthesis || typeof synthesis.getVoices !== "function") return null;
  let voices = [];
  try {
    voices = synthesis.getVoices() || [];
  } catch {
    return null;
  }
  const chinese = [];
  for (const voice of voices) {
    if (voice && typeof voice.lang === "string" && /^zh/i.test(voice.lang)) chinese.push(voice);
  }
  if (chinese.length === 0) return null;
  for (const voice of chinese) {
    if (/^zh[-_]CN/i.test(voice.lang)) return voice;
  }
  return chinese[0];
}
function prepareSpeechText(text) {
  if (typeof text !== "string") return "";
  let value = text;
  value = value.replace(/```[\s\S]*?```/g, " \u4EE3\u7801\u7565\u3002 ");
  value = value.replace(/`([^`]*)`/g, "$1");
  value = value.replace(/^#{1,6}\s+/gm, "");
  value = value.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\*([^*]+)\*/g, "$1");
  value = value.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
  value = value.replace(/https?:\/\/\S+/g, "\u94FE\u63A5");
  value = value.replace(/[ \t]+/g, " ");
  value = value.replace(/\n{2,}/g, "\u3002\n").replace(/\n/g, "\uFF0C");
  value = value.trim();
  return value.length > 6e3 ? value.slice(0, 6e3) : value;
}
function shortenForSpeech(text) {
  const compact = String(text ?? "").replace(/\s+/g, " ").trim();
  if (compact.length <= 48) return compact;
  const match = /^[\s\S]*?[。！？!?]/.exec(compact);
  const sentence = (match === null ? compact : match[0]).trim();
  return sentence.length <= 70 ? sentence : `${sentence.slice(0, 56)}\u2026`;
}
function shapePreparation(preparation) {
  if (!preparation || typeof preparation !== "object") return null;
  const phase = typeof preparation.phase === "string" ? preparation.phase : "unprepared";
  const shaped = { phase };
  if (typeof preparation.resource === "string" && preparation.resource) shaped.resource = preparation.resource;
  if (Number.isFinite(preparation.completedBytes) || Number.isFinite(preparation.totalBytes)) {
    shaped.completedBytes = Number.isFinite(preparation.completedBytes) ? preparation.completedBytes : 0;
    shaped.totalBytes = Number.isFinite(preparation.totalBytes) ? preparation.totalBytes : 0;
  }
  return shaped;
}
function downloadReasonText(reason) {
  switch (reason) {
    case "network":
      return "\u7F51\u7EDC\u8FDE\u63A5\u5931\u8D25";
    case "dns":
      return "\u57DF\u540D\u89E3\u6790\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u6216\u4EE3\u7406\u8BBE\u7F6E";
    case "timeout":
      return "\u4E0B\u8F7D\u8D85\u65F6";
    case "certificate":
      return "TLS \u8BC1\u4E66\u6821\u9A8C\u5931\u8D25";
    case "http":
      return "\u4E0B\u8F7D\u6E90\u8FD4\u56DE HTTP \u9519\u8BEF";
    case "integrity":
      return "\u6A21\u578B\u6587\u4EF6\u6821\u9A8C\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
    case "storage":
      return "\u78C1\u76D8\u7A7A\u95F4\u4E0D\u8DB3\u6216\u65E0\u6CD5\u5199\u5165\u6A21\u578B\u76EE\u5F55";
    default:
      return "\u4E0B\u8F7D\u6E90\u6682\u65F6\u4E0D\u53EF\u7528";
  }
}
function preparationFailureMessage(preparation) {
  if (!preparation || typeof preparation !== "object") return "\u8BED\u97F3\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
  const download = preparation.download;
  if (download && typeof download === "object") {
    const reason = typeof download.reason === "string" ? download.reason : "";
    const detail = download.status ? `\uFF08HTTP ${download.status}\uFF09` : "";
    return `\u8BED\u97F3\u6A21\u578B\u4E0B\u8F7D\u5931\u8D25\uFF1A${downloadReasonText(reason)}${detail}\u3002\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u70B9\u51FB\u91CD\u8BD5\u3002`;
  }
  const message = typeof preparation.message === "string" ? preparation.message.trim() : "";
  if (message && /prepare the local speech provider/i.test(message)) {
    return "\u8BED\u97F3\u6A21\u578B\u5C1A\u672A\u52A0\u8F7D\uFF0C\u8BF7\u70B9\u51FB\u300C\u51C6\u5907\u8BED\u97F3\u300D\u540E\u91CD\u8BD5\u3002";
  }
  if (message && /unsupported|not support/i.test(message)) {
    return "\u5F53\u524D DSH \u8BED\u97F3\u670D\u52A1\u4E0D\u652F\u6301\u6B64\u64CD\u4F5C\uFF0C\u8BF7\u5347\u7EA7\u8BED\u97F3\u63D2\u4EF6\u3002";
  }
  return message ? `\u8BED\u97F3\u51C6\u5907\u5931\u8D25\uFF1A${message}` : "\u8BED\u97F3\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
}
function transcribeFailureMessage(error) {
  if (!error) return "\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
  if (isAbortError(error)) return "";
  const code = error.code;
  const reason = error.details && typeof error.details.reason === "string" ? error.details.reason : "";
  const message = typeof error.message === "string" ? error.message : String(error);
  if (code === "speech/invalid-audio" || error.details && error.details.reason === "encoding-or-size") {
    return "\u5F55\u97F3\u6570\u636E\u65E0\u6548\u6216\u8FC7\u5927\uFF0C\u8BF7\u7F29\u77ED\u5F55\u97F3\u540E\u91CD\u8BD5";
  }
  if (/prepare the local speech provider/i.test(message)) {
    return "\u8BED\u97F3\u6A21\u578B\u5C1A\u672A\u51C6\u5907\u597D\uFF0C\u8BF7\u5148\u70B9\u51FB\u300C\u51C6\u5907\u8BED\u97F3\u300D\u518D\u5F55\u97F3";
  }
  if (code === "speech/transcription-failed") {
    const detail = reason || message;
    if (/queue is full/i.test(detail)) return "\u8BED\u97F3\u8BC6\u522B\u961F\u5217\u5DF2\u6EE1\uFF0C\u8BF7\u7A0D\u5019\u91CD\u8BD5";
    if (/timeout|timed out/i.test(detail)) return "\u8BED\u97F3\u8BC6\u522B\u8D85\u65F6\uFF0C\u8BF7\u7F29\u77ED\u5F55\u97F3\u540E\u91CD\u8BD5";
    if (/cancelled|aborted|interrupt/i.test(detail)) return "";
    return `\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF1A${detail}`;
  }
  return message ? `\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF1A${message}` : "\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
}
function createVoiceFeature(React11, ctx) {
  const synthesis = getSynthesis();
  const mediaDevicesSupported = Boolean(
    typeof navigator !== "undefined" && navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === "function"
  );
  const recorderSupported = typeof MediaRecorder !== "undefined";
  const recordingSupported = mediaDevicesSupported && recorderSupported;
  const ttsSupported = Boolean(typeof fetch === "function" && typeof location !== "undefined" || synthesis && getUtteranceCtor());
  const canInject = Boolean(ctx && typeof ctx.inject === "function");
  const hasRemoteService = (() => {
    if (!ctx || typeof ctx.get !== "function") return false;
    try {
      const remote = ctx.get("remote");
      return Boolean(remote && typeof remote === "object");
    } catch {
      return false;
    }
  })();
  const hostAsr = recordingSupported && typeof fetch === "function" && typeof location !== "undefined";
  async function prewarmHostAsr() {
    if (!hostAsr) return false;
    setSnapshot({ readiness: "checking", error: null });
    try {
      const data = await postHostJson(HOST_ASR_PREWARM, {});
      if (data.ready === true) {
        setSnapshot({ readiness: "ready", error: null });
        return true;
      }
      const message = typeof data.error === "string" && data.error.length > 0 ? data.error : "\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u672A\u5C31\u7EEA\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57\uFF1B\u914D\u7F6E\u8BED\u97F3\u6A21\u578B\u540E\u53EF\u70B9\u9EA6\u514B\u98CE\u91CD\u8BD5";
      setSnapshot({ readiness: "error", error: message });
      return false;
    } catch (error) {
      if (isDisposed()) return false;
      const message = error instanceof Error && error.message ? error.message : "\u8BED\u97F3\u8BC6\u522B\u670D\u52A1\u8FDE\u63A5\u5931\u8D25\uFF0C\u8BF7\u76F4\u63A5\u6253\u5B57";
      setSnapshot({ readiness: "error", error: message });
      return false;
    }
  }
  const storedTts = readStoredValue(TTS_STORAGE_KEY);
  const initialTtsEnabled = ttsSupported && storedTts !== "0";
  let snapshot = freezeSnapshot({
    supported: recordingSupported,
    readiness: recordingSupported ? hostAsr ? "checking" : "ready" : "unavailable",
    preparation: null,
    listening: false,
    transcribing: false,
    interimText: "",
    level: 0,
    recordingElapsedMs: 0,
    maxRecordingMs: 0,
    autoStopped: false,
    lastRecordingMs: 0,
    transcribingElapsedMs: 0,
    error: recordingSupported ? null : "\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5F55\u97F3\uFF0C\u8BF7\u76F4\u63A5\u8F93\u5165\u6587\u5B57",
    language: "zh",
    languages: ["zh", "en", "auto"],
    ttsSupported,
    ttsEnabled: initialTtsEnabled,
    speaking: false,
    ttsSynthesizing: false,
    ttsProvider: "",
    ttsReplyMode: "none",
    ttsFastAvailable: false,
    ttsHqAvailable: false,
    ttsVoices: [],
    ttsVoiceId: "",
    ttsPreviewStatus: {},
    ttsPreviewingId: "",
    ttsPreviewText: ""
  });
  function freezeSnapshot(next) {
    return Object.freeze(next);
  }
  function setSnapshot(partial) {
    let changed = false;
    let next = null;
    for (const key of Object.keys(partial)) {
      if (!Object.is(snapshot[key], partial[key])) {
        if (!changed) {
          changed = true;
          next = { ...snapshot };
        }
        next[key] = partial[key];
      }
    }
    if (!changed) return false;
    snapshot = freezeSnapshot(next);
    emit();
    return true;
  }
  const listeners = /* @__PURE__ */ new Set();
  function getSnapshot() {
    ensure();
    return snapshot;
  }
  function subscribe(listener) {
    if (typeof listener !== "function") return () => void 0;
    listeners.add(listener);
    ensure();
    return () => {
      listeners.delete(listener);
    };
  }
  function emit() {
    for (const listener of Array.from(listeners)) {
      try {
        listener();
      } catch (error) {
        console.error("[task-interview] voice listener failed:", error);
      }
    }
  }
  let state = {
    disposed: false,
    ensureStarted: false,
    speechApi: null,
    catalog: null,
    catalogPending: null,
    preparePromise: null,
    prepareRequested: false,
    preparePollTimer: null,
    preparePollTicks: 0,
    speechWireTimer: null,
    recording: null,
    recordingStartedAt: 0,
    stopPromise: null,
    levelTimer: null,
    autoStopTimer: null,
    transcribeAbort: null,
    transcribeTimer: null,
    transcribeStartedAt: 0,
    transcriptHandler: null,
    speechWatchdog: null,
    currentUtterance: null,
    currentAudio: null,
    ttsSynthAbort: null,
    previewAbort: null,
    previewAudio: null
  };
  function isDisposed() {
    return state.disposed;
  }
  function clearTimer(name) {
    const timer = state[name];
    if (timer) {
      clearTimeout(timer);
      clearInterval(timer);
      state[name] = null;
    }
  }
  function ensure() {
    if (state.disposed || state.ensureStarted) return;
    state.ensureStarted = true;
    if (typeof fetch === "function" && typeof location !== "undefined") {
      void refreshVoices().catch(() => {
      });
    }
    if (hostAsr) {
      setSnapshot({ readiness: "checking", preparation: null, error: null });
      void prewarmHostAsr();
      return;
    }
    if (!canInject) {
      setSnapshot({ readiness: "unavailable", error: "\u5F53\u524D DSH \u672A\u52A0\u8F7D\u8BED\u97F3\u670D\u52A1\uFF0C\u8BF7\u76F4\u63A5\u8F93\u5165\u6587\u5B57" });
      return;
    }
    const direct = readDirectSpeechApi();
    if (direct) {
      attachSpeechApi(direct);
      return;
    }
    probeSpeechService();
  }
  function readDirectSpeechApi() {
    if (!ctx) return null;
    const scopes = [];
    try {
      scopes.push(ctx);
    } catch {
    }
    try {
      if (ctx.root) scopes.push(ctx.root);
    } catch {
    }
    for (const scope of scopes) {
      const api = extractSpeechApi(scope);
      if (api) return api;
    }
    return null;
  }
  function extractSpeechApi(scope) {
    if (!scope) return null;
    const candidates = [];
    try {
      if (typeof scope.get === "function") candidates.push(scope.get("remote.speech"));
    } catch {
    }
    try {
      const remote = typeof scope.get === "function" ? scope.get("remote") : null;
      if (remote && remote.speech) candidates.push(remote.speech);
    } catch {
    }
    try {
      if (scope.remote && scope.remote.speech) candidates.push(scope.remote.speech);
    } catch {
    }
    for (const api of candidates) {
      if (!api || typeof api.catalog !== "function") continue;
      return api;
    }
    return null;
  }
  function clearSpeechWireTimer() {
    if (state.speechWireTimer) {
      clearTimeout(state.speechWireTimer);
      state.speechWireTimer = null;
    }
  }
  function attachSpeechApi(api) {
    if (!api || state.speechApi || isDisposed()) return;
    state.speechApi = api;
    clearSpeechWireTimer();
    setSnapshot({ readiness: "checking" });
    void loadInitialCatalog();
  }
  function probeSpeechService() {
    const onScope = (bound) => {
      if (state.speechApi || isDisposed()) return;
      const api = extractSpeechApi(bound);
      if (api) attachSpeechApi(api);
    };
    state.speechWireTimer = setTimeout(() => {
      state.speechWireTimer = null;
      if (!state.speechApi) {
        setSnapshot({
          readiness: "unavailable",
          error: "DSH \u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u672A\u542F\u7528\uFF0C\u5F55\u97F3\u4E0D\u53EF\u7528\uFF08\u53EF\u76F4\u63A5\u8F93\u5165\u6587\u5B57\uFF09"
        });
      }
    }, SPEECH_INJECT_TIMEOUT_MS);
    try {
      ctx.inject(["remote.speech"], onScope);
    } catch (error) {
      console.warn("[task-interview] speech injection (remote.speech) failed:", error);
    }
    try {
      ctx.inject(["remote"], onScope);
    } catch (error) {
      console.warn("[task-interview] speech injection (remote) failed:", error);
    }
  }
  async function loadInitialCatalog() {
    try {
      await loadCatalogWithRetries(2);
    } catch (error) {
      console.warn("[task-interview] initial speech catalog failed:", error);
      setSnapshot({
        readiness: "unavailable",
        error: "\u8BED\u97F3\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4 DSH \u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u5DF2\u542F\u7528\u540E\u91CD\u8BD5"
      });
    }
  }
  async function readCatalog() {
    if (state.catalogPending) return state.catalogPending;
    const speech = state.speechApi;
    if (!speech || typeof speech.catalog !== "function") {
      return { ok: false, error: new Error("speech service unavailable") };
    }
    const pending = (async () => {
      try {
        const result = await speech.catalog();
        if (!result || result.ok !== true) return { ok: false, error: result && result.error || new Error("catalog failed") };
        const catalog = result.value;
        if (catalog && typeof catalog === "object") state.catalog = catalog;
        return { ok: true, value: catalog };
      } catch (error) {
        return { ok: false, error };
      } finally {
        state.catalogPending = null;
      }
    })();
    state.catalogPending = pending;
    return pending;
  }
  async function loadCatalogWithRetries(attempts) {
    let lastError = null;
    for (let attempt = 0; attempt < Math.max(1, attempts); attempt += 1) {
      if (isDisposed() || !state.speechApi) return null;
      if (attempt > 0) await waitFor(400 * attempt);
      const result = await readCatalog();
      if (result.ok) return applyCatalog(result.value);
      lastError = result.error;
    }
    applyCatalogFailure(lastError);
    return null;
  }
  function applyCatalogFailure(error) {
    const message = error && error.message ? String(error.message) : "";
    if (/does not support|not implemented|unknown method/i.test(message)) {
      setSnapshot({
        readiness: "unavailable",
        error: "\u5F53\u524D DSH \u8BED\u97F3\u670D\u52A1\u7248\u672C\u8FC7\u65E7\uFF0C\u4E0D\u652F\u6301\u672C\u5730\u8F6C\u5199\uFF0C\u8BF7\u5347\u7EA7\u8BED\u97F3\u63D2\u4EF6\uFF08\u53EF\u76F4\u63A5\u8F93\u5165\u6587\u5B57\uFF09"
      });
      return;
    }
    setSnapshot({
      readiness: "unavailable",
      error: "\u8BED\u97F3\u670D\u52A1\u6682\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4 DSH \u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u5DF2\u542F\u7528\u540E\u91CD\u8BD5"
    });
  }
  function pickProvider(catalog) {
    if (!catalog || !Array.isArray(catalog.providers)) return null;
    const providers = catalog.providers.filter((provider) => provider && typeof provider.id === "string");
    if (providers.length === 0) return null;
    const selectedId = catalog.selection && typeof catalog.selection.providerId === "string" ? catalog.selection.providerId : "";
    if (selectedId) {
      const selected = providers.find((provider) => provider.id === selectedId);
      if (selected) return selected;
    }
    const local = providers.find((provider) => provider.location === "host-local" || /sensevoice/i.test(provider.id));
    return local || providers[0];
  }
  function readinessFromPreparation(preparation) {
    const phase = preparation && typeof preparation.phase === "string" ? preparation.phase : "unprepared";
    switch (phase) {
      case "ready":
      case "standby":
      case "waking":
        return "ready";
      case "failed":
        return "error";
      case "downloading":
      case "loading":
      case "checking":
      case "cancelling":
        return "preparing";
      case "cancelled":
      case "unprepared":
      default:
        return "needs-setup";
    }
  }
  function resolveLanguages(provider) {
    const declared = provider && Array.isArray(provider.languages) ? provider.languages : [];
    const available = new Set(declared.filter((value) => typeof value === "string"));
    const filtered = LANGUAGE_PREFERENCE.filter((value) => available.has(value));
    if (filtered.length > 0) return filtered;
    return ["zh", "en", "auto"];
  }
  function applyCatalog(catalog) {
    if (isDisposed()) return null;
    const provider = pickProvider(catalog);
    if (!provider) {
      setSnapshot({
        readiness: "unavailable",
        preparation: null,
        error: "\u5F53\u524D DSH \u6CA1\u6709\u53EF\u7528\u7684\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4\u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u5DF2\u5B89\u88C5\u542F\u7528"
      });
      return catalog;
    }
    const preparation = provider.preparation;
    let readiness = readinessFromPreparation(preparation);
    if (state.prepareRequested && readiness === "needs-setup") readiness = "preparing";
    const languages = resolveLanguages(provider);
    const selection = catalog.selection && typeof catalog.selection === "object" ? catalog.selection : {};
    let language = snapshot.language;
    const selectedLanguage = typeof selection.language === "string" ? selection.language : "";
    if (selection.providerId === provider.id && Object.prototype.hasOwnProperty.call(LANGUAGE_VALUES, selectedLanguage)) {
      language = selectedLanguage;
    }
    if (!languages.includes(language)) language = languages.includes("zh") ? "zh" : languages[0];
    if (readiness === "ready" || readiness === "error" || readiness === "needs-setup") stopPreparationPolling();
    setSnapshot({
      readiness,
      preparation: shapePreparation(preparation),
      language,
      languages,
      error: readiness === "error" ? preparationFailureMessage(preparation) : null
    });
    return catalog;
  }
  function applyPreparation(preparation) {
    if (!preparation || typeof preparation !== "object") return;
    const readiness = readinessFromPreparation(preparation);
    if (readiness === "ready" || readiness === "error" || readiness === "needs-setup") stopPreparationPolling();
    setSnapshot({
      readiness,
      preparation: shapePreparation(preparation),
      error: readiness === "error" ? preparationFailureMessage(preparation) : null
    });
  }
  function stopPreparationPolling() {
    clearTimer("preparePollTimer");
    state.preparePollTicks = 0;
  }
  function startPreparationPolling() {
    if (state.preparePollTimer) return;
    state.preparePollTicks = 0;
    state.preparePollTimer = setInterval(async () => {
      if (isDisposed()) {
        stopPreparationPolling();
        return;
      }
      state.preparePollTicks += 1;
      if (state.preparePollTicks > PREPARE_POLL_MAX_TICKS) {
        stopPreparationPolling();
        setSnapshot({ readiness: "error", error: "\u8BED\u97F3\u6A21\u578B\u51C6\u5907\u8D85\u65F6\uFF0C\u8BF7\u91CD\u8BD5" });
        return;
      }
      const result = await readCatalog();
      if (!result.ok || isDisposed()) return;
      applyCatalog(result.value);
      const provider = pickProvider(state.catalog);
      const preparation = provider && provider.preparation;
      const phase = preparation && typeof preparation.phase === "string" ? preparation.phase : "unprepared";
      const readiness = readinessFromPreparation(preparation);
      if (readiness === "ready" || readiness === "error") {
        stopPreparationPolling();
        return;
      }
      if (readiness === "preparing" && TRANSIENT_PREPARATION_PHASES.has(phase) && phase !== "downloading") {
        setSnapshot({ preparation: shapePreparation(preparation) });
      }
    }, PREPARE_POLL_INTERVAL_MS);
  }
  function getProviderId() {
    const provider = pickProvider(state.catalog);
    return provider ? provider.id : null;
  }
  async function prepare() {
    if (hostAsr) {
      return prewarmHostAsr();
    }
    if (state.preparePromise) return state.preparePromise;
    state.preparePromise = (async () => {
      try {
        if (!state.speechApi) {
          ensure();
          const deadline = Date.now() + SPEECH_INJECT_TIMEOUT_MS;
          while (!state.speechApi && Date.now() < deadline && !isDisposed()) await waitFor(100);
        }
        if (!state.speechApi) {
          setSnapshot({ readiness: "unavailable", error: "\u8BED\u97F3\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4 DSH \u8BED\u97F3\u8F93\u5165\u63D2\u4EF6\u5DF2\u542F\u7528" });
          return false;
        }
        state.prepareRequested = true;
        setSnapshot({ readiness: "preparing", error: null, preparation: snapshot.preparation || { phase: "checking" } });
        const catalog = await loadCatalogWithRetries(2);
        const provider = pickProvider(catalog || state.catalog);
        if (!provider) {
          setSnapshot({ readiness: "unavailable", error: "\u6CA1\u6709\u53EF\u7528\u7684\u672C\u5730\u8BED\u97F3\u8BC6\u522B\u670D\u52A1" });
          return false;
        }
        const preparation = provider.preparation || { phase: "unprepared" };
        const readiness = readinessFromPreparation(preparation);
        if (readiness === "ready") {
          setSnapshot({ readiness: "ready", preparation: shapePreparation(preparation), error: null });
          return true;
        }
        const speech = state.speechApi;
        if (!speech || typeof speech.prepare !== "function") {
          setSnapshot({ readiness: "unavailable", error: "\u5F53\u524D DSH \u8BED\u97F3\u670D\u52A1\u4E0D\u652F\u6301\u6A21\u578B\u51C6\u5907" });
          return false;
        }
        setSnapshot({ preparation: shapePreparation(preparation) });
        startPreparationPolling();
        let result = null;
        try {
          result = await speech.prepare(provider.id);
        } catch (error2) {
          result = { ok: false, error: error2 };
        }
        if (result && result.ok === true) {
          const value = result.value;
          if (value && typeof value === "object" && typeof value.phase === "string") applyPreparation(value);
          if (!isDisposed() && state.speechApi) void readCatalog();
          return true;
        }
        const error = result && result.error;
        if (isAbortError(error)) {
          setSnapshot({ readiness: "needs-setup", error: null });
          return false;
        }
        const refreshed = await readCatalog();
        if (refreshed.ok) applyCatalog(refreshed.value);
        if (snapshot.readiness !== "error") {
          setSnapshot({ readiness: "error", error: "\u8BED\u97F3\u6A21\u578B\u51C6\u5907\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u540E\u70B9\u51FB\u91CD\u8BD5" });
        }
        return false;
      } finally {
        state.prepareRequested = false;
      }
    })();
    try {
      return await state.preparePromise;
    } finally {
      state.preparePromise = null;
    }
  }
  async function setLanguage(language) {
    if (!Object.prototype.hasOwnProperty.call(LANGUAGE_VALUES, language)) return snapshot.language;
    const current = snapshot.language;
    if (language === current) return current;
    setSnapshot({ language, error: null });
    const speech = state.speechApi;
    if (!speech) return language;
    const providerId = getProviderId();
    const patch = { language: LANGUAGE_VALUES[language] };
    if (providerId) patch.providerId = providerId;
    try {
      if (typeof speech.configure === "function") {
        const result = await speech.configure(patch);
        if (result && result.ok === false) throw result.error || new Error("configure failed");
      } else if (typeof speech.setSelection === "function") {
        const result = await speech.setSelection(patch);
        if (result && result.ok === false) throw result.error || new Error("setSelection failed");
      }
    } catch (error) {
      console.warn("[task-interview] speech language configuration failed:", error);
      if (!isDisposed() && state.speechApi) {
        setSnapshot({ language: current, error: "\u5207\u6362\u8BC6\u522B\u8BED\u8A00\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5" });
      }
      return current;
    }
    if (!isDisposed() && state.speechApi) void readCatalog();
    return language;
  }
  function getMaxDurationSeconds() {
    if (hostAsr) return DEFAULT_MAX_DURATION_SECONDS;
    const configured = state.catalog && Number(state.catalog.maxDurationSeconds);
    if (!Number.isFinite(configured) || configured <= 0) return DEFAULT_MAX_DURATION_SECONDS;
    return clampNumber(configured, MIN_MAX_DURATION_SECONDS, MAX_MAX_DURATION_SECONDS);
  }
  function startTranscribeClock() {
    stopTranscribeClock();
    const startedAt = Date.now();
    state.transcribeStartedAt = startedAt;
    setSnapshot({ transcribingElapsedMs: 0 });
    const tick = () => {
      if (state.transcribeStartedAt !== startedAt || isDisposed()) {
        state.transcribeTimer = null;
        return;
      }
      setSnapshot({ transcribingElapsedMs: Date.now() - startedAt });
      state.transcribeTimer = setTimeout(tick, 250);
    };
    state.transcribeTimer = setTimeout(tick, 250);
  }
  function stopTranscribeClock() {
    clearTimer("transcribeTimer");
    state.transcribeStartedAt = 0;
  }
  function startLevelLoop(recording) {
    stopLevelLoop();
    let smoothed = 0;
    const tick = () => {
      if (state.recording !== recording || isDisposed()) {
        state.levelTimer = null;
        return;
      }
      const raw = safeAmplitude(recording);
      if (raw > smoothed) smoothed = smoothed * 0.35 + raw * 0.65;
      else smoothed = smoothed * 0.72 + raw * 0.28;
      const displayed = clampNumber(Math.sqrt(Math.max(0, smoothed)) * 2.4, 0, 1);
      const elapsed = state.recordingStartedAt > 0 ? Math.min(snapshot.maxRecordingMs || 0, Date.now() - state.recordingStartedAt) : 0;
      setSnapshot({ level: Math.round(displayed * 100) / 100, recordingElapsedMs: elapsed });
      state.levelTimer = setTimeout(tick, LEVEL_INTERVAL_MS);
    };
    state.levelTimer = setTimeout(tick, LEVEL_INTERVAL_MS);
  }
  function safeAmplitude(recording) {
    try {
      return recording.amplitude();
    } catch {
      return 0;
    }
  }
  function stopLevelLoop() {
    clearTimer("levelTimer");
    if (snapshot.level !== 0) setSnapshot({ level: 0 });
  }
  function handleRecordingInterruption(recording) {
    if (state.recording !== recording) return;
    state.recording = null;
    stopLevelLoop();
    clearTimer("autoStopTimer");
    try {
      void recording.dispose();
    } catch {
    }
    state.recordingStartedAt = 0;
    if (snapshot.listening) {
      setSnapshot({ listening: false, level: 0, recordingElapsedMs: 0, error: "\u9EA6\u514B\u98CE\u88AB\u62D4\u51FA\u6216\u5F55\u97F3\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u8BD5" });
    }
  }
  async function startListening() {
    if (isDisposed()) return false;
    if (!recordingSupported) {
      setSnapshot({ error: "\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5F55\u97F3\uFF0C\u8BF7\u76F4\u63A5\u8F93\u5165\u6587\u5B57" });
      return false;
    }
    if (state.recording || snapshot.listening) return true;
    if (snapshot.transcribing) return false;
    if (snapshot.readiness === "needs-setup") {
      void prepare();
      return false;
    }
    if (snapshot.readiness === "preparing") return false;
    if (snapshot.readiness === "checking") {
      setSnapshot({ error: "\u8BED\u97F3\u670D\u52A1\u6B63\u5728\u8FDE\u63A5\uFF0C\u8BF7\u7A0D\u5019" });
      return false;
    }
    if (snapshot.readiness !== "ready") {
      setSnapshot({ error: "\u8BED\u97F3\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8F93\u5165\u6587\u5B57" });
      return false;
    }
    const recording = new Recording();
    try {
      await recording.start(() => handleRecordingInterruption(recording));
    } catch (error) {
      try {
        await recording.dispose();
      } catch {
      }
      const message = captureErrorMessage(error);
      setSnapshot({
        listening: false,
        level: 0,
        // keep readiness 'ready' so a denied permission can be retried immediately
        readiness: "ready",
        error: message || null
      });
      return false;
    }
    if (isDisposed()) {
      try {
        await recording.dispose();
      } catch {
      }
      return false;
    }
    state.recording = recording;
    state.stopPromise = null;
    state.recordingStartedAt = Date.now();
    const maxRecordingMs = getMaxDurationSeconds() * 1e3;
    setSnapshot({
      listening: true,
      transcribing: false,
      interimText: "",
      error: null,
      level: 0,
      readiness: "ready",
      recordingElapsedMs: 0,
      maxRecordingMs,
      autoStopped: false,
      lastRecordingMs: 0,
      transcribingElapsedMs: 0
    });
    startLevelLoop(recording);
    state.autoStopTimer = setTimeout(() => {
      state.autoStopTimer = null;
      if (state.recording !== recording) return;
      setSnapshot({ recordingElapsedMs: maxRecordingMs, autoStopped: true });
      void finishListening();
    }, maxRecordingMs);
    return true;
  }
  async function finishListening() {
    if (state.stopPromise) return state.stopPromise;
    const recording = state.recording;
    if (!recording) return "";
    state.recording = null;
    stopLevelLoop();
    clearTimer("autoStopTimer");
    const maxSeconds = getMaxDurationSeconds();
    state.stopPromise = (async () => {
      let bytes = null;
      let failure = null;
      try {
        bytes = await recording.stop(maxSeconds);
      } catch (error) {
        failure = error;
      } finally {
        try {
          await recording.dispose();
        } catch {
        }
      }
      if (isDisposed()) return "";
      const recordedMs = state.recordingStartedAt > 0 ? Date.now() - state.recordingStartedAt : 0;
      state.recordingStartedAt = 0;
      setSnapshot({ listening: false, level: 0, recordingElapsedMs: 0, lastRecordingMs: recordedMs });
      if (!bytes || bytes.length <= 44) {
        const message = failure instanceof RecordingError && failure.kind === "empty" ? "\u6CA1\u6709\u5F55\u5230\u58F0\u97F3\uFF0C\u8BF7\u91CD\u8BD5" : captureErrorMessage(failure);
        setSnapshot({ transcribing: false, error: message || "\u5F55\u97F3\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5" });
        return "";
      }
      return transcribeAudio(bytes);
    })();
    try {
      return await state.stopPromise;
    } finally {
      state.stopPromise = null;
    }
  }
  function stopListening() {
    return finishListening();
  }
  async function cancelListening() {
    clearTimer("autoStopTimer");
    const recording = state.recording;
    state.recording = null;
    state.recordingStartedAt = 0;
    stopLevelLoop();
    setSnapshot({ listening: false, level: 0, recordingElapsedMs: 0 });
    if (state.transcribeAbort) {
      const abort = state.transcribeAbort;
      state.transcribeAbort = null;
      try {
        abort.abort();
      } catch {
      }
    }
    if (snapshot.transcribing) setSnapshot({ transcribing: false, transcribingElapsedMs: 0 });
    if (recording) {
      try {
        await recording.dispose();
      } catch {
      }
    }
    return true;
  }
  async function transcribeAudio(bytes) {
    if (hostAsr) {
      if (bytes.length > HOST_ASR_MAX_WAV_BYTES) {
        const mb = Math.round(bytes.length / 1024 / 1024 * 10) / 10;
        setSnapshot({
          transcribing: false,
          error: `\u8FD9\u6BB5\u5F55\u97F3\u592A\u957F\u4E86\uFF08\u7EA6 ${mb}MB\uFF0C\u8D85\u8FC7\u5355\u6B21\u4E0A\u9650 ${Math.round(HOST_ASR_MAX_WAV_BYTES / 1024 / 1024)}MB\uFF09\uFF0C\u8BF7\u5206\u51E0\u6BB5\u8BF4\u6216\u7F29\u77ED\u5F55\u97F3`
        });
        return "";
      }
      return transcribeViaHost(bytes);
    }
    return transcribeViaDsh(bytes);
  }
  async function transcribeViaHost(bytes) {
    setSnapshot({ transcribing: true, interimText: "", error: null });
    startTranscribeClock();
    const controller = new AbortController();
    state.transcribeAbort = controller;
    try {
      const data = await postHostJson(
        HOST_ASR_TRANSCRIBE,
        { audioBase64: audioBase64(bytes), language: snapshot.language || "auto" },
        controller.signal
      );
      if (isDisposed()) return "";
      const text = typeof data.text === "string" ? data.text.trim().slice(0, TRANSCRIPT_CHAR_LIMIT) : "";
      setSnapshot({ transcribing: false, error: null });
      if (text) emitTranscript(text);
      return text;
    } catch (error) {
      if (isDisposed()) return "";
      if (controller.signal.aborted) {
        setSnapshot({ transcribing: false });
        return "";
      }
      const message = error instanceof Error && error.message ? error.message : "\u8BED\u97F3\u8BC6\u522B\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5";
      setSnapshot({ transcribing: false, error: message });
      return "";
    } finally {
      stopTranscribeClock();
      setSnapshot({ transcribingElapsedMs: 0 });
      if (state.transcribeAbort === controller) state.transcribeAbort = null;
    }
  }
  async function transcribeViaDsh(bytes) {
    const speech = state.speechApi;
    if (!speech || typeof speech.transcribe !== "function") {
      setSnapshot({ transcribing: false, error: "\u8BED\u97F3\u8BC6\u522B\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u8BF7\u76F4\u63A5\u8F93\u5165\u6587\u5B57" });
      return "";
    }
    const maxAudioBytes = Number(state.catalog && state.catalog.maxAudioBytes);
    if (Number.isFinite(maxAudioBytes) && maxAudioBytes > 0 && bytes.length > maxAudioBytes) {
      setSnapshot({ transcribing: false, error: "\u5F55\u97F3\u6570\u636E\u8FC7\u5927\uFF0C\u8BF7\u7F29\u77ED\u5F55\u97F3\u540E\u91CD\u8BD5" });
      return "";
    }
    setSnapshot({ transcribing: true, interimText: "", error: null });
    startTranscribeClock();
    const provider = pickProvider(state.catalog);
    const request = { audioBase64: audioBase64(bytes) };
    if (provider) request.providerId = provider.id;
    const language = snapshot.language;
    if (language) request.language = LANGUAGE_VALUES[language] || "auto";
    const controller = new AbortController();
    state.transcribeAbort = controller;
    let result = null;
    try {
      result = await speech.transcribe(request, controller.signal);
    } catch (error) {
      result = { ok: false, error };
    } finally {
      stopTranscribeClock();
      setSnapshot({ transcribingElapsedMs: 0 });
      if (state.transcribeAbort === controller) state.transcribeAbort = null;
    }
    if (isDisposed()) return "";
    if (controller.signal.aborted) {
      setSnapshot({ transcribing: false });
      return "";
    }
    if (!result || result.ok !== true) {
      const message = transcribeFailureMessage(result && result.error);
      setSnapshot({ transcribing: false, error: message || null });
      if (message) void readCatalog();
      return "";
    }
    const value = result.value && typeof result.value === "object" ? result.value : {};
    const text = typeof value.text === "string" ? value.text.trim().slice(0, TRANSCRIPT_CHAR_LIMIT) : "";
    setSnapshot({ transcribing: false, error: null });
    if (text) emitTranscript(text);
    return text;
  }
  function emitTranscript(text) {
    const handler = state.transcriptHandler;
    if (!handler) return;
    try {
      handler(text, { source: "voice" });
    } catch (error) {
      console.error("[task-interview] transcript handler failed:", error);
    }
  }
  function setTranscriptHandler(handler) {
    state.transcriptHandler = typeof handler === "function" ? handler : null;
  }
  function clearSpeechWatchdog() {
    if (state.speechWatchdog) {
      clearTimeout(state.speechWatchdog);
      state.speechWatchdog = null;
    }
  }
  function stopHostAudio() {
    const audio = state.currentAudio;
    state.currentAudio = null;
    if (!audio) return;
    try {
      audio.pause();
      audio.src = "";
    } catch {
    }
  }
  function cancelSpeechSilently() {
    state.currentUtterance = null;
    cancelPendingSpeech();
    stopHostAudio();
    clearSpeechWatchdog();
    const synth = getSynthesis();
    if (!synth) return;
    try {
      synth.cancel();
    } catch {
    }
  }
  function cancelPendingSpeech() {
    const abort = state.ttsSynthAbort;
    state.ttsSynthAbort = null;
    if (abort) {
      try {
        abort.abort();
      } catch {
      }
    }
  }
  function stopSpeaking() {
    const wasSpeaking = snapshot.speaking || snapshot.ttsSynthesizing;
    cancelSpeechSilently();
    if (wasSpeaking) setSnapshot({ speaking: false, ttsSynthesizing: false });
  }
  function toggleTts() {
    if (!ttsSupported) return snapshot.ttsEnabled;
    const next = !snapshot.ttsEnabled;
    writeStoredValue(TTS_STORAGE_KEY, next ? "1" : "0");
    if (!next) stopSpeaking();
    setSnapshot({ ttsEnabled: next });
    return next;
  }
  function hostUrl(path) {
    return new URL(path, `${location.origin}/`).href;
  }
  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  async function waitHostSpeechJob(jobId, signal) {
    const startedAt = Date.now();
    if (!isDisposed()) setSnapshot({ ttsSynthesizing: true });
    try {
      while (Date.now() - startedAt < TTS_JOB_WAIT_MAX_MS) {
        if (signal && signal.aborted) return null;
        let status = null;
        try {
          status = await postHostJson(HOST_TTS_JOB_STATUS, { jobId }, signal);
        } catch (error) {
          if (signal && signal.aborted) return null;
          const code = error && error.code;
          if (code === "tts-job-not-found") return null;
        }
        if (status && status.status === "done") {
          try {
            const response = await fetch(hostUrl(HOST_TTS_JOB_AUDIO), {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ jobId }),
              signal
            });
            if (!response.ok) return null;
            const blob = await response.blob();
            if (!blob || blob.size < 1e3) return null;
            return URL.createObjectURL(blob);
          } catch {
            return null;
          }
        }
        if (status && (status.status === "error" || status.status === "cancelled")) return null;
        await sleep(TTS_JOB_POLL_MS);
      }
      return null;
    } finally {
      if (!isDisposed()) setSnapshot({ ttsSynthesizing: false });
    }
  }
  async function fetchHostSpeech(text, signal) {
    if (typeof fetch !== "function" || typeof location === "undefined") return null;
    try {
      const payload = { text };
      if (typeof snapshot.ttsVoiceId === "string" && snapshot.ttsVoiceId.length > 0) payload.voiceId = snapshot.ttsVoiceId;
      const response = await fetch(hostUrl(HOST_TTS), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal
      });
      if (response.status === 202) {
        let data = null;
        try {
          data = await response.json();
        } catch {
          data = null;
        }
        const jobId = data && typeof data.jobId === "string" ? data.jobId : "";
        if (!jobId) return null;
        const url = await waitHostSpeechJob(jobId, signal);
        if (!url) return null;
        return { url, provider: "omnivoice" };
      }
      if (!response.ok) return null;
      const blob = await response.blob();
      if (!blob || blob.size < 1e3) return null;
      return { url: URL.createObjectURL(blob), provider: response.headers.get("X-TTS-Provider") || "piper" };
    } catch {
      return null;
    }
  }
  async function speakViaHost(content) {
    cancelPendingSpeech();
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    state.ttsSynthAbort = controller;
    const result = await fetchHostSpeech(content, controller ? controller.signal : void 0);
    if (state.ttsSynthAbort === controller) state.ttsSynthAbort = null;
    const aborted = Boolean(controller && controller.signal.aborted);
    if (!result || !result.url) return false;
    const url = result.url;
    if (aborted) {
      try {
        URL.revokeObjectURL(url);
      } catch {
      }
      return false;
    }
    stopHostAudio();
    const audio = new Audio(url);
    state.currentAudio = audio;
    const cleanup = () => {
      if (state.currentAudio === audio) {
        state.currentAudio = null;
        if (!isDisposed()) setSnapshot({ speaking: false, ttsSynthesizing: false });
      }
      try {
        URL.revokeObjectURL(url);
      } catch {
      }
    };
    audio.onended = cleanup;
    audio.onerror = cleanup;
    try {
      await audio.play();
    } catch {
      cleanup();
      return false;
    }
    if (!isDisposed()) setSnapshot({ speaking: true, ttsSynthesizing: false, ttsProvider: result.provider });
    return true;
  }
  function speakViaBrowser(content) {
    const synth = getSynthesis();
    const UtteranceCtor = getUtteranceCtor();
    if (!synth || !UtteranceCtor) return false;
    cancelSpeechSilently();
    const utterance = new UtteranceCtor(content);
    utterance.lang = "zh-CN";
    utterance.rate = 1.02;
    utterance.pitch = 1;
    const voice = pickChineseVoice();
    if (voice) utterance.voice = voice;
    state.currentUtterance = utterance;
    utterance.onstart = () => {
      if (state.currentUtterance !== utterance) return;
      clearSpeechWatchdog();
      setSnapshot({ speaking: true });
    };
    const finish = (failure) => {
      if (state.currentUtterance !== utterance) return;
      state.currentUtterance = null;
      clearSpeechWatchdog();
      setSnapshot({ speaking: false });
      if (failure && failure !== "interrupted" && failure !== "canceled") {
        console.warn("[task-interview] speech synthesis failed:", failure);
      }
    };
    utterance.onend = () => finish(null);
    utterance.onerror = (event) => finish(event && event.error ? String(event.error) : "error");
    try {
      if (typeof synth.resume === "function") synth.resume();
      synth.speak(utterance);
    } catch (error) {
      state.currentUtterance = null;
      console.warn("[task-interview] speech synthesis failed:", error);
      return false;
    }
    state.speechWatchdog = setTimeout(() => {
      state.speechWatchdog = null;
      if (state.currentUtterance !== utterance) return;
      if (snapshot.speaking) return;
      cancelSpeechSilently();
      setSnapshot({ speaking: false });
    }, SPEECH_WATCHDOG_MS);
    return true;
  }
  async function speak(text) {
    if (!snapshot.ttsEnabled) return false;
    const content = shortenForSpeech(prepareSpeechText(text));
    if (!content) return false;
    cancelSpeechSilently();
    if (!isDisposed()) setSnapshot({ speaking: false, ttsSynthesizing: false });
    if (typeof fetch === "function" && typeof location !== "undefined") {
      const played = await speakViaHost(content);
      if (played) return true;
    }
    return speakViaBrowser(content);
  }
  function stopPreviewAudio() {
    const audio = state.previewAudio;
    state.previewAudio = null;
    if (!audio) return;
    try {
      audio.pause();
      audio.src = "";
    } catch {
    }
  }
  function setPreviewStatus(voiceId, status) {
    if (isDisposed()) return;
    const next = { ...snapshot.ttsPreviewStatus || {} };
    if (!status || status === "idle") delete next[voiceId];
    else next[voiceId] = status;
    setSnapshot({ ttsPreviewStatus: next });
  }
  function stopPreview() {
    const abort = state.previewAbort;
    state.previewAbort = null;
    if (abort) {
      try {
        abort.abort();
      } catch {
      }
    }
    stopPreviewAudio();
    if (!isDisposed()) setSnapshot({ ttsPreviewingId: "" });
  }
  async function playPreviewAudio(voiceId, signal) {
    const response = await fetch(hostUrl(HOST_TTS_VOICE_PREVIEW_AUDIO), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ voiceId }),
      signal
    });
    if (!response.ok) return false;
    const blob = await response.blob();
    if (!blob || blob.size < 1e3) return false;
    const url = URL.createObjectURL(blob);
    if (signal && signal.aborted) {
      try {
        URL.revokeObjectURL(url);
      } catch {
      }
      return false;
    }
    stopHostAudio();
    stopPreviewAudio();
    const audio = new Audio(url);
    state.previewAudio = audio;
    const cleanup = () => {
      if (state.previewAudio === audio) state.previewAudio = null;
      try {
        URL.revokeObjectURL(url);
      } catch {
      }
    };
    audio.onended = cleanup;
    audio.onerror = cleanup;
    try {
      await audio.play();
    } catch {
      cleanup();
      return false;
    }
    return true;
  }
  async function previewVoice(voiceId) {
    if (!voiceId || typeof fetch !== "function" || typeof location === "undefined") {
      return { ok: false, error: "\u8BD5\u542C\u529F\u80FD\u4E0D\u53EF\u7528" };
    }
    stopPreview();
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    state.previewAbort = controller;
    const signal = controller ? controller.signal : void 0;
    if (!isDisposed()) setSnapshot({ ttsPreviewingId: voiceId });
    setPreviewStatus(voiceId, "pending");
    try {
      let data = null;
      try {
        data = await postHostJson(HOST_TTS_VOICE_PREVIEW, { voiceId }, signal);
      } catch (error) {
        if (signal && signal.aborted) return { ok: false, cancelled: true };
        return { ok: false, error: error instanceof Error ? error.message : "\u8BD5\u542C\u751F\u6210\u5931\u8D25" };
      }
      const startedAt = Date.now();
      while (true) {
        if (signal && signal.aborted) return { ok: false, cancelled: true };
        if (data && data.status === "ready") break;
        if (data && data.status === "error") {
          return { ok: false, error: data && data.error || "\u8BD5\u542C\u751F\u6210\u5931\u8D25" };
        }
        if (data && data.status === "cancelled") {
          setPreviewStatus(voiceId, "error");
          return { ok: false, error: "\u8BD5\u542C\u4EFB\u52A1\u88AB\u65B0\u7684\u8BF7\u6C42\u53D6\u6D88\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u8BD5\u542C" };
        }
        if (Date.now() - startedAt > TTS_PREVIEW_WAIT_MAX_MS) {
          setPreviewStatus(voiceId, "error");
          return { ok: false, error: "\u8BD5\u542C\u751F\u6210\u8D85\u65F6\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5" };
        }
        setPreviewStatus(voiceId, "running");
        await sleep(TTS_PREVIEW_POLL_MS);
        if (signal && signal.aborted) return { ok: false, cancelled: true };
        try {
          data = await postHostJson(HOST_TTS_VOICE_PREVIEW_STATUS, { voiceId }, signal);
        } catch (error) {
          if (signal && signal.aborted) return { ok: false, cancelled: true };
          return { ok: false, error: error instanceof Error ? error.message : "\u8BD5\u542C\u72B6\u6001\u67E5\u8BE2\u5931\u8D25" };
        }
      }
      setPreviewStatus(voiceId, "ready");
      const played = await playPreviewAudio(voiceId, signal);
      if (signal && signal.aborted) return { ok: false, cancelled: true };
      if (!played) {
        setPreviewStatus(voiceId, "error");
        return { ok: false, error: "\u8BD5\u542C\u97F3\u9891\u64AD\u653E\u5931\u8D25" };
      }
      return { ok: true };
    } catch (error) {
      if (signal && signal.aborted) return { ok: false, cancelled: true };
      setPreviewStatus(voiceId, "error");
      return { ok: false, error: error instanceof Error ? error.message : "\u8BD5\u542C\u5931\u8D25" };
    } finally {
      if (state.previewAbort === controller) state.previewAbort = null;
      if (!isDisposed()) setSnapshot({ ttsPreviewingId: "" });
    }
  }
  async function setTtsReplyMode(mode) {
    const data = await postHostJson(HOST_TTS_MODE, { mode });
    applyVoicePayload(data);
    return data;
  }
  function enableTts() {
    if (!ttsSupported || snapshot.ttsEnabled) return snapshot.ttsEnabled;
    writeStoredValue(TTS_STORAGE_KEY, "1");
    setSnapshot({ ttsEnabled: true });
    return true;
  }
  function applyVoicePayload(data) {
    if (!data || typeof data !== "object") return;
    const next = {};
    if (typeof data.provider === "string") next.ttsProvider = data.provider;
    if (typeof data.replyMode === "string") next.ttsReplyMode = data.replyMode;
    if (typeof data.fastAvailable === "boolean") next.ttsFastAvailable = data.fastAvailable;
    if (typeof data.hqAvailable === "boolean") next.ttsHqAvailable = data.hqAvailable;
    if (typeof data.previewText === "string") next.ttsPreviewText = data.previewText;
    if (typeof data.selectedVoiceId === "string") next.ttsVoiceId = data.selectedVoiceId;
    if (Array.isArray(data.voices)) {
      next.ttsVoices = data.voices;
      const status = { ...snapshot.ttsPreviewStatus || {} };
      for (const voice of data.voices) {
        if (!voice || typeof voice.id !== "string") continue;
        if (voice.previewReady === true || voice.previewStatus === "ready") status[voice.id] = "ready";
        else if (voice.previewStatus === "pending" || voice.previewStatus === "running") status[voice.id] = voice.previewStatus;
        else if (voice.previewStatus === "error") status[voice.id] = "error";
        else delete status[voice.id];
      }
      next.ttsPreviewStatus = status;
    }
    if (Object.keys(next).length > 0 && !isDisposed()) setSnapshot(next);
  }
  async function refreshVoices() {
    if (typeof fetch !== "function" || typeof location === "undefined") return null;
    const data = await postHostJson("task-interview/api/tts/voices", {});
    applyVoicePayload(data);
    return data;
  }
  async function setTtsVoice(voiceId) {
    const data = await postHostJson("task-interview/api/tts/voice/select", { voiceId });
    applyVoicePayload(data);
    return data;
  }
  async function saveTtsVoice(payload) {
    const data = await postHostJson("task-interview/api/tts/voice/save", payload);
    applyVoicePayload(data);
    return data;
  }
  async function deleteTtsVoice(voiceId) {
    const data = await postHostJson("task-interview/api/tts/voice/delete", { voiceId });
    applyVoicePayload(data);
    return data;
  }
  function handlePageHide() {
    clearTimer("autoStopTimer");
    clearTimer("levelTimer");
    clearTimer("preparePollTimer");
    clearTimer("transcribeTimer");
    state.transcribeStartedAt = 0;
    clearSpeechWatchdog();
    cancelSpeechSilently();
    stopPreview();
    const recording = state.recording;
    state.recording = null;
    if (recording) {
      try {
        void recording.dispose();
      } catch {
      }
    }
    if (state.transcribeAbort) {
      const abort = state.transcribeAbort;
      state.transcribeAbort = null;
      try {
        abort.abort();
      } catch {
      }
    }
    setSnapshot({ listening: false, level: 0, transcribing: false, transcribingElapsedMs: 0, speaking: false, ttsSynthesizing: false, ttsPreviewingId: "" });
  }
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener("pagehide", handlePageHide);
  }
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "hidden") return;
      cancelSpeechSilently();
      if (!isDisposed()) setSnapshot({ speaking: false });
    });
  }
  const actions = Object.freeze({
    prepare,
    startListening,
    stopListening,
    cancelListening,
    setLanguage,
    setTranscriptHandler,
    ackAutoStop() {
      if (snapshot.autoStopped) setSnapshot({ autoStopped: false });
    },
    clearError() {
      if (snapshot.error) setSnapshot({ error: null });
    },
    speak,
    stopSpeaking,
    toggleTts,
    enableTts,
    setTtsReplyMode,
    previewVoice,
    stopPreview,
    refreshVoices,
    setTtsVoice,
    saveTtsVoice,
    deleteTtsVoice
  });
  return {
    getSnapshot,
    subscribe,
    actions
  };
}

// task-brief/src/client/pages/InterviewPage.jsx
var React9 = __toESM(require("react"), 1);

// task-brief/src/client/pages/TopBar.jsx
var React2 = __toESM(require("react"), 1);

// task-brief/src/client/pages/shared.jsx
var DURATIONS = [5, 10, 15, 20, 30, 45, 60];
var MAX_ATTACHMENT_CHARS = 2e4;
var MAX_ATTACHMENTS = 6;
var TEXT_EXTENSIONS = /* @__PURE__ */ new Set([
  ".txt",
  ".md",
  ".markdown",
  ".json",
  ".csv",
  ".tsv",
  ".js",
  ".mjs",
  ".cjs",
  ".jsx",
  ".ts",
  ".tsx",
  ".py",
  ".html",
  ".htm",
  ".css",
  ".scss",
  ".less",
  ".yaml",
  ".yml",
  ".toml",
  ".ini",
  ".conf",
  ".xml",
  ".log",
  ".sql",
  ".sh",
  ".bash",
  ".java",
  ".go",
  ".rs",
  ".c",
  ".h",
  ".cpp",
  ".hpp",
  ".rb",
  ".php",
  ".vue",
  ".svelte",
  ".srt",
  ".vtt",
  ".env",
  ".gitignore",
  ".dockerfile"
]);
var SESSION_KEY = "dsh-task-interview/session";
var SESSION_TTL_MS = 6 * 60 * 60 * 1e3;
var BRIEF_SECTIONS = [
  { key: "title", label: "\u4EFB\u52A1\u540D", kind: "text", placeholder: "\u8FD8\u6CA1\u5B9A\u540D\uFF0C\u7EE7\u7EED\u804A\u4F1A\u8865\u4E0A" },
  { key: "summary", label: "\u9700\u6C42\u6982\u8FF0", kind: "text", placeholder: "\u8FD8\u5728\u4E86\u89E3\u6574\u4F53\u60C5\u51B5" },
  { key: "background", label: "\u80CC\u666F\u4E0E\u73B0\u72B6", kind: "text", placeholder: "\u8FD8\u6CA1\u804A\u5230\u4E3A\u4EC0\u4E48\u8981\u505A" },
  { key: "goals", label: "\u76EE\u6807\u4E0E\u6210\u529F\u6807\u51C6", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u8981\u8FBE\u6210\u4EC0\u4E48" },
  { key: "audience", label: "\u4F7F\u7528\u5BF9\u8C61\u4E0E\u573A\u666F", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u7ED9\u8C01\u7528" },
  { key: "deliverables", label: "\u4EA4\u4ED8\u7269", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u4EA4\u4ED8\u4EC0\u4E48" },
  { key: "scope", label: "\u8303\u56F4\u4E0E\u4E0D\u505A\u4EC0\u4E48", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u4E0D\u505A\u4EC0\u4E48" },
  { key: "workflow", label: "\u5173\u952E\u6D41\u7A0B", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u5177\u4F53\u600E\u4E48\u8D70\u4E00\u904D" },
  { key: "dataSources", label: "\u6570\u636E\u4E0E\u7CFB\u7EDF", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u6570\u636E\u4ECE\u54EA\u6765\u3001\u5BF9\u63A5\u4EC0\u4E48\u7CFB\u7EDF" },
  { key: "constraints", label: "\u7EA6\u675F\u6761\u4EF6", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u9650\u5236\u6761\u4EF6" },
  { key: "qualityBar", label: "\u8D28\u91CF\u4E0E\u9A8C\u6536", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u9A8C\u6536\u6807\u51C6" },
  { key: "materials", label: "\u5DF2\u6709\u6750\u6599", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u53EF\u7528\u7684\u6750\u6599" },
  { key: "timeline", label: "\u65F6\u95F4\u8981\u6C42", kind: "text", placeholder: "\u8FD8\u6CA1\u804A\u5230\u65F6\u95F4\u8981\u6C42" },
  { key: "assumptions", label: "\u9ED8\u8BA4\u5047\u8BBE\uFF08\u4E0B\u6E38\u81EA\u4E3B\u51B3\u5B9A\uFF09", kind: "list", placeholder: "\u6682\u65F6\u8FD8\u6CA1\u6709\u66FF\u4F60\u51B3\u5B9A\u7684\u9ED8\u8BA4\u503C" },
  { key: "risks", label: "\u98CE\u9669\u4E0E\u4F9D\u8D56", kind: "list", placeholder: "\u8FD8\u6CA1\u804A\u5230\u98CE\u9669\u548C\u4F9D\u8D56" },
  { key: "openQuestions", label: "\u5F85\u786E\u8BA4", kind: "list", placeholder: "\u6682\u65E0\u5F85\u786E\u8BA4\u4E8B\u9879" }
];
var EMPTY_BRIEF = Object.freeze({
  title: "",
  summary: "",
  background: "",
  goals: [],
  audience: [],
  deliverables: [],
  scope: [],
  workflow: [],
  dataSources: [],
  constraints: [],
  qualityBar: [],
  materials: [],
  timeline: "",
  assumptions: [],
  risks: [],
  openQuestions: [],
  nextActions: []
});
var TEXT_LIMITS = { title: 200, summary: 6e3, background: 4e3, timeline: 800 };
function emptyBrief() {
  const out = {};
  for (const key of Object.keys(EMPTY_BRIEF)) {
    out[key] = Array.isArray(EMPTY_BRIEF[key]) ? [] : "";
  }
  return out;
}
function asCleanString(value, maxLength = 2400) {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n?/g, "\n").trim().slice(0, maxLength);
}
function asCleanList(value, maxItems = 12, maxLength = 600) {
  const source = typeof value === "string" ? [value] : Array.isArray(value) ? value : [];
  const out = [];
  for (const entry of source) {
    const text = asCleanString(entry, maxLength);
    if (!text) continue;
    if (!out.includes(text)) out.push(text);
    if (out.length >= maxItems) break;
  }
  return out;
}
function normalizeBrief(raw) {
  const brief = emptyBrief();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return brief;
  for (const section of BRIEF_SECTIONS) {
    if (section.kind === "list") brief[section.key] = asCleanList(raw[section.key]);
    else brief[section.key] = asCleanString(raw[section.key], TEXT_LIMITS[section.key] ?? 2400);
  }
  brief.nextActions = asCleanList(raw.nextActions);
  return brief;
}
function hasContent(value) {
  if (Array.isArray(value)) return value.some((item) => String(item || "").trim().length > 0);
  return typeof value === "string" && value.trim().length > 0;
}
function briefFilledCount(brief) {
  if (!brief) return 0;
  let count = 0;
  for (const section of BRIEF_SECTIONS) {
    if (hasContent(brief[section.key])) count += 1;
  }
  return count;
}
function formatClock(ms) {
  const totalSeconds = Math.max(0, Math.ceil(Number(ms || 0) / 1e3));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}
function formatDuration(ms) {
  const totalMinutes = Math.max(0, Math.round(Number(ms || 0) / 6e4));
  if (totalMinutes >= 60) {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return minutes > 0 ? `${hours} \u5C0F\u65F6 ${minutes} \u5206\u949F` : `${hours} \u5C0F\u65F6`;
  }
  return `${totalMinutes || 1} \u5206\u949F`;
}
function formatDateTime(timestamp) {
  const value = Number(timestamp);
  if (!Number.isFinite(value) || value <= 0) return "";
  try {
    return new Date(value).toLocaleString("zh-CN", {
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch (err) {
    return "";
  }
}
function uid(prefix = "tb") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function normalizeMessages(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const item of list) {
    if (!item || typeof item !== "object") continue;
    const role = item.role === "user" ? "user" : "assistant";
    let text = typeof item.text === "string" ? item.text : "";
    if (!text) continue;
    if (role === "user" && text.length > 1600) {
      text = `${text.slice(0, 800).trimEnd()}

\u2026\uFF08\u968F\u6D88\u606F\u53D1\u9001\u7684\u9644\u4EF6\u5185\u5BB9\u5DF2\u7701\u7565\uFF09`;
    }
    const message = {
      id: typeof item.id === "string" && item.id ? item.id : uid("msg"),
      role,
      text,
      at: Number(item.at) || Date.now()
    };
    if (typeof item.kind === "string") message.kind = item.kind;
    if (Array.isArray(item.attachments)) {
      message.attachments = item.attachments.filter((name) => typeof name === "string" && name);
    }
    out.push(message);
  }
  return out;
}
function stripForSpeech(text) {
  return String(text || "").replace(/```[\s\S]*?```/g, " ").replace(/`([^`]*)`/g, "$1").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/^[#>\-*+\s]+/gm, " ").replace(/[*_~|]/g, "").replace(/【[^】]*】/g, " ").replace(/\s+/g, " ").trim().slice(0, 600);
}
function fileExtension(name) {
  const value = String(name || "");
  const index = value.lastIndexOf(".");
  if (index <= 0) return "";
  return value.slice(index).toLowerCase();
}
function formatBytes(bytes) {
  const size = Number(bytes);
  if (!Number.isFinite(size) || size <= 0) return "";
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
function readStoredSession() {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return null;
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (!data || typeof data.interviewId !== "string" || !data.interviewId) return null;
    if (Date.now() - (Number(data.savedAt) || 0) > SESSION_TTL_MS) return null;
    return data;
  } catch (err) {
    return null;
  }
}
function storeSession(data) {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return;
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...data, savedAt: Date.now() }));
  } catch (err) {
  }
}
function clearStoredSession() {
  try {
    if (typeof window === "undefined" || !window.sessionStorage) return;
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch (err) {
  }
}
function errorText(err) {
  if (!err) return "\u64CD\u4F5C\u6CA1\u6709\u5B8C\u6210\uFF0C\u8BF7\u91CD\u8BD5\u3002";
  if (err.code === "aborted") return "";
  if (err.code === "interview-not-found") return "\u8FD9\u6B21\u8BBF\u8C08\u5DF2\u7ECF\u5931\u6548\uFF0C\u8BF7\u91CD\u65B0\u5F00\u59CB\u4E00\u6B21\u8BBF\u8C08\u3002";
  if (err.code === "too-early") return "\u8BBF\u8C08\u65F6\u957F\u8FD8\u6CA1\u5230\uFF0C\u5148\u7EE7\u7EED\u804A\u4E00\u4F1A\u513F\u5427\u3002";
  if (err.code === "busy") return "\u4E0A\u4E00\u6761\u6D88\u606F\u8FD8\u5728\u5904\u7406\u4E2D\uFF0C\u7A0D\u7B49\u7247\u523B\u518D\u8BD5\u3002";
  if (err.code === "ended") return "\u8FD9\u6B21\u8BBF\u8C08\u5DF2\u7ECF\u7ED3\u675F\uFF0C\u53EF\u4EE5\u91CD\u65B0\u5F00\u59CB\u4E00\u6B21\u8BBF\u8C08\u3002";
  if (err.code === "bad-duration") return "\u8BF7\u9009\u62E9 1 \u5230 180 \u5206\u949F\u4E4B\u95F4\u7684\u8BBF\u8C08\u65F6\u957F\u3002";
  if (err.name === "AbortError") return "";
  if (typeof err.message === "string" && err.message.trim()) return err.message.trim();
  return "\u7F51\u7EDC\u8FDE\u63A5\u4E0D\u7A33\u5B9A\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002";
}
function classNames(...values) {
  return values.filter(Boolean).join(" ");
}

// task-brief/src/client/pages/Icons.jsx
var React = __toESM(require("react"), 1);
function Svg({ size = 18, className, children, viewBox = "0 0 24 24" }) {
  return /* @__PURE__ */ React.createElement(
    "svg",
    {
      className,
      width: size,
      height: size,
      viewBox,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.7",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false"
    },
    children
  );
}
function MicIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "3", width: "6", height: "11", rx: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M5.5 11.5a6.5 6.5 0 0 0 13 0" }), /* @__PURE__ */ React.createElement("path", { d: "M12 18v3" }), /* @__PURE__ */ React.createElement("path", { d: "M8.5 21h7" }));
}
function StopIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("rect", { x: "6.5", y: "6.5", width: "11", height: "11", rx: "2.5", fill: "currentColor", stroke: "none" }));
}
function SendIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 19V5" }), /* @__PURE__ */ React.createElement("path", { d: "m6 11 6-6 6 6" }));
}
function PaperclipIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "m20 11.5-7.6 7.6a4.8 4.8 0 0 1-6.8-6.8l8.3-8.3a3.2 3.2 0 0 1 4.5 4.5l-8.2 8.2a1.7 1.7 0 0 1-2.4-2.4l7.1-7.1" }));
}
function VolumeIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4 9.5h3.5L13 5v14l-5.5-4.5H4z" }), /* @__PURE__ */ React.createElement("path", { d: "M16.5 8.5a5 5 0 0 1 0 7" }), /* @__PURE__ */ React.createElement("path", { d: "M18.8 6.2a8.2 8.2 0 0 1 0 11.6" }));
}
function VolumeOffIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4 9.5h3.5L13 5v14l-5.5-4.5H4z" }), /* @__PURE__ */ React.createElement("path", { d: "m16.5 9.5 5 5" }), /* @__PURE__ */ React.createElement("path", { d: "m21.5 9.5-5 5" }));
}
function WaveIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M3 12h2" }), /* @__PURE__ */ React.createElement("path", { d: "M7 8.5v7" }), /* @__PURE__ */ React.createElement("path", { d: "M11 5.5v13" }), /* @__PURE__ */ React.createElement("path", { d: "M15 8.5v7" }), /* @__PURE__ */ React.createElement("path", { d: "M19 10.5v3" }));
}
function SparkIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 3.5c.6 4.2 2.4 6 6.5 6.5-4.1.6-5.9 2.4-6.5 6.5-.6-4.1-2.4-5.9-6.5-6.5 4.1-.5 5.9-2.3 6.5-6.5Z" }), /* @__PURE__ */ React.createElement("path", { d: "M18.5 15.5c.3 2 1.2 2.9 3 3.2-1.8.4-2.7 1.3-3 3.3-.3-2-1.2-2.9-3-3.3 1.8-.3 2.7-1.2 3-3.2Z" }));
}
function ClockIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7.5V12l3.2 2" }));
}
function CheckIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "m5 12.5 4.2 4.2L19 6.5" }));
}
function CheckCircleIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ React.createElement("path", { d: "m8.5 12.2 2.4 2.4 4.6-4.9" }));
}
function XIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "m6.5 6.5 11 11" }), /* @__PURE__ */ React.createElement("path", { d: "m17.5 6.5-11 11" }));
}
function AlertIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 4.2 21 19.5H3z" }), /* @__PURE__ */ React.createElement("path", { d: "M12 9.6v4.2" }), /* @__PURE__ */ React.createElement("path", { d: "M12 16.6h.01" }));
}
function InfoIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 11v5" }), /* @__PURE__ */ React.createElement("path", { d: "M12 8h.01" }));
}
function RefreshIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M4.5 11a7.5 7.5 0 0 1 12.6-4.6L20 9.2" }), /* @__PURE__ */ React.createElement("path", { d: "M20 4.5v4.7h-4.7" }), /* @__PURE__ */ React.createElement("path", { d: "M19.5 13a7.5 7.5 0 0 1-12.6 4.6L4 14.8" }), /* @__PURE__ */ React.createElement("path", { d: "M4 19.5v-4.7h4.7" }));
}
function DownloadIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 4v10" }), /* @__PURE__ */ React.createElement("path", { d: "m7.5 10 4.5 4.5L16.5 10" }), /* @__PURE__ */ React.createElement("path", { d: "M5 19.5h14" }));
}
function PlayIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M8 5.5 18 12 8 18.5z", fill: "currentColor", stroke: "none" }));
}
function ArrowRightIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M5 12h13" }), /* @__PURE__ */ React.createElement("path", { d: "m13 7 5 5-5 5" }));
}
function ArrowDownIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M12 5v13" }), /* @__PURE__ */ React.createElement("path", { d: "m6.5 12.5 5.5 5.5 5.5-5.5" }));
}
function FileIcon(props) {
  return /* @__PURE__ */ React.createElement(Svg, { ...props }, /* @__PURE__ */ React.createElement("path", { d: "M6 3.5h7l5 5v12H6z" }), /* @__PURE__ */ React.createElement("path", { d: "M13 3.5v5h5" }), /* @__PURE__ */ React.createElement("path", { d: "M9 13h6" }), /* @__PURE__ */ React.createElement("path", { d: "M9 16.5h4" }));
}

// task-brief/src/client/pages/TopBar.jsx
function TopBar({
  phase,
  deadline,
  durationMs,
  canConclude,
  busy,
  onConclude,
  onEnd,
  onTimeUp
}) {
  const [now, setNow] = React2.useState(() => Date.now());
  const timeUpFiredRef = React2.useRef(false);
  const onTimeUpRef = React2.useRef(onTimeUp);
  onTimeUpRef.current = onTimeUp;
  const remaining = deadline ? Math.max(0, deadline - now) : 0;
  const total = Math.max(1e3, Number(durationMs) || 0);
  const ratio = Math.min(1, Math.max(0, remaining / total));
  const isConcluding = phase === "concluding";
  const isOvertime = phase === "overtime" || remaining <= 0;
  const critical = !isConcluding && remaining > 0 && remaining <= 60 * 1e3;
  React2.useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 500);
    return () => window.clearInterval(timer);
  }, [deadline]);
  React2.useEffect(() => {
    timeUpFiredRef.current = false;
    setNow(Date.now());
  }, [deadline]);
  React2.useEffect(() => {
    if (remaining > 0 || timeUpFiredRef.current) return;
    timeUpFiredRef.current = true;
    if (typeof onTimeUpRef.current === "function") onTimeUpRef.current();
  }, [remaining]);
  const statusLabel = isConcluding ? "\u6B63\u5728\u751F\u6210\u7ED3\u8BBA" : phase === "ended" ? "\u5DF2\u7ED3\u675F" : isOvertime ? "\u65F6\u957F\u5DF2\u5230" : "\u8FDB\u884C\u4E2D";
  const statusTone = isConcluding ? "accent" : phase === "ended" ? "muted" : isOvertime ? "amber" : "live";
  return /* @__PURE__ */ React2.createElement("header", { className: "tb-topbar" }, /* @__PURE__ */ React2.createElement("div", { className: "tb-topbar-left" }, /* @__PURE__ */ React2.createElement("div", { className: "tb-topbar-titles" }, /* @__PURE__ */ React2.createElement("span", { className: "tb-topbar-eyebrow" }, "\u4EFB\u52A1\u5E03\u7F6E"), /* @__PURE__ */ React2.createElement("h1", { className: "tb-topbar-title" }, "\u9700\u6C42\u8BBF\u8C08")), /* @__PURE__ */ React2.createElement("span", { className: classNames("tb-status", `is-${statusTone}`) }, /* @__PURE__ */ React2.createElement("span", { className: "tb-status-dot" }), statusLabel)), /* @__PURE__ */ React2.createElement(
    "div",
    {
      className: classNames(
        "tb-countdown",
        critical && "is-critical",
        isConcluding && "is-concluding",
        isOvertime && !critical && "is-overtime"
      ),
      role: "timer",
      "aria-label": `\u5269\u4F59\u65F6\u95F4 ${formatClock(remaining)}`
    },
    /* @__PURE__ */ React2.createElement("div", { className: "tb-countdown-top" }, /* @__PURE__ */ React2.createElement("span", { className: "tb-countdown-label" }, remaining <= 0 ? "\u65F6\u95F4\u5230" : "\u5269\u4F59\u65F6\u95F4"), /* @__PURE__ */ React2.createElement("span", { className: "tb-countdown-value" }, formatClock(remaining))),
    /* @__PURE__ */ React2.createElement("div", { className: "tb-countdown-track" }, /* @__PURE__ */ React2.createElement("span", { className: "tb-countdown-bar", style: { width: `${ratio * 100}%` } }))
  ), /* @__PURE__ */ React2.createElement("div", { className: "tb-topbar-actions" }, (isOvertime || isConcluding) && !isConcluding ? /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "tb-btn tb-btn-primary tb-conclude-btn",
      onClick: onConclude,
      disabled: busy,
      title: busy ? "\u8BF7\u7B49\u5F53\u524D\u56DE\u590D\u5B8C\u6210" : "\u6839\u636E\u76EE\u524D\u7684\u5BF9\u8BDD\u751F\u6210\u6B63\u5F0F\u7ED3\u8BBA"
    },
    /* @__PURE__ */ React2.createElement(SparkIcon, { size: 15 }),
    "\u751F\u6210\u7ED3\u8BBA"
  ) : null, isConcluding ? /* @__PURE__ */ React2.createElement("span", { className: "tb-concluding-pill", "aria-live": "polite" }, /* @__PURE__ */ React2.createElement("span", { className: "tb-spin" }), "\u6B63\u5728\u751F\u6210\u7ED3\u8BBA") : null, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost tb-end-btn", onClick: onEnd }, "\u7ED3\u675F\u8BBF\u8C08")));
}

// task-brief/src/client/pages/ChatPanel.jsx
var React3 = __toESM(require("react"), 1);
var SUGGESTIONS = [
  "\u6211\u60F3\u505A\u4E00\u4E2A\u7ED9\u8FD0\u8425\u540C\u5B66\u7528\u7684\u6570\u636E\u770B\u677F\u3002",
  "\u4EA4\u4ED8\u7269\u662F\u4E00\u4E2A\u80FD\u8DD1\u8D77\u6765\u7684\u7F51\u9875\u5E94\u7528\uFF0C\u52A0\u4E00\u4EFD\u4F7F\u7528\u8BF4\u660E\u3002",
  "\u4E0B\u5468\u4E94\u4E4B\u524D\u8981\u80FD\u4E0A\u7EBF\u7ED9\u5BA2\u6237\u770B\u3002"
];
function MessageAvatar({ role }) {
  return /* @__PURE__ */ React3.createElement("span", { className: classNames("tb-msg-avatar", role === "user" ? "is-user" : "is-assistant"), "aria-hidden": "true" }, role === "user" ? "\u4F60" : /* @__PURE__ */ React3.createElement(SparkIcon, { size: 14 }));
}
function MessageRow({ message }) {
  const isUser = message.role === "user";
  const isConclusion = message.kind === "conclusion";
  return /* @__PURE__ */ React3.createElement(
    "div",
    {
      className: classNames(
        "tb-msg",
        isUser ? "tb-msg-user" : "tb-msg-assistant",
        isConclusion && "tb-msg-conclusion",
        message.kind === "failed" && "tb-msg-failed"
      )
    },
    /* @__PURE__ */ React3.createElement(MessageAvatar, { role: message.role }),
    /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-main" }, isConclusion ? /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-tag" }, /* @__PURE__ */ React3.createElement(SparkIcon, { size: 12 }), "\u7ED3\u8BBA\u8349\u7A3F") : null, /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-bubble" }, /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-text" }, message.text), Array.isArray(message.attachments) && message.attachments.length > 0 ? /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-attachments" }, message.attachments.map((name) => /* @__PURE__ */ React3.createElement("span", { key: name, className: "tb-msg-attachment" }, /* @__PURE__ */ React3.createElement(MicIcon, { size: 11 }), name))) : null))
  );
}
function TypingRow() {
  return /* @__PURE__ */ React3.createElement("div", { className: "tb-msg tb-msg-assistant tb-msg-typing", "aria-label": "\u8BBF\u8C08\u5458\u6B63\u5728\u6574\u7406" }, /* @__PURE__ */ React3.createElement(MessageAvatar, { role: "assistant" }), /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-main" }, /* @__PURE__ */ React3.createElement("div", { className: "tb-typing", "aria-hidden": "true" }, /* @__PURE__ */ React3.createElement("span", null), /* @__PURE__ */ React3.createElement("span", null), /* @__PURE__ */ React3.createElement("span", null))));
}
function StreamingRow({ text }) {
  return /* @__PURE__ */ React3.createElement("div", { className: "tb-msg tb-msg-assistant" }, /* @__PURE__ */ React3.createElement(MessageAvatar, { role: "assistant" }), /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-main" }, /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-bubble" }, /* @__PURE__ */ React3.createElement("div", { className: "tb-msg-text" }, text, /* @__PURE__ */ React3.createElement("span", { className: "tb-caret", "aria-hidden": "true" })))));
}
function ChatPanel({
  messages,
  streaming,
  thinking,
  sendError,
  phase,
  onRetry,
  onRestart,
  onUseSuggestion
}) {
  const scrollRef = React3.useRef(null);
  const atBottomRef = React3.useRef(true);
  const [showJump, setShowJump] = React3.useState(false);
  const scrollToBottom = React3.useCallback((smooth) => {
    const node = scrollRef.current;
    if (!node) return;
    try {
      node.scrollTo({ top: node.scrollHeight, behavior: smooth ? "smooth" : "auto" });
    } catch (err) {
      node.scrollTop = node.scrollHeight;
    }
    atBottomRef.current = true;
    setShowJump(false);
  }, []);
  React3.useEffect(() => {
    if (atBottomRef.current) scrollToBottom(false);
    else setShowJump(true);
  }, [messages, streaming, thinking, scrollToBottom]);
  React3.useEffect(() => {
    scrollToBottom(false);
  }, [scrollToBottom]);
  function handleScroll() {
    const node = scrollRef.current;
    if (!node) return;
    const distance = node.scrollHeight - node.scrollTop - node.clientHeight;
    const nearBottom = distance < 96;
    atBottomRef.current = nearBottom;
    setShowJump(!nearBottom);
  }
  const showGuide = messages.length <= 1 && !streaming && !thinking;
  return /* @__PURE__ */ React3.createElement("section", { className: "tb-chat", "aria-label": "\u5BF9\u8BDD" }, /* @__PURE__ */ React3.createElement("div", { className: "tb-col-head" }, /* @__PURE__ */ React3.createElement("div", null, /* @__PURE__ */ React3.createElement("span", { className: "tb-col-eyebrow" }, "\u5BF9\u8BDD"), /* @__PURE__ */ React3.createElement("h2", { className: "tb-col-title" }, "\u9700\u6C42\u8BBF\u8C08")), /* @__PURE__ */ React3.createElement("span", { className: "tb-chat-hint" }, thinking ? "\u6B63\u5728\u6574\u7406\u2026" : phase === "concluding" ? "\u6B63\u5728\u6536\u5C3E" : "\u8BF4\u6E05\u80CC\u666F\u3001\u5BF9\u8C61\u548C\u4EA4\u4ED8\u7269")), /* @__PURE__ */ React3.createElement("div", { className: "tb-messages tb-scroll", ref: scrollRef, onScroll: handleScroll }, messages.map((message) => /* @__PURE__ */ React3.createElement(MessageRow, { key: message.id, message })), thinking ? /* @__PURE__ */ React3.createElement(TypingRow, null) : null, streaming ? /* @__PURE__ */ React3.createElement(StreamingRow, { text: streaming }) : null, showGuide ? /* @__PURE__ */ React3.createElement("div", { className: "tb-chat-guide" }, /* @__PURE__ */ React3.createElement("p", null, "\u4E0D\u77E5\u9053\u600E\u4E48\u5F00\u5934\uFF1F\u53EF\u4EE5\u76F4\u63A5\u8BF4\u4E00\u53E5\uFF1A"), /* @__PURE__ */ React3.createElement("div", { className: "tb-chat-suggestions" }, SUGGESTIONS.map((text) => /* @__PURE__ */ React3.createElement(
    "button",
    {
      key: text,
      type: "button",
      className: "tb-suggestion",
      onClick: () => onUseSuggestion && onUseSuggestion(text)
    },
    text
  )))) : null, sendError ? /* @__PURE__ */ React3.createElement("div", { className: "tb-chat-error", role: "alert" }, /* @__PURE__ */ React3.createElement("div", { className: "tb-chat-error-head" }, /* @__PURE__ */ React3.createElement(AlertIcon, { size: 15 }), /* @__PURE__ */ React3.createElement("strong", null, "\u8FD9\u6761\u6D88\u606F\u6CA1\u6709\u53D1\u51FA\u53BB")), /* @__PURE__ */ React3.createElement("p", null, sendError.message), /* @__PURE__ */ React3.createElement("div", { className: "tb-chat-error-actions" }, sendError.retryable && typeof onRetry === "function" ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "tb-btn tb-btn-primary tb-btn-sm", onClick: onRetry }, /* @__PURE__ */ React3.createElement(RefreshIcon, { size: 14 }), "\u91CD\u8BD5") : null, sendError.restart && typeof onRestart === "function" ? /* @__PURE__ */ React3.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost tb-btn-sm", onClick: onRestart }, "\u91CD\u65B0\u5F00\u59CB\u8BBF\u8C08") : null)) : null, showJump ? /* @__PURE__ */ React3.createElement(
    "button",
    {
      type: "button",
      className: "tb-jump-bottom",
      onClick: () => scrollToBottom(true),
      "aria-label": "\u56DE\u5230\u6700\u65B0\u6D88\u606F"
    },
    /* @__PURE__ */ React3.createElement(ArrowDownIcon, { size: 15 }),
    "\u6700\u65B0\u6D88\u606F"
  ) : null));
}

// task-brief/src/client/pages/BriefPanel.jsx
var React4 = __toESM(require("react"), 1);
function SectionBody({ value }) {
  if (Array.isArray(value)) {
    return /* @__PURE__ */ React4.createElement("ul", { className: "tb-brief-list" }, value.map((item, index) => /* @__PURE__ */ React4.createElement("li", { key: `${index}-${item.slice(0, 16)}` }, /* @__PURE__ */ React4.createElement("span", { className: "tb-brief-bullet", "aria-hidden": "true" }), /* @__PURE__ */ React4.createElement("span", null, item))));
  }
  return /* @__PURE__ */ React4.createElement("p", { className: "tb-brief-text" }, value);
}
function BriefSection({ section, value, token }) {
  const filled = hasContent(value);
  return /* @__PURE__ */ React4.createElement("article", { className: classNames("tb-brief-sec", filled ? "is-filled" : "is-empty") }, token ? /* @__PURE__ */ React4.createElement("span", { key: token, className: "tb-brief-flash", "aria-hidden": "true" }) : null, /* @__PURE__ */ React4.createElement("h3", { className: "tb-brief-sec-label" }, section.label), filled ? /* @__PURE__ */ React4.createElement(SectionBody, { value }) : /* @__PURE__ */ React4.createElement("p", { className: "tb-brief-placeholder" }, /* @__PURE__ */ React4.createElement("span", { className: "tb-brief-placeholder-dot", "aria-hidden": "true" }), section.placeholder));
}
function BriefPanel({ brief, completed, flashes, phase, concluded }) {
  const total = BRIEF_SECTIONS.length;
  const percent = Math.round(completed / total * 100);
  const hint = phase === "concluding" ? "\u6B63\u5728\u751F\u6210\u6B63\u5F0F\u7ED3\u8BBA\uFF0C\u6574\u7406\u5373\u5C06\u66F4\u65B0" : concluded ? "\u7ED3\u8BBA\u5DF2\u751F\u6210\uFF0C\u53EF\u4EE5\u7ED3\u675F\u8BBF\u8C08\u6216\u7EE7\u7EED\u8865\u5145" : "\u968F\u5BF9\u8BDD\u5B9E\u65F6\u66F4\u65B0\uFF0C\u968F\u65F6\u53EF\u4EE5\u8865\u5145";
  return /* @__PURE__ */ React4.createElement("section", { className: "tb-brief", "aria-label": "\u5B9E\u65F6\u9700\u6C42\u6574\u7406" }, /* @__PURE__ */ React4.createElement("header", { className: "tb-brief-head" }, /* @__PURE__ */ React4.createElement("div", { className: "tb-brief-head-row" }, /* @__PURE__ */ React4.createElement("div", null, /* @__PURE__ */ React4.createElement("span", { className: "tb-col-eyebrow" }, "\u9700\u6C42\u9762\u677F"), /* @__PURE__ */ React4.createElement("h2", { className: "tb-col-title" }, "\u5B9E\u65F6\u9700\u6C42\u6574\u7406")), /* @__PURE__ */ React4.createElement("div", { className: "tb-brief-score", "aria-label": `\u5DF2\u5B8C\u6210 ${completed} \u9879\uFF0C\u5171 ${total} \u9879` }, /* @__PURE__ */ React4.createElement("span", { className: "tb-brief-score-value" }, completed), /* @__PURE__ */ React4.createElement("span", { className: "tb-brief-score-total" }, "/", total))), /* @__PURE__ */ React4.createElement("div", { className: "tb-brief-progress", role: "progressbar", "aria-valuemin": 0, "aria-valuemax": total, "aria-valuenow": completed }, /* @__PURE__ */ React4.createElement("span", { className: "tb-brief-progress-bar", style: { width: `${percent}%` } })), /* @__PURE__ */ React4.createElement("p", { className: "tb-brief-status" }, completed >= total ? /* @__PURE__ */ React4.createElement(CheckCircleIcon, { size: 13 }) : /* @__PURE__ */ React4.createElement(InfoIcon, { size: 13 }), completed >= total ? `${total} \u9879\u4FE1\u606F\u5DF2\u6574\u7406\u5B8C\u6574` : hint)), /* @__PURE__ */ React4.createElement("div", { className: "tb-brief-body tb-scroll" }, BRIEF_SECTIONS.map((section) => /* @__PURE__ */ React4.createElement(
    BriefSection,
    {
      key: section.key,
      section,
      value: brief ? brief[section.key] : "",
      token: flashes ? flashes[section.key] : 0
    }
  )), /* @__PURE__ */ React4.createElement("p", { className: "tb-brief-foot" }, "\u8BBF\u8C08\u7ED3\u675F\u540E\uFF0C\u8FD9\u4EFD\u6574\u7406\u4F1A\u53D8\u6210\u5B8C\u6574\u7684\u9700\u6C42\u6587\u6863\u3002")));
}

// task-brief/src/client/pages/Composer.jsx
var React5 = __toESM(require("react"), 1);
var ACCEPT = Array.from(TEXT_EXTENSIONS).join(",") + ",text/*";
function Waveform({ level }) {
  const value = Math.max(0, Math.min(1, Number(level) || 0));
  const factors = [0.4, 0.72, 1, 0.66, 0.88, 0.52];
  return /* @__PURE__ */ React5.createElement("span", { className: "tb-wave", "aria-hidden": "true" }, factors.map((factor, index) => /* @__PURE__ */ React5.createElement("i", { key: index, style: { height: `${4 + Math.round(15 * factor * (0.3 + 0.7 * value))}px` } })));
}
function AttachmentChips({ attachments, onRemove }) {
  if (!attachments || attachments.length === 0) return null;
  return /* @__PURE__ */ React5.createElement("div", { className: "tb-attach-chips" }, attachments.map((file) => {
    const stateLabel = file.status === "reading" ? "\u8BFB\u53D6\u4E2D\u2026" : file.status === "error" ? file.error || "\u8BFB\u53D6\u5931\u8D25" : file.kind === "text" ? "\u5185\u5BB9\u5DF2\u8BFB\u53D6" : "\u4EC5\u53D1\u9001\u6587\u4EF6\u540D";
    return /* @__PURE__ */ React5.createElement(
      "span",
      {
        key: file.id,
        className: classNames("tb-attach-chip", file.status === "error" && "is-error"),
        title: file.truncated ? `\u6587\u4EF6\u8F83\u957F\uFF0C\u53EA\u8BFB\u53D6\u4E86\u524D ${MAX_ATTACHMENT_CHARS} \u5B57\u7B26` : stateLabel
      },
      file.status === "reading" ? /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React5.createElement(FileIcon, { size: 13 }),
      /* @__PURE__ */ React5.createElement("span", { className: "tb-attach-name" }, file.name),
      file.size ? /* @__PURE__ */ React5.createElement("span", { className: "tb-attach-size" }, formatBytes(file.size)) : null,
      /* @__PURE__ */ React5.createElement("span", { className: "tb-attach-state" }, file.truncated && file.status === "ready" ? "\u5DF2\u622A\u65AD" : stateLabel),
      /* @__PURE__ */ React5.createElement(
        "button",
        {
          type: "button",
          className: "tb-attach-remove",
          onClick: () => onRemove(file.id),
          "aria-label": `\u79FB\u9664\u9644\u4EF6 ${file.name}`
        },
        /* @__PURE__ */ React5.createElement(XIcon, { size: 12 })
      )
    );
  }));
}
function readFileAsBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(reader.error || new Error("\u8BFB\u53D6\u6587\u4EF6\u5931\u8D25"));
    reader.readAsDataURL(file);
  });
}
function voiceErrorText(error) {
  return error && typeof error.message === "string" && error.message ? error.message : "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5";
}
function VoiceManagerDialog({
  voices,
  selectedVoiceId,
  replyMode,
  fastAvailable,
  hqAvailable,
  previewStatus,
  previewingId,
  previewText,
  ttsEnabled,
  voiceActions,
  onClose,
  onNotice
}) {
  const [label, setLabel] = React5.useState("");
  const [mode, setMode] = React5.useState("design");
  const [instruct, setInstruct] = React5.useState("");
  const [refText, setRefText] = React5.useState("");
  const [refAudio, setRefAudio] = React5.useState(null);
  const [busy, setBusy] = React5.useState(false);
  const [modeBusy, setModeBusy] = React5.useState(false);
  const [error, setError] = React5.useState("");
  const [status, setStatus] = React5.useState("");
  const previewMap = previewStatus && typeof previewStatus === "object" ? previewStatus : {};
  const selectedVoice = voices.find((voice) => voice.id === selectedVoiceId) || null;
  const selectedVoiceLabel = selectedVoice ? selectedVoice.label : "";
  const shownPreviewText = typeof previewText === "string" && previewText.length > 0 ? previewText : "\u4F60\u597D\uFF0C\u6211\u662F\u4F60\u7684\u4EFB\u52A1\u5E03\u7F6E\u52A9\u624B\uFF0C\u54B1\u4EEC\u5148\u804A\u4EFB\u52A1\u5427\u3002";
  React5.useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape" && !busy && !modeBusy) onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [busy, modeBusy, onClose]);
  async function handleModeChange(nextMode) {
    if (nextMode === replyMode || modeBusy) return;
    if (!voiceActions || typeof voiceActions.setTtsReplyMode !== "function") {
      setError("\u8BED\u97F3\u6A21\u5F0F\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4\u63D2\u4EF6\u5DF2\u52A0\u8F7D");
      return;
    }
    setModeBusy(true);
    setError("");
    setStatus(nextMode === "fast" ? "\u6B63\u5728\u5207\u6362\u5230\u5FEB\u901F\u56DE\u590D\u2026" : "\u6B63\u5728\u5207\u6362\u5230\u9AD8\u8D28\u611F\u56DE\u590D\u2026");
    try {
      await voiceActions.setTtsReplyMode(nextMode);
      if (typeof voiceActions.enableTts === "function") voiceActions.enableTts();
      const label2 = nextMode === "fast" ? "\u5DF2\u5207\u6362\u4E3A\u5FEB\u901F\u56DE\u590D\uFF1A\u7EA6 1 \u79D2\u51FA\u58F0" : `\u5DF2\u5207\u6362\u4E3A\u9AD8\u8D28\u611F\u56DE\u590D\uFF1A\u4F7F\u7528\u300C${selectedVoiceLabel || "\u5F53\u524D\u97F3\u8272"}\u300D\uFF0C\u7EA6 20\u201345 \u79D2\u540E\u53F0\u5408\u6210`;
      setStatus(label2);
      if (typeof onNotice === "function") onNotice(nextMode === "fast" ? "AI \u56DE\u590D\u8BED\u97F3\uFF1A\u5FEB\u901F\u6A21\u5F0F" : "AI \u56DE\u590D\u8BED\u97F3\uFF1A\u9AD8\u8D28\u611F\u6A21\u5F0F");
    } catch (err) {
      setStatus("");
      setError(voiceErrorText(err));
    } finally {
      setModeBusy(false);
    }
  }
  async function handlePreview(voiceId, voiceLabel) {
    if (!voiceActions || typeof voiceActions.previewVoice !== "function") {
      setError("\u8BD5\u542C\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4\u63D2\u4EF6\u5DF2\u52A0\u8F7D");
      return;
    }
    setError("");
    setStatus(`\u6B63\u5728\u51C6\u5907\u300C${voiceLabel}\u300D\u7684\u8BD5\u542C\u2026\uFF08\u9996\u6B21\u4F1A\u5148\u751F\u6210\u97F3\u8272\u6570\u636E\uFF0C\u7EA6 20\u201345 \u79D2\uFF09`);
    try {
      const result = await voiceActions.previewVoice(voiceId);
      if (result && result.cancelled) {
        setStatus("");
        return;
      }
      if (result && result.ok) {
        setStatus(`\u6B63\u5728\u8BD5\u542C\u300C${voiceLabel}\u300D`);
      } else {
        setStatus("");
        setError(result && result.error || "\u8BD5\u542C\u751F\u6210\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5");
      }
    } catch (err) {
      setStatus("");
      setError(voiceErrorText(err));
    }
  }
  async function handleSelect(voiceId, voiceLabel) {
    if (!voiceActions || typeof voiceActions.setTtsVoice !== "function") {
      setError("\u97F3\u8272\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4\u63D2\u4EF6\u5DF2\u52A0\u8F7D");
      return;
    }
    setBusy(true);
    setError("");
    setStatus(`\u6B63\u5728\u5207\u6362\u5230\u300C${voiceLabel}\u300D\u2026`);
    try {
      await voiceActions.setTtsVoice(voiceId);
      if (typeof voiceActions.enableTts === "function") voiceActions.enableTts();
      setStatus(`\u5DF2\u5207\u6362\u4E3A\u300C${voiceLabel}\u300D\uFF0C\u56DE\u590D\u5C06\u4F7F\u7528\u8BE5\u97F3\u8272\uFF08\u9AD8\u8D28\u611F\u6A21\u5F0F\uFF09`);
      if (typeof onNotice === "function") onNotice(`AI \u56DE\u590D\u97F3\u8272\uFF1A${voiceLabel}`);
    } catch (err) {
      setStatus("");
      setError(voiceErrorText(err));
    } finally {
      setBusy(false);
    }
  }
  async function handleDelete(voiceId, voiceLabel) {
    if (typeof window !== "undefined" && typeof window.confirm === "function" && !window.confirm(`\u5220\u9664\u81EA\u5B9A\u4E49\u97F3\u8272\u300C${voiceLabel}\u300D\uFF1F`)) return;
    if (!voiceActions || typeof voiceActions.deleteTtsVoice !== "function") return;
    setBusy(true);
    setError("");
    setStatus(`\u6B63\u5728\u5220\u9664\u300C${voiceLabel}\u300D\u2026`);
    try {
      await voiceActions.deleteTtsVoice(voiceId);
      setStatus(`\u5DF2\u5220\u9664\u300C${voiceLabel}\u300D`);
    } catch (err) {
      setStatus("");
      setError(voiceErrorText(err));
    } finally {
      setBusy(false);
    }
  }
  async function handleAudioFile(event) {
    const file = event.target.files && event.target.files[0];
    event.target.value = "";
    if (!file) return;
    if (!/\.wav$/i.test(file.name) && file.type !== "audio/wav" && file.type !== "audio/x-wav") {
      setError("\u8BF7\u4E0A\u4F20 WAV \u683C\u5F0F\u7684\u53C2\u8003\u97F3\u9891\uFF0816bit PCM\uFF09");
      return;
    }
    if (file.size > 16 * 1024 * 1024) {
      setError("\u53C2\u8003\u97F3\u9891\u4E0D\u80FD\u8D85\u8FC7 16MB");
      return;
    }
    try {
      const base64 = await readFileAsBase64(file);
      setRefAudio({ name: file.name, size: file.size, base64 });
      setError("");
    } catch (err) {
      setError("\u8BFB\u53D6\u53C2\u8003\u97F3\u9891\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5");
    }
  }
  async function handleSave() {
    if (!voiceActions || typeof voiceActions.saveTtsVoice !== "function") {
      setError("\u97F3\u8272\u670D\u52A1\u4E0D\u53EF\u7528\uFF0C\u8BF7\u786E\u8BA4\u63D2\u4EF6\u5DF2\u52A0\u8F7D");
      return;
    }
    const trimmedLabel = label.trim();
    if (!trimmedLabel) {
      setError("\u8BF7\u586B\u5199\u97F3\u8272\u540D\u79F0");
      return;
    }
    const payload = { label: trimmedLabel, mode };
    if (mode === "design") {
      if (!instruct.trim()) {
        setError("\u8BF7\u586B\u5199\u97F3\u8272\u5C5E\u6027");
        return;
      }
      payload.instruct = instruct.trim();
    } else {
      if (!refAudio) {
        setError("\u8BF7\u4E0A\u4F20\u53C2\u8003\u97F3\u9891");
        return;
      }
      payload.refAudioBase64 = refAudio.base64;
      if (refText.trim()) payload.refText = refText.trim();
    }
    setBusy(true);
    setError("");
    setStatus("\u6B63\u5728\u751F\u6210\u56FA\u5B9A\u97F3\u8272\u6570\u636E\uFF08\u9996\u6B21\u52A0\u8F7D\u6A21\u578B\u8F83\u6162\uFF0CCPU \u4E0A\u53EF\u80FD\u9700\u8981\u6570\u5206\u949F\uFF09\u2026");
    try {
      const data = await voiceActions.saveTtsVoice(payload);
      const savedId = data && typeof data.savedVoiceId === "string" ? data.savedVoiceId : "";
      if (savedId && typeof voiceActions.enableTts === "function") voiceActions.enableTts();
      if (savedId && typeof voiceActions.setTtsVoice === "function" && data.selectedVoiceId !== savedId) {
        try {
          await voiceActions.setTtsVoice(savedId);
        } catch (err) {
          setError(`\u97F3\u8272\u5DF2\u4FDD\u5B58\uFF0C\u4F46\u5207\u6362\u5931\u8D25\uFF1A${voiceErrorText(err)}`);
        }
      }
      if (savedId && typeof voiceActions.previewVoice === "function") {
        void voiceActions.previewVoice(savedId);
      }
      setLabel("");
      setInstruct("");
      setRefText("");
      setRefAudio(null);
      setStatus(`\u5DF2\u4FDD\u5B58\u300C${trimmedLabel}\u300D\u5E76\u8BBE\u4E3A AI \u56DE\u590D\u97F3\u8272\uFF08\u9AD8\u8D28\u611F\u6A21\u5F0F\uFF09\uFF0C\u6B63\u5728\u751F\u6210\u8BD5\u542C\u2026`);
      if (typeof onNotice === "function") onNotice(`AI \u56DE\u590D\u97F3\u8272\uFF1A${trimmedLabel}`);
    } catch (err) {
      setStatus("");
      setError(voiceErrorText(err));
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ React5.createElement(
    "div",
    {
      className: "tb-modal tb-voice-modal",
      role: "presentation",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget && !busy) onClose();
      }
    },
    /* @__PURE__ */ React5.createElement("div", { className: "tb-dialog tb-voice-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "tb-voice-title" }, /* @__PURE__ */ React5.createElement("button", { type: "button", className: "tb-dialog-close", "aria-label": "\u5173\u95ED", onClick: () => {
      if (!busy) onClose();
    } }, /* @__PURE__ */ React5.createElement(XIcon, { size: 12 })), /* @__PURE__ */ React5.createElement("h2", { className: "tb-dialog-title", id: "tb-voice-title" }, "AI \u56DE\u590D\u97F3\u8272"), /* @__PURE__ */ React5.createElement("p", { className: "tb-dialog-text" }, "\u70B9\u4EFB\u610F\u97F3\u8272\u5373\u53EF\u8BD5\u542C\uFF08\u793A\u4F8B\u6587\u6848\uFF1A\u300C", shownPreviewText, "\u300D\uFF09\u3002\u9ED8\u8BA4\u5FEB\u901F\u56DE\u590D\u7EA6 1 \u79D2\u51FA\u58F0\uFF1B\u9009\u9AD8\u8D28\u611F\u56DE\u590D\u6216\u70B9\u300C\u4F7F\u7528\u300D\u67D0\u4E2A\u97F3\u8272\u540E\uFF0C\u56DE\u590D\u4F1A\u7528\u8BE5\u97F3\u8272\u5728\u540E\u53F0\u5408\u6210\uFF0C\u7EA6 20\u201345 \u79D2\u3002"), fastAvailable || hqAvailable ? /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-modes", role: "radiogroup", "aria-label": "\u56DE\u590D\u8BED\u97F3\u6A21\u5F0F" }, /* @__PURE__ */ React5.createElement(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": replyMode === "fast",
        className: classNames("tb-voice-mode", replyMode === "fast" && "is-active"),
        onClick: () => handleModeChange("fast"),
        disabled: !fastAvailable || busy || modeBusy,
        title: fastAvailable ? "\u8F7B\u91CF\u8BED\u97F3\uFF0C\u7EA6 1 \u79D2\u51FA\u58F0" : "\u672C\u673A\u5FEB\u901F\u8BED\u97F3\u4E0D\u53EF\u7528"
      },
      /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-head" }, /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-title" }, "\u5FEB\u901F\u56DE\u590D"), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-tag" }, "\u63A8\u8350"), replyMode === "fast" ? /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-check" }, "\u4F7F\u7528\u4E2D") : null),
      /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-desc" }, "\u8F7B\u91CF\u8BED\u97F3\uFF0C\u7EA6 1 \u79D2\u51FA\u58F0\uFF1B\u97F3\u8272\u56FA\u5B9A\u4E3A\u672C\u673A\u4E2D\u6587\u5973\u58F0\u3002")
    ), /* @__PURE__ */ React5.createElement(
      "button",
      {
        type: "button",
        role: "radio",
        "aria-checked": replyMode === "hq",
        className: classNames("tb-voice-mode", replyMode === "hq" && "is-active"),
        onClick: () => handleModeChange("hq"),
        disabled: !hqAvailable || busy || modeBusy,
        title: hqAvailable ? "\u4F7F\u7528\u9009\u4E2D\u7684\u97F3\u8272\uFF0C\u540E\u53F0\u5408\u6210\uFF0C\u7EA6 20\u201345 \u79D2" : "OmniVoice \u8BED\u97F3\u540E\u7AEF\u4E0D\u53EF\u7528"
      },
      /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-head" }, /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-title" }, "\u9AD8\u8D28\u611F\u56DE\u590D"), replyMode === "hq" ? /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-check" }, "\u4F7F\u7528\u4E2D") : null),
      /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-mode-desc" }, "\u4F7F\u7528\u4E0B\u65B9\u9009\u4E2D\u7684\u97F3\u8272\uFF08\u542B\u81EA\u5B9A\u4E49\u8BBE\u8BA1/\u514B\u9686\uFF09\uFF0C\u540E\u53F0\u5408\u6210\uFF0C\u7EA6 20\u201345 \u79D2\uFF1B\u671F\u95F4\u6587\u5B57\u5148\u5230\u3002")
    )) : null, /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-list" }, voices.length === 0 ? /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-hint" }, "\u6682\u65E0\u53EF\u7528\u97F3\u8272\u3002") : null, voices.map((voice) => {
      const selected = voice.id === selectedVoiceId;
      const previewState = previewMap[voice.id] || "";
      const previewing = previewingId === voice.id || previewState === "pending" || previewState === "running";
      const previewReady = previewState === "ready" || voice.previewReady === true;
      const kindLabel = voice.mode === "design" ? voice.instruct || "\u58F0\u7EBF\u8BBE\u8BA1" : voice.mode === "clone" ? `\u58F0\u7EBF\u514B\u9686${voice.description ? ` \xB7 ${voice.description}` : ""}` : voice.mode === "auto" ? "\u81EA\u52A8\u58F0\u7EBF" : "\u9ED8\u8BA4\u58F0\u7EBF";
      return /* @__PURE__ */ React5.createElement("div", { key: voice.id, className: classNames("tb-voice-item", selected && "is-selected", previewing && "is-previewing") }, /* @__PURE__ */ React5.createElement(
        "button",
        {
          type: "button",
          className: "tb-voice-play",
          onClick: () => handlePreview(voice.id, voice.label),
          disabled: busy || modeBusy,
          "aria-label": `\u8BD5\u542C\u300C${voice.label}\u300D`,
          title: previewReady ? "\u8BD5\u542C\u8FD9\u4E2A\u97F3\u8272" : "\u9996\u5148\u751F\u6210\u8BD5\u542C\u6837\u672C\u5E76\u64AD\u653E"
        },
        previewing ? /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React5.createElement(PlayIcon, { size: 13 })
      ), /* @__PURE__ */ React5.createElement(
        "button",
        {
          type: "button",
          className: "tb-voice-item-main tb-voice-item-play",
          onClick: () => handlePreview(voice.id, voice.label),
          disabled: busy || modeBusy,
          "aria-label": `\u8BD5\u542C\u300C${voice.label}\u300D`
        },
        /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-item-label" }, voice.label),
        /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-item-meta" }, kindLabel, voice.builtin ? " \xB7 \u5185\u7F6E" : "", voice.ready === false ? " \xB7 \u9996\u6B21\u4F7F\u7528\u65F6\u51C6\u5907" : "", previewing ? " \xB7 \u751F\u6210\u8BD5\u542C\u4E2D\u2026" : "")
      ), /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-item-actions" }, selected ? /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-item-current" }, "\u4F7F\u7528\u4E2D") : /* @__PURE__ */ React5.createElement(
        "button",
        {
          type: "button",
          className: "tb-mini-btn",
          disabled: busy || modeBusy,
          onClick: () => handleSelect(voice.id, voice.label)
        },
        "\u4F7F\u7528"
      ), voice.builtin ? null : /* @__PURE__ */ React5.createElement(
        "button",
        {
          type: "button",
          className: "tb-mini-btn is-danger",
          disabled: busy || modeBusy,
          onClick: () => handleDelete(voice.id, voice.label)
        },
        "\u5220\u9664"
      )));
    })), ttsEnabled === false ? /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-hint" }, "\u8BED\u97F3\u6717\u8BFB\u5F53\u524D\u662F\u5173\u95ED\u7684\uFF1A\u70B9\u4EFB\u610F\u97F3\u8272\u8BD5\u542C\u4E0D\u4F1A\u5F00\u542F\u56DE\u590D\u6717\u8BFB\uFF1B\u70B9\u300C\u4F7F\u7528\u300D\u6216\u300C\u4FDD\u5B58\u97F3\u8272\u300D\u4F1A\u81EA\u52A8\u6253\u5F00\u6717\u8BFB\u3002") : null, /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-form" }, /* @__PURE__ */ React5.createElement("h3", { className: "tb-voice-form-title" }, "\u6DFB\u52A0\u81EA\u5B9A\u4E49\u97F3\u8272"), /* @__PURE__ */ React5.createElement("label", { className: "tb-field" }, /* @__PURE__ */ React5.createElement("span", null, "\u97F3\u8272\u540D\u79F0"), /* @__PURE__ */ React5.createElement(
      "input",
      {
        value: label,
        maxLength: 24,
        onChange: (event) => setLabel(event.target.value),
        placeholder: "\u4F8B\u5982\uFF1A\u6211\u7684\u64AD\u62A5\u5973\u58F0",
        disabled: busy
      }
    )), /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-mode-switch", role: "tablist", "aria-label": "\u97F3\u8272\u521B\u5EFA\u65B9\u5F0F" }, /* @__PURE__ */ React5.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": mode === "design",
        className: classNames("tb-mode-btn", mode === "design" && "is-active"),
        onClick: () => {
          setMode("design");
          setError("");
        },
        disabled: busy
      },
      "\u58F0\u7EBF\u8BBE\u8BA1"
    ), /* @__PURE__ */ React5.createElement(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": mode === "clone",
        className: classNames("tb-mode-btn", mode === "clone" && "is-active"),
        onClick: () => {
          setMode("clone");
          setError("");
        },
        disabled: busy
      },
      "\u58F0\u7EBF\u514B\u9686"
    )), mode === "design" ? /* @__PURE__ */ React5.createElement(React5.Fragment, null, /* @__PURE__ */ React5.createElement("label", { className: "tb-field" }, /* @__PURE__ */ React5.createElement("span", null, "\u97F3\u8272\u5C5E\u6027"), /* @__PURE__ */ React5.createElement(
      "input",
      {
        value: instruct,
        onChange: (event) => setInstruct(event.target.value),
        placeholder: "\u4F8B\u5982\uFF1A\u5973\uFF0C\u9752\u5E74\uFF0C\u4E2D\u97F3\u8C03",
        disabled: busy
      }
    )), /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-hint" }, "\u7528\u9017\u53F7\u7EC4\u5408\uFF1A\u6027\u522B\uFF08\u7537/\u5973\uFF09\u3001\u5E74\u9F84\uFF08\u513F\u7AE5/\u5C11\u5E74/\u9752\u5E74/\u4E2D\u5E74/\u8001\u5E74\uFF09\u3001\u97F3\u8C03\uFF08\u6781\u4F4E\u97F3\u8C03/\u4F4E\u97F3\u8C03/\u4E2D\u97F3\u8C03/\u9AD8\u97F3\u8C03/\u6781\u9AD8\u97F3\u8C03\uFF09\u3001\u8033\u8BED\u3001\u4E2D\u6587\u65B9\u8A00\uFF08\u56DB\u5DDD\u8BDD/\u4E1C\u5317\u8BDD\u7B49\uFF09\u6216\u82F1\u6587\u53E3\u97F3\uFF0C\u53EF\u53EA\u586B\u4E00\u90E8\u5206\u3002")) : /* @__PURE__ */ React5.createElement(React5.Fragment, null, /* @__PURE__ */ React5.createElement("label", { className: "tb-field" }, /* @__PURE__ */ React5.createElement("span", null, "\u53C2\u8003\u97F3\u9891\uFF08WAV\uFF0C16bit PCM\uFF0C2\u201330 \u79D2\uFF09"), /* @__PURE__ */ React5.createElement(
      "input",
      {
        type: "file",
        accept: ".wav,audio/wav",
        onChange: handleAudioFile,
        disabled: busy
      }
    )), refAudio ? /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-hint" }, "\u5DF2\u9009\u62E9\uFF1A", refAudio.name, "\uFF08", formatBytes(refAudio.size), "\uFF09") : null, /* @__PURE__ */ React5.createElement("label", { className: "tb-field" }, /* @__PURE__ */ React5.createElement("span", null, "\u53C2\u8003\u6587\u672C\uFF08\u53EF\u7559\u7A7A\uFF0C\u81EA\u52A8\u8BC6\u522B\uFF09"), /* @__PURE__ */ React5.createElement(
      "textarea",
      {
        rows: 2,
        value: refText,
        onChange: (event) => setRefText(event.target.value),
        placeholder: "\u53C2\u8003\u97F3\u9891\u91CC\u8BF4\u7684\u8BDD\uFF0C\u7559\u7A7A\u4F1A\u81EA\u52A8\u8BED\u97F3\u8BC6\u522B",
        disabled: busy
      }
    )), /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-hint" }, "\u5EFA\u8BAE\u9009\u4E00\u6BB5 3\u201310 \u79D2\u7684\u6E05\u6670\u5355\u4EBA\u8BF4\u8BDD\u5F55\u97F3\uFF0C\u514B\u9686\u540E AI \u56DE\u590D\u4F1A\u4F7F\u7528\u8FD9\u4E2A\u58F0\u7EBF\u3002")), error ? /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-error", role: "alert" }, error) : null, status ? /* @__PURE__ */ React5.createElement("p", { className: "tb-voice-status", role: "status" }, busy ? /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }) : null, status) : null, /* @__PURE__ */ React5.createElement("div", { className: "tb-dialog-actions" }, /* @__PURE__ */ React5.createElement("button", { type: "button", className: "tb-btn", onClick: onClose, disabled: busy }, "\u5173\u95ED"), /* @__PURE__ */ React5.createElement(
      "button",
      {
        type: "button",
        className: "tb-btn tb-btn-primary",
        onClick: handleSave,
        disabled: busy
      },
      busy ? "\u5904\u7406\u4E2D\u2026" : "\u4FDD\u5B58\u97F3\u8272"
    ))))
  );
}
function VoiceStrip({ voiceState, voiceNotice, onDismissNotice, onMicToggle }) {
  const state = voiceState || {};
  const preparation = state.preparation || null;
  const preparing = state.readiness === "preparing" || preparation && preparation.phase && preparation.phase !== "ready" && preparation.phase !== "error";
  const listening = Boolean(state.listening);
  const transcribing = Boolean(state.transcribing);
  if (listening) {
    return /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-strip is-listening", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-dot" }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-label" }, "\u6B63\u5728\u542C\u2026"), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-timer", "aria-label": "\u5F55\u97F3\u65F6\u957F" }, formatClock(state.recordingElapsedMs), " / ", formatClock(state.maxRecordingMs)), /* @__PURE__ */ React5.createElement(Waveform, { level: state.level }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-interim" }, state.interimText || `\u8BF4\u5B8C\u70B9\u4E00\u4E0B\u9EA6\u514B\u98CE\u7ED3\u675F\uFF0C\u8BC6\u522B\u7ED3\u679C\u4F1A\u76F4\u63A5\u53D1\u9001\uFF08\u6700\u957F ${formatClock(state.maxRecordingMs)}\uFF09`), /* @__PURE__ */ React5.createElement("button", { type: "button", className: "tb-voice-stop", onClick: onMicToggle }, /* @__PURE__ */ React5.createElement(StopIcon, { size: 11 }), "\u7ED3\u675F\u5F55\u97F3"));
  }
  if (transcribing) {
    const recorded = Number(state.lastRecordingMs) || 0;
    const waited = Number(state.transcribingElapsedMs) || 0;
    return /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-strip is-transcribing", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-label" }, "\u6B63\u5728\u8BC6\u522B\u8BED\u97F3\u2026"), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-timer", "aria-label": "\u5F55\u97F3\u65F6\u957F" }, "\u5F55\u97F3 ", formatClock(recorded)), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-detail" }, "\u5DF2\u7B49\u5F85 ", formatClock(waited), "\uFF1B\u957F\u5F55\u97F3\u9700\u8981\u51E0\u5341\u79D2\uFF0C\u8BC6\u522B\u5B8C\u4F1A\u81EA\u52A8\u53D1\u9001\uFF0C\u8BF7\u7A0D\u5019"));
  }
  if (preparing) {
    const completed = Number(preparation && preparation.completedBytes);
    const total = Number(preparation && preparation.totalBytes);
    const percent = total > 0 && Number.isFinite(completed) ? Math.max(2, Math.min(100, Math.round(completed / total * 100))) : null;
    const detail = preparation && typeof preparation.message === "string" && preparation.message ? preparation.message : total > 0 && Number.isFinite(completed) ? `${formatBytes(completed)} / ${formatBytes(total)}` : "\u9996\u6B21\u4F7F\u7528\u9700\u8981\u4E0B\u8F7D\u8BED\u97F3\u8BC6\u522B\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019";
    return /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-strip is-preparing", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-label" }, "\u6B63\u5728\u51C6\u5907\u8BED\u97F3"), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-progress", "aria-hidden": "true" }, /* @__PURE__ */ React5.createElement("span", { style: { width: `${percent == null ? 18 : percent}%` } })), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-detail" }, detail));
  }
  if (voiceNotice) {
    return /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-strip is-error", role: "alert" }, /* @__PURE__ */ React5.createElement(AlertIcon, { size: 14 }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-interim" }, voiceNotice), /* @__PURE__ */ React5.createElement("button", { type: "button", className: "tb-voice-dismiss", onClick: onDismissNotice, "aria-label": "\u5173\u95ED\u63D0\u793A" }, /* @__PURE__ */ React5.createElement(XIcon, { size: 12 })));
  }
  if (state.speaking) {
    return /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-strip is-speaking", role: "status" }, /* @__PURE__ */ React5.createElement(VolumeIcon, { size: 14 }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-label" }, "\u6B63\u5728\u6717\u8BFB\u56DE\u590D"), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-detail" }, "\u518D\u6B21\u70B9\u51FB\u6717\u8BFB\u6309\u94AE\u53EF\u4EE5\u505C\u6B62"));
  }
  if (state.ttsSynthesizing) {
    return /* @__PURE__ */ React5.createElement("div", { className: "tb-voice-strip is-synthesizing", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-label" }, "\u6B63\u5728\u5408\u6210\u9AD8\u8D28\u611F\u8BED\u97F3\u2026"), /* @__PURE__ */ React5.createElement("span", { className: "tb-voice-detail" }, "\u7EA6 20\u201345 \u79D2\uFF0C\u6587\u5B57\u56DE\u590D\u53EF\u4EE5\u5148\u770B\uFF1B\u70B9\u6717\u8BFB\u6309\u94AE\u53EF\u53D6\u6D88"));
  }
  return null;
}
function Composer({
  value,
  onChange,
  onSend,
  busy,
  canSend,
  attachments,
  readingAttachments,
  onAddFiles,
  onRemoveAttachment,
  voiceState,
  voiceActions,
  onMicToggle,
  micBusy,
  onToggleTts,
  focusToken,
  voiceNotice,
  onDismissVoiceNotice
}) {
  const textareaRef = React5.useRef(null);
  const fileInputRef = React5.useRef(null);
  const composingRef = React5.useRef(false);
  const [localNotice, setLocalNotice] = React5.useState("");
  const [voiceDialogOpen, setVoiceDialogOpen] = React5.useState(false);
  const [voiceSwitching, setVoiceSwitching] = React5.useState(false);
  const state = voiceState || {};
  const readiness = state.readiness || "unavailable";
  const listening = Boolean(state.listening);
  const transcribing = Boolean(state.transcribing);
  const ttsSupported = Boolean(state.ttsSupported);
  const ttsEnabled = Boolean(state.ttsEnabled);
  const speaking = Boolean(state.speaking);
  const ttsSynthesizing = Boolean(state.ttsSynthesizing);
  const voiceProvider = typeof state.ttsProvider === "string" ? state.ttsProvider : "";
  const replyMode = typeof state.ttsReplyMode === "string" ? state.ttsReplyMode : "";
  const fastAvailable = Boolean(state.ttsFastAvailable);
  const hqAvailable = Boolean(state.ttsHqAvailable);
  const voices = Array.isArray(state.ttsVoices) ? state.ttsVoices : [];
  const selectedVoiceId = typeof state.ttsVoiceId === "string" ? state.ttsVoiceId : "";
  const previewStatus = state.ttsPreviewStatus && typeof state.ttsPreviewStatus === "object" ? state.ttsPreviewStatus : {};
  const previewingId = typeof state.ttsPreviewingId === "string" ? state.ttsPreviewingId : "";
  const previewText = typeof state.ttsPreviewText === "string" ? state.ttsPreviewText : "";
  const showVoiceSelector = voices.length > 0;
  React5.useEffect(() => {
    if (!textareaRef.current) return;
    const node = textareaRef.current;
    node.style.height = "auto";
    node.style.height = `${Math.min(node.scrollHeight, 168)}px`;
  }, [value]);
  React5.useEffect(() => {
    if (focusToken > 0 && textareaRef.current) textareaRef.current.focus();
  }, [focusToken]);
  const micDisabled = micBusy || busy || !state.supported || readiness === "unavailable" || readiness === "checking" || readiness === "preparing";
  const micReason = (() => {
    if (transcribing) return "\u6B63\u5728\u8BC6\u522B\u521A\u624D\u7684\u5F55\u97F3\uFF1B\u70B9\u51FB\u9EA6\u514B\u98CE\u53EF\u53D6\u6D88\u8BC6\u522B";
    if (!state.supported || readiness === "unavailable") return "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57";
    if (readiness === "checking") return "\u6B63\u5728\u68C0\u67E5\u8BED\u97F3\u80FD\u529B\u2026";
    if (readiness === "preparing") return "\u6B63\u5728\u51C6\u5907\u8BED\u97F3\u6A21\u578B\uFF0C\u8BF7\u7A0D\u5019";
    if (busy) return "\u7B49\u8FD9\u6BB5\u56DE\u590D\u7ED3\u675F\u540E\u518D\u8BF4\u8BDD";
    if (readiness === "needs-setup") return "\u70B9\u51FB\u9EA6\u514B\u98CE\u51C6\u5907\u8BED\u97F3\u8BC6\u522B";
    if (readiness === "error") return "\u8BED\u97F3\u51C6\u5907\u5931\u8D25\uFF0C\u70B9\u51FB\u9EA6\u514B\u98CE\u91CD\u8BD5";
    if (listening) return "\u70B9\u51FB\u7ED3\u675F\u5F55\u97F3\uFF0C\u8BC6\u522B\u7ED3\u679C\u4F1A\u76F4\u63A5\u53D1\u9001";
    return "\u70B9\u51FB\u9EA6\u514B\u98CE\u76F4\u63A5\u8BF4\u8BDD\uFF0C\u8BC6\u522B\u7ED3\u679C\u4F1A\u4F5C\u4E3A\u4E00\u6761\u6D88\u606F\u53D1\u9001";
  })();
  const hint = (() => {
    if (voiceNotice) return voiceNotice;
    if (localNotice) return localNotice;
    if (listening) return `\u6B63\u5728\u5F55\u97F3\uFF0C\u8BF4\u5B8C\u70B9\u51FB\u9EA6\u514B\u98CE\u7ED3\u675F\uFF1B\u5230 ${formatClock(state.maxRecordingMs)} \u4F1A\u81EA\u52A8\u7ED3\u675F\u5E76\u53D1\u9001`;
    if (transcribing) {
      const recorded = Number(state.lastRecordingMs) || 0;
      const estimate = Math.max(2, Math.ceil(recorded / 1e3 * 0.15 + 2));
      return `\u6B63\u5728\u8BC6\u522B ${formatClock(recorded)} \u7684\u8BED\u97F3\uFF0C\u5927\u7EA6\u9700\u8981 ${estimate} \u79D2\uFF08\u5DF2\u7B49\u5F85 ${formatClock(state.transcribingElapsedMs)}\uFF09\uFF0C\u8BC6\u522B\u5B8C\u81EA\u52A8\u53D1\u9001\uFF1B\u70B9\u9EA6\u514B\u98CE\u53EF\u53D6\u6D88`;
    }
    if (readiness === "needs-setup") return "\u8BED\u97F3\u8BC6\u522B\u5C1A\u672A\u51C6\u5907\uFF0C\u70B9\u51FB\u9EA6\u514B\u98CE\u5B8C\u6210\u51C6\u5907\uFF1B\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57";
    if (readiness === "preparing") return "\u6B63\u5728\u51C6\u5907\u8BED\u97F3\u8BC6\u522B\u6A21\u578B";
    if (readiness === "unavailable") return "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165\uFF0C\u76F4\u63A5\u6253\u5B57\u5373\u53EF";
    if (busy) return "\u6B63\u5728\u56DE\u590D\u4E2D\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u6253\u5B57\uFF0C\u53D1\u9001\u4F1A\u5728\u56DE\u590D\u7ED3\u675F\u540E\u53EF\u7528";
    return "\u70B9\u9EA6\u514B\u98CE\u76F4\u63A5\u8BF4\u8BDD\uFF0C\u8BC6\u522B\u7ED3\u679C\u4F1A\u4F5C\u4E3A\u4E00\u6761\u6D88\u606F\u53D1\u9001";
  })();
  function openFilePicker() {
    setLocalNotice("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
      fileInputRef.current.click();
    }
  }
  function handleFiles(event) {
    const files = event.target.files;
    if (files && files.length > 0 && typeof onAddFiles === "function") onAddFiles(files);
    event.target.value = "";
  }
  function handleKeyDown(event) {
    if (event.key !== "Enter" || event.shiftKey) return;
    const native = event.nativeEvent;
    if (composingRef.current || native && (native.isComposing || event.keyCode === 229)) return;
    event.preventDefault();
    if (canSend && !busy) onSend();
  }
  function handleCompositionStart() {
    composingRef.current = true;
  }
  function handleCompositionEnd() {
    composingRef.current = false;
  }
  async function handleVoiceChange(event) {
    const voiceId = event.target.value;
    if (!voiceActions || typeof voiceActions.setTtsVoice !== "function") return;
    const voice = voices.find((item) => item.id === voiceId);
    setLocalNotice("");
    if (!voice) return;
    setVoiceSwitching(true);
    setLocalNotice(`\u6B63\u5728\u5207\u6362 AI \u56DE\u590D\u97F3\u8272\uFF1A${voice.label}\u2026`);
    try {
      await voiceActions.setTtsVoice(voiceId);
      setLocalNotice(`AI \u56DE\u590D\u97F3\u8272\uFF1A${voice.label}`);
    } catch (err) {
      setLocalNotice(`\u5207\u6362\u97F3\u8272\u5931\u8D25\uFF1A${voiceErrorText(err)}`);
    } finally {
      setVoiceSwitching(false);
    }
  }
  const sendDisabled = !canSend || busy;
  const attachmentLimitReached = attachments && attachments.length >= MAX_ATTACHMENTS;
  return /* @__PURE__ */ React5.createElement(React5.Fragment, null, /* @__PURE__ */ React5.createElement("div", { className: "tb-composer" }, /* @__PURE__ */ React5.createElement(AttachmentChips, { attachments, onRemove: onRemoveAttachment }), /* @__PURE__ */ React5.createElement(
    VoiceStrip,
    {
      voiceState,
      voiceNotice: voiceNotice || localNotice,
      onDismissNotice: () => {
        setLocalNotice("");
        if (typeof onDismissVoiceNotice === "function") onDismissVoiceNotice();
      },
      onMicToggle
    }
  ), /* @__PURE__ */ React5.createElement("div", { className: classNames("tb-inputbar", listening && "is-listening") }, /* @__PURE__ */ React5.createElement(
    "button",
    {
      type: "button",
      className: classNames(
        "tb-mic",
        listening && "is-listening",
        transcribing && "is-transcribing",
        readiness === "preparing" && "is-preparing",
        (readiness === "needs-setup" || readiness === "error") && "needs-setup"
      ),
      onClick: () => {
        setLocalNotice("");
        if (typeof onMicToggle === "function") onMicToggle();
      },
      disabled: micDisabled,
      "aria-label": listening ? "\u7ED3\u675F\u5F55\u97F3" : transcribing ? "\u53D6\u6D88\u8BED\u97F3\u8BC6\u522B" : micReason,
      "aria-pressed": listening ? "true" : "false",
      title: micReason
    },
    micBusy || readiness === "preparing" ? /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }) : listening || transcribing ? /* @__PURE__ */ React5.createElement(StopIcon, { size: 18 }) : /* @__PURE__ */ React5.createElement(MicIcon, { size: 19 }),
    listening ? /* @__PURE__ */ React5.createElement("span", { className: "tb-mic-pulse", "aria-hidden": "true" }) : null
  ), /* @__PURE__ */ React5.createElement("div", { className: "tb-inputbox" }, /* @__PURE__ */ React5.createElement(
    "textarea",
    {
      ref: textareaRef,
      className: "tb-textarea",
      rows: 1,
      value,
      placeholder: listening ? "\u6B63\u5728\u542C\uFF0C\u4E5F\u53EF\u4EE5\u6253\u5B57\u8865\u5145\u2026" : transcribing ? "\u6B63\u5728\u8BC6\u522B\u8BED\u97F3\uFF0C\u8BC6\u522B\u5B8C\u4F1A\u81EA\u52A8\u53D1\u9001\u2026" : "\u8BF4\u8BF4\u8FD9\u6B21\u4EFB\u52A1\u7684\u60C5\u51B5\uFF0CEnter \u53D1\u9001\uFF0CShift+Enter \u6362\u884C",
      onChange: (event) => onChange(event.target.value),
      onKeyDown: handleKeyDown,
      onCompositionStart: handleCompositionStart,
      onCompositionEnd: handleCompositionEnd,
      "aria-label": "\u8BBF\u8C08\u8F93\u5165\u6846"
    }
  ), /* @__PURE__ */ React5.createElement("div", { className: "tb-input-tools" }, /* @__PURE__ */ React5.createElement(
    "button",
    {
      type: "button",
      className: "tb-tool-btn",
      onClick: openFilePicker,
      disabled: attachmentLimitReached,
      title: attachmentLimitReached ? `\u6700\u591A\u6DFB\u52A0 ${MAX_ATTACHMENTS} \u4E2A\u9644\u4EF6` : "\u6DFB\u52A0\u9644\u4EF6\uFF08\u6587\u672C\u6587\u4EF6\u4F1A\u8BFB\u53D6\u5185\u5BB9\u4E00\u5E76\u53D1\u7ED9\u8BBF\u8C08\u5458\uFF09",
      "aria-label": "\u6DFB\u52A0\u9644\u4EF6"
    },
    /* @__PURE__ */ React5.createElement(PaperclipIcon, { size: 16 })
  ), ttsSupported ? /* @__PURE__ */ React5.createElement(
    "button",
    {
      type: "button",
      className: classNames("tb-tool-btn", ttsEnabled && "is-on", (speaking || ttsSynthesizing) && "is-speaking"),
      onClick: onToggleTts,
      title: speaking ? "\u505C\u6B62\u6717\u8BFB" : ttsSynthesizing ? "\u6B63\u5728\u5408\u6210\u8BED\u97F3\uFF0C\u70B9\u51FB\u53D6\u6D88" : ttsEnabled ? "\u5173\u95ED\u8BED\u97F3\u6717\u8BFB" : "\u5F00\u542F\u8BED\u97F3\u6717\u8BFB",
      "aria-label": speaking ? "\u505C\u6B62\u6717\u8BFB" : ttsSynthesizing ? "\u6B63\u5728\u5408\u6210\u8BED\u97F3" : ttsEnabled ? "\u5173\u95ED\u8BED\u97F3\u6717\u8BFB" : "\u5F00\u542F\u8BED\u97F3\u6717\u8BFB",
      "aria-pressed": ttsEnabled ? "true" : "false"
    },
    ttsEnabled ? ttsSynthesizing ? /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React5.createElement(VolumeIcon, { size: 16 }) : /* @__PURE__ */ React5.createElement(VolumeOffIcon, { size: 16 })
  ) : null, showVoiceSelector ? /* @__PURE__ */ React5.createElement(React5.Fragment, null, /* @__PURE__ */ React5.createElement(
    "select",
    {
      className: "tb-voice-select",
      value: selectedVoiceId,
      onChange: handleVoiceChange,
      disabled: voiceSwitching,
      title: "\u9009\u62E9 AI \u56DE\u590D\u97F3\u8272",
      "aria-label": "AI \u56DE\u590D\u97F3\u8272"
    },
    voices.map((voice) => /* @__PURE__ */ React5.createElement("option", { key: voice.id, value: voice.id }, voice.label))
  ), /* @__PURE__ */ React5.createElement(
    "button",
    {
      type: "button",
      className: "tb-tool-btn tb-tool-text",
      onClick: () => {
        setLocalNotice("");
        setVoiceDialogOpen(true);
      },
      title: "\u7BA1\u7406 AI \u56DE\u590D\u97F3\u8272",
      "aria-label": "\u7BA1\u7406 AI \u56DE\u590D\u97F3\u8272"
    },
    "\u97F3\u8272"
  )) : null)), /* @__PURE__ */ React5.createElement(
    "button",
    {
      type: "button",
      className: classNames("tb-send", canSend && !busy && "is-ready"),
      onClick: () => {
        if (!sendDisabled) onSend();
      },
      disabled: sendDisabled,
      "aria-label": busy ? "\u6B63\u5728\u56DE\u590D" : readingAttachments ? "\u6B63\u5728\u8BFB\u53D6\u9644\u4EF6" : "\u53D1\u9001",
      title: busy ? "\u7B49\u56DE\u590D\u7ED3\u675F\u518D\u53D1\u9001" : readingAttachments ? "\u6B63\u5728\u8BFB\u53D6\u9644\u4EF6\u5185\u5BB9" : "\u53D1\u9001\uFF08Enter\uFF09"
    },
    busy ? /* @__PURE__ */ React5.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React5.createElement(SendIcon, { size: 17 })
  )), /* @__PURE__ */ React5.createElement("div", { className: "tb-composer-foot" }, /* @__PURE__ */ React5.createElement("span", { className: classNames("tb-composer-hint", (voiceNotice || localNotice) && "is-notice") }, waveIconIf(listening), hint), /* @__PURE__ */ React5.createElement("span", { className: "tb-composer-keys" }, readingAttachments ? "\u6B63\u5728\u8BFB\u53D6\u9644\u4EF6\u2026" : attachments && attachments.length > 0 ? `\u5DF2\u6DFB\u52A0 ${attachments.length} \u4E2A\u9644\u4EF6` : "Enter \u53D1\u9001 \xB7 Shift+Enter \u6362\u884C")), /* @__PURE__ */ React5.createElement("p", { className: "tb-privacy-note" }, "\u8BBF\u8C08\u5185\u5BB9\u4E0E\u6587\u672C\u9644\u4EF6\u4F1A\u53D1\u9001\u7ED9\u6A21\u578B\uFF0C\u5E76\u6309 6 \u5C0F\u65F6\u8FC7\u671F\u6682\u5B58\u5728\u672C\u673A\uFF08~/.dsh/task-interview\uFF09\uFF1B\u5176\u4ED6\u9644\u4EF6\u53EA\u53D1\u9001\u6587\u4EF6\u540D\u3002\u4E0D\u9700\u8981\u7684\u4FE1\u606F\u8BF7\u4E0D\u8981\u6DFB\u52A0\u3002"), /* @__PURE__ */ React5.createElement(
    "input",
    {
      ref: fileInputRef,
      type: "file",
      className: "tb-file-input",
      accept: ACCEPT,
      multiple: true,
      onChange: handleFiles,
      tabIndex: -1,
      "aria-hidden": "true"
    }
  )), voiceDialogOpen ? /* @__PURE__ */ React5.createElement(
    VoiceManagerDialog,
    {
      voices,
      selectedVoiceId,
      replyMode,
      fastAvailable,
      hqAvailable,
      previewStatus,
      previewingId,
      previewText,
      ttsEnabled,
      voiceActions,
      onClose: () => setVoiceDialogOpen(false),
      onNotice: (message) => setLocalNotice(message)
    }
  ) : null);
}
function waveIconIf(listening) {
  if (!listening) return null;
  return /* @__PURE__ */ React5.createElement(WaveIcon, { size: 13, className: "tb-composer-wave" });
}

// task-brief/src/client/pages/StartScreen.jsx
var React6 = __toESM(require("react"), 1);
var NOTES = [
  {
    icon: "stop",
    title: "\u7531\u4F60\u51B3\u5B9A\u4F55\u65F6\u7ED3\u675F",
    text: "\u968F\u65F6\u53EF\u4EE5\u70B9\u51FB\u300C\u7ED3\u675F\u8BBF\u8C08\u300D\uFF0C\u9700\u6C42\u6574\u7406\u548C\u5BF9\u8BDD\u8BB0\u5F55\u90FD\u4F1A\u4FDD\u7559\u3002"
  },
  {
    icon: "clock",
    title: "\u65F6\u957F\u5230\u8FBE\u540E\u624D\u51FA\u7ED3\u8BBA",
    text: "\u65F6\u95F4\u5230\u4E4B\u524D\u4E0D\u4F1A\u6253\u65AD\u4F60\uFF0C\u5230\u70B9\u540E\u53EF\u4EE5\u751F\u6210\u6B63\u5F0F\u7ED3\u8BBA\uFF0C\u4E5F\u53EF\u4EE5\u63A5\u7740\u804A\u3002"
  },
  {
    icon: "spark",
    title: "\u53F3\u4FA7\u5B9E\u65F6\u6574\u7406",
    text: "\u8FB9\u804A\u8FB9\u6574\u7406\u6210\u9700\u6C42\u6587\u6863\uFF0C\u4EFB\u52A1\u540D\u3001\u4EA4\u4ED8\u7269\u3001\u9A8C\u6536\u6807\u51C6\u90FD\u4F1A\u81EA\u52A8\u5F52\u4F4D\u3002"
  }
];
function NoteIcon({ name }) {
  if (name === "stop") return /* @__PURE__ */ React6.createElement(StopIcon, { size: 15 });
  if (name === "clock") return /* @__PURE__ */ React6.createElement(ClockIcon, { size: 15 });
  return /* @__PURE__ */ React6.createElement(SparkIcon, { size: 15 });
}
function StartScreen({ onStart, starting, error, voiceState, embedded = false, blocked = false }) {
  const [selected, setSelected] = React6.useState(embedded ? 5 : null);
  const [customOpen, setCustomOpen] = React6.useState(false);
  const [customValue, setCustomValue] = React6.useState("");
  const customInputRef = React6.useRef(null);
  const customNumber = Number(customValue);
  const customValid = Number.isInteger(customNumber) && customNumber >= 1 && customNumber <= 180;
  const customTouched = customValue.trim().length > 0;
  const minutes = customOpen ? customValid ? customNumber : null : selected;
  const canStart = Boolean(minutes) && !starting && !blocked;
  React6.useEffect(() => {
    if (customOpen && customInputRef.current) customInputRef.current.focus();
  }, [customOpen]);
  const voiceHint = (() => {
    const state = voiceState || {};
    if (state.supported && state.readiness === "ready") return "\u8BED\u97F3\u8F93\u5165\u5DF2\u5C31\u7EEA\u3002\u5F00\u804A\u540E\u70B9\u9EA6\u514B\u98CE\u8BF4\u8BDD\uFF0C\u4E5F\u53EF\u4EE5\u5168\u7A0B\u6253\u5B57\u3002";
    if (state.supported && state.readiness !== "unavailable") {
      return "\u70B9\u9EA6\u514B\u98CE\u76F4\u63A5\u8BF4\u8BDD\uFF0C\u8BC6\u522B\u7ED3\u679C\u4F1A\u4F5C\u4E3A\u6D88\u606F\u53D1\u51FA\uFF1B\u4E5F\u53EF\u4EE5\u5168\u7A0B\u6253\u5B57\u5B8C\u6210\u3002";
    }
    if (state.readiness === "checking") return "\u6B63\u5728\u68C0\u67E5\u8BED\u97F3\u80FD\u529B\uFF1B\u4E5F\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57\u5B8C\u6210\u8BBF\u8C08\u3002";
    return "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u8BED\u97F3\u8F93\u5165\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57\u5B8C\u6210\u8BBF\u8C08\u3002";
  })();
  function chooseDuration(value) {
    setCustomOpen(false);
    setSelected(value);
  }
  function chooseCustom() {
    setSelected(null);
    setCustomOpen(true);
  }
  function submit() {
    if (!canStart) return;
    onStart(minutes * 60);
  }
  function submitFromEnter(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    }
  }
  const notes = embedded ? [
    NOTES[0],
    NOTES[1],
    {
      icon: "spark",
      title: "\u4E00\u8F6E\u8F6E\u63A5\u7740\u6539",
      text: "\u7ED3\u675F\u65F6\u628A\u8FD9\u4E00\u8F6E\u60F3\u8C03\u6574\u7684\u8BF4\u6E05\u695A\uFF0C\u53D1\u56DE\u5F53\u524D\u5BF9\u8BDD\u5373\u53EF\uFF1B\u4E0D\u5408\u9002\u7684\u90E8\u5206\u53EF\u4EE5\u518D\u6765\u4E00\u8F6E\u3002"
    }
  ] : NOTES;
  return /* @__PURE__ */ React6.createElement("div", { className: "tb-start" }, /* @__PURE__ */ React6.createElement("div", { className: "tb-start-inner" }, /* @__PURE__ */ React6.createElement("header", { className: "tb-hero" }, /* @__PURE__ */ React6.createElement("span", { className: "tb-eyebrow" }, /* @__PURE__ */ React6.createElement(SparkIcon, { size: 14 }), embedded ? "\u4EFB\u52A1\u5E03\u7F6E \xB7 \u7EE7\u7EED\u8C03\u6574\u5F53\u524D\u5BF9\u8BDD" : "\u4EFB\u52A1\u5E03\u7F6E \xB7 \u8BED\u97F3\u9700\u6C42\u8BBF\u8C08"), /* @__PURE__ */ React6.createElement("h1", { className: "tb-hero-title" }, embedded ? "\u628A\u8FD9\u4E00\u8F6E\u60F3\u8C03\u6574\u7684\u8BF4\u6E05\u695A" : "\u628A\u4EFB\u52A1\u8BF4\u6E05\u695A\uFF0C\u518D\u5F00\u59CB\u505A"), /* @__PURE__ */ React6.createElement("p", { className: "tb-hero-sub" }, embedded ? "\u6211\u4F1A\u8BFB\u53D6\u5F53\u524D\u5BF9\u8BDD\u7684\u5185\u5BB9\uFF0C\u5E76\u63A5\u4E0A\u4E0A\u4E00\u8F6E\u7684\u5B89\u6392\u3002\u4F60\u8BF4\u3001\u6211\u8BB0\uFF0C\u7ED3\u675F\u540E\u628A\u8FD9\u4E00\u8F6E\u8C03\u6574\u53D1\u56DE\u5F53\u524D\u5BF9\u8BDD\u3002" : "\u7528\u4E00\u6B21\u5BF9\u8BDD\u628A\u8981\u4EA4\u51FA\u53BB\u7684\u4E8B\u804A\u6E05\u695A\u3002\u4F60\u8BF4\u3001\u6211\u8BB0\uFF0C\u53F3\u4FA7\u4F1A\u540C\u6B65\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u4EE5\u76F4\u63A5\u6267\u884C\u7684\u9700\u6C42\u6587\u6863\u3002")), /* @__PURE__ */ React6.createElement("section", { className: "tb-start-card", "aria-label": "\u9009\u62E9\u8BBF\u8C08\u65F6\u957F" }, /* @__PURE__ */ React6.createElement("div", { className: "tb-start-card-head" }, /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("h2", { className: "tb-start-card-title" }, "\u8FD9\u6B21\u51C6\u5907\u804A\u591A\u4E45\uFF1F"), /* @__PURE__ */ React6.createElement("p", { className: "tb-start-card-sub" }, embedded ? "\u5148\u7528\u51E0\u5206\u949F\u628A\u8C03\u6574\u8BF4\u6E05\u695A\uFF1B\u968F\u65F6\u53EF\u4EE5\u7ED3\u675F\uFF0C\u6574\u7406\u597D\u540E\u53D1\u56DE\u5F53\u524D\u5BF9\u8BDD\u3002" : "\u65F6\u957F\u53EA\u5F71\u54CD\u80FD\u804A\u5230\u591A\u7EC6\uFF0C\u4E0D\u5F71\u54CD\u968F\u65F6\u7ED3\u675F\u3002")), minutes ? /* @__PURE__ */ React6.createElement("span", { className: "tb-start-selected" }, /* @__PURE__ */ React6.createElement(CheckIcon, { size: 14 }), "\u5DF2\u9009 ", minutes, " \u5206\u949F") : null), /* @__PURE__ */ React6.createElement("div", { className: "tb-dur-grid", role: "radiogroup", "aria-label": "\u8BBF\u8C08\u65F6\u957F" }, DURATIONS.map((value) => /* @__PURE__ */ React6.createElement(
    "button",
    {
      key: value,
      type: "button",
      role: "radio",
      "aria-checked": !customOpen && selected === value,
      className: classNames("tb-dur", !customOpen && selected === value && "is-selected"),
      onClick: () => chooseDuration(value)
    },
    /* @__PURE__ */ React6.createElement("span", { className: "tb-dur-value" }, value),
    /* @__PURE__ */ React6.createElement("span", { className: "tb-dur-unit" }, "\u5206\u949F")
  )), /* @__PURE__ */ React6.createElement(
    "button",
    {
      type: "button",
      role: "radio",
      "aria-checked": customOpen,
      className: classNames("tb-dur", "tb-dur-custom", customOpen && "is-selected"),
      onClick: chooseCustom
    },
    /* @__PURE__ */ React6.createElement("span", { className: "tb-dur-value" }, "\u81EA\u5B9A\u4E49"),
    /* @__PURE__ */ React6.createElement("span", { className: "tb-dur-unit" }, "1\u2013180 \u5206\u949F")
  )), customOpen ? /* @__PURE__ */ React6.createElement("div", { className: "tb-custom-row", onKeyDown: submitFromEnter }, /* @__PURE__ */ React6.createElement("label", { className: "tb-custom-field", htmlFor: "tb-custom-minutes" }, /* @__PURE__ */ React6.createElement("span", null, "\u81EA\u5B9A\u4E49\u65F6\u957F"), /* @__PURE__ */ React6.createElement("span", { className: "tb-custom-input-wrap" }, /* @__PURE__ */ React6.createElement(
    "input",
    {
      id: "tb-custom-minutes",
      ref: customInputRef,
      className: "tb-input tb-custom-input",
      type: "number",
      inputMode: "numeric",
      min: 1,
      max: 180,
      step: 1,
      placeholder: "\u4F8B\u5982 25",
      value: customValue,
      onChange: (event) => setCustomValue(event.target.value)
    }
  ), /* @__PURE__ */ React6.createElement("span", { className: "tb-custom-unit" }, "\u5206\u949F"))), customTouched && !customValid ? /* @__PURE__ */ React6.createElement("p", { className: "tb-field-error", role: "alert" }, "\u8BF7\u8F93\u5165 1 \u5230 180 \u4E4B\u95F4\u7684\u6574\u6570\u5206\u949F\u3002") : null) : null, error ? /* @__PURE__ */ React6.createElement("div", { className: "tb-alert tb-alert-error", role: "alert" }, /* @__PURE__ */ React6.createElement(AlertIcon, { size: 16 }), /* @__PURE__ */ React6.createElement("span", null, error)) : null, /* @__PURE__ */ React6.createElement(
    "button",
    {
      type: "button",
      className: "tb-start-btn",
      disabled: !canStart,
      title: blocked ? "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u5BF9\u8BDD" : void 0,
      onClick: submit,
      "aria-busy": starting ? "true" : "false"
    },
    starting ? /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("span", { className: "tb-spin" }), embedded ? "\u6B63\u5728\u63A5\u4E0A\u5F53\u524D\u5BF9\u8BDD\u2026" : "\u6B63\u5728\u5F00\u542F\u8BBF\u8C08\u2026") : /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(PlayIcon, { size: 16 }), embedded ? "\u5F00\u59CB\u8C03\u6574" : "\u5F00\u59CB\u8BBF\u8C08", minutes ? /* @__PURE__ */ React6.createElement("span", { className: "tb-start-btn-meta" }, minutes, " \u5206\u949F") : null)
  ), /* @__PURE__ */ React6.createElement("p", { className: "tb-start-hint" }, voiceHint)), /* @__PURE__ */ React6.createElement("ul", { className: "tb-start-notes" }, notes.map((note) => /* @__PURE__ */ React6.createElement("li", { key: note.title, className: "tb-note" }, /* @__PURE__ */ React6.createElement("span", { className: "tb-note-icon" }, /* @__PURE__ */ React6.createElement(NoteIcon, { name: note.icon })), /* @__PURE__ */ React6.createElement("div", null, /* @__PURE__ */ React6.createElement("h3", null, note.title), /* @__PURE__ */ React6.createElement("p", null, note.text))))), /* @__PURE__ */ React6.createElement("p", { className: "tb-start-foot" }, /* @__PURE__ */ React6.createElement(MicIcon, { size: 14 }), embedded ? "\u8BBF\u8C08\u5185\u5BB9\u4EC5\u7528\u4E8E\u6574\u7406\u8FD9\u4E00\u8F6E\u8C03\u6574\uFF0C\u7ED3\u675F\u65F6\u53EF\u4EE5\u53D1\u56DE\u5F53\u524D\u5BF9\u8BDD\uFF0C\u4E5F\u53EF\u4EE5\u5BFC\u51FA Markdown\u3002" : "\u8BBF\u8C08\u5185\u5BB9\u4EC5\u7528\u4E8E\u6574\u7406\u672C\u6B21\u9700\u6C42\uFF0C\u7ED3\u675F\u65F6\u53EF\u4EE5\u5BFC\u51FA Markdown \u6216\u76F4\u63A5\u53D1\u9001\u6267\u884C\u3002", /* @__PURE__ */ React6.createElement(ArrowRightIcon, { size: 14 }))));
}

// task-brief/src/client/pages/EndedScreen.jsx
var React7 = __toESM(require("react"), 1);
function DocSection({ section, index, value }) {
  const filled = hasContent(value);
  return /* @__PURE__ */ React7.createElement("section", { className: classNames("tb-doc-sec", !filled && "is-empty") }, /* @__PURE__ */ React7.createElement("h2", { className: "tb-doc-sec-title" }, /* @__PURE__ */ React7.createElement("span", { className: "tb-doc-sec-index" }, String(index + 1).padStart(2, "0")), section.label), filled ? Array.isArray(value) ? /* @__PURE__ */ React7.createElement("ul", { className: "tb-doc-list" }, value.map((item, itemIndex) => /* @__PURE__ */ React7.createElement("li", { key: `${itemIndex}-${item.slice(0, 12)}` }, item))) : /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-text" }, value) : /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-empty" }, "\u672C\u6B21\u8BBF\u8C08\u672A\u6D89\u53CA\uFF0C\u53EF\u4EE5\u7EE7\u7EED\u804A\u8865\u5145\u3002"));
}
function DocumentBody({ text }) {
  const lines = String(text || "").split(/\r?\n/);
  const nodes = [];
  let bullets = null;
  let key = 0;
  const flush = () => {
    if (bullets !== null) {
      nodes.push(
        /* @__PURE__ */ React7.createElement("ul", { className: "tb-doc-full-list", key: `ul-${key++}` }, bullets.map((item, index) => /* @__PURE__ */ React7.createElement("li", { key: `${index}-${item.slice(0, 10)}` }, item)))
      );
      bullets = null;
    }
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    const trimmed = line.trim();
    if (trimmed.length === 0) {
      flush();
      continue;
    }
    const heading = /^(#{1,4})\s+(.*)$/.exec(trimmed);
    if (heading) {
      flush();
      const level = heading[1].length;
      const label = heading[2];
      const Tag = level <= 2 ? "h3" : "h4";
      nodes.push(
        /* @__PURE__ */ React7.createElement(Tag, { className: level <= 2 ? "tb-doc-full-h" : "tb-doc-full-h4", key: `h-${key++}` }, label)
      );
    } else if (/^[-*]\s+/.test(trimmed)) {
      if (bullets === null) bullets = [];
      bullets.push(trimmed.replace(/^[-*]\s+/, ""));
    } else if (/^\d+[.)]\s+/.test(trimmed)) {
      flush();
      nodes.push(
        /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-full-num", key: `n-${key++}` }, trimmed)
      );
    } else {
      flush();
      nodes.push(
        /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-full-p", key: `p-${key++}` }, trimmed)
      );
    }
  }
  flush();
  return /* @__PURE__ */ React7.createElement("div", { className: "tb-doc-full-body" }, nodes);
}
function EndedScreen({
  data,
  executeState,
  notice,
  embedded = false,
  starting = false,
  onExport,
  onExecute,
  onContinue,
  onNextRound,
  onRestart,
  docState,
  onRetryDocument
}) {
  const brief = data && data.brief || {};
  const transcript = Array.isArray(data && data.transcript) ? data.transcript : [];
  const nextActions = Array.isArray(brief.nextActions) ? brief.nextActions : [];
  const filledCount = BRIEF_SECTIONS.filter((section) => hasContent(brief[section.key])).length;
  const executeStatus = executeState && executeState.status || "idle";
  const executing = executeStatus === "running";
  const documentState = docState || { status: "idle", text: "", error: null };
  const documentText = documentState.status === "ready" ? documentState.text : documentState.status === "loading" ? documentState.text : data && typeof data.document === "string" ? data.document : "";
  const documentLoading = documentState.status === "loading";
  const documentError = documentState.status === "error" ? documentState.error : null;
  const documentReady = documentState.status === "ready" && documentText.trim().length > 0;
  return /* @__PURE__ */ React7.createElement("div", { className: "tb-ended" }, /* @__PURE__ */ React7.createElement("div", { className: "tb-ended-inner" }, /* @__PURE__ */ React7.createElement("header", { className: "tb-ended-head" }, /* @__PURE__ */ React7.createElement("span", { className: "tb-eyebrow" }, /* @__PURE__ */ React7.createElement(CheckCircleIcon, { size: 14 }), embedded ? "\u672C\u8F6E\u8C03\u6574\u5DF2\u6574\u7406 \xB7 \u9700\u6C42\u6587\u6863" : "\u8BBF\u8C08\u5DF2\u7ED3\u675F \xB7 \u9700\u6C42\u6587\u6863"), /* @__PURE__ */ React7.createElement("h1", { className: "tb-doc-title" }, brief.title || "\u9700\u6C42\u6587\u6863"), /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-meta" }, /* @__PURE__ */ React7.createElement("span", null, /* @__PURE__ */ React7.createElement(ClockIcon, { size: 13 }), "\u6574\u7406\u4E8E ", formatDateTime(data && data.endedAt) || "\u521A\u521A"), /* @__PURE__ */ React7.createElement("span", null, "\u5171 ", transcript.length, " \u6761\u5BF9\u8BDD"), /* @__PURE__ */ React7.createElement("span", null, "\u8BA1\u5212\u65F6\u957F ", formatDuration(data && data.durationMs)), /* @__PURE__ */ React7.createElement("span", null, filledCount, "/", BRIEF_SECTIONS.length, " \u9879\u4FE1\u606F\u5DF2\u6574\u7406")), brief.summary ? /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-lead" }, brief.summary) : null), /* @__PURE__ */ React7.createElement("section", { className: "tb-doc-full", "aria-label": "\u5B8C\u6574\u9700\u6C42\u6587\u6863" }, /* @__PURE__ */ React7.createElement("div", { className: "tb-doc-full-head" }, /* @__PURE__ */ React7.createElement("h2", { className: "tb-doc-full-title" }, "\u5B8C\u6574\u9700\u6C42\u6587\u6863"), /* @__PURE__ */ React7.createElement("span", { className: "tb-doc-full-state" }, documentLoading ? /* @__PURE__ */ React7.createElement(React7.Fragment, null, /* @__PURE__ */ React7.createElement("span", { className: "tb-spin tb-spin-sm" }), " \u6B63\u5728\u751F\u6210\u2026") : documentState.status === "ready" || documentText ? embedded ? "\u5DF2\u751F\u6210 \xB7 \u5BFC\u51FA\u4E0E\u53D1\u9001\u90FD\u7528\u8FD9\u4E00\u4EFD" : "\u5DF2\u751F\u6210 \xB7 \u5BFC\u51FA\u4E0E\u6267\u884C\u90FD\u7528\u8FD9\u4E00\u4EFD" : "\u672A\u751F\u6210")), documentError ? /* @__PURE__ */ React7.createElement("div", { className: "tb-doc-full-error", role: "alert" }, /* @__PURE__ */ React7.createElement(AlertIcon, { size: 15 }), /* @__PURE__ */ React7.createElement("span", null, documentError), typeof onRetryDocument === "function" ? /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-alert-retry", onClick: onRetryDocument }, /* @__PURE__ */ React7.createElement(RefreshIcon, { size: 13 }), "\u91CD\u8BD5") : null) : null, documentText ? /* @__PURE__ */ React7.createElement(DocumentBody, { text: documentText }) : documentLoading ? /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-full-waiting" }, "\u6B63\u5728\u6839\u636E\u6574\u6BB5\u8BBF\u8C08\u6574\u7406\u5B8C\u6574\u9700\u6C42\u6587\u6863\uFF0C\u5927\u7EA6\u9700\u8981\u5341\u51E0\u79D2\u2026") : null, /* @__PURE__ */ React7.createElement("p", { className: "tb-doc-full-note" }, embedded ? "\u4E0B\u9762\u662F\u8FD9\u4E00\u8F6E\u8BBF\u8C08\u5B9E\u65F6\u6574\u7406\u7684\u6761\u76EE\uFF0C\u53D1\u9001\u524D\u53EF\u4EE5\u5FEB\u901F\u6838\u5BF9\u3002" : "\u4E0B\u9762\u662F\u8BBF\u8C08\u8FC7\u7A0B\u4E2D\u5B9E\u65F6\u6574\u7406\u7684\u6761\u76EE\u5FEB\u7167\uFF0C\u65B9\u4FBF\u5FEB\u901F\u6838\u5BF9\u3002")), /* @__PURE__ */ React7.createElement("article", { className: "tb-doc" }, BRIEF_SECTIONS.filter((section) => section.key !== "summary").map((section, index) => /* @__PURE__ */ React7.createElement(
    DocSection,
    {
      key: section.key,
      section,
      index: section.key === "title" ? 0 : index,
      value: brief[section.key]
    }
  )), nextActions.length > 0 ? /* @__PURE__ */ React7.createElement("section", { className: "tb-doc-sec tb-doc-next" }, /* @__PURE__ */ React7.createElement("h2", { className: "tb-doc-sec-title" }, /* @__PURE__ */ React7.createElement("span", { className: "tb-doc-sec-index" }, /* @__PURE__ */ React7.createElement(SparkIcon, { size: 13 })), "\u5EFA\u8BAE\u6267\u884C\u9879"), /* @__PURE__ */ React7.createElement("ol", { className: "tb-doc-ordered" }, nextActions.map((item, index) => /* @__PURE__ */ React7.createElement("li", { key: `${index}-${item.slice(0, 12)}` }, item)))) : null), /* @__PURE__ */ React7.createElement("details", { className: "tb-transcript" }, /* @__PURE__ */ React7.createElement("summary", null, /* @__PURE__ */ React7.createElement(FileIcon, { size: 14 }), "\u67E5\u770B\u5B8C\u6574\u5BF9\u8BDD\u8BB0\u5F55\uFF08", transcript.length, " \u6761\uFF09"), /* @__PURE__ */ React7.createElement("div", { className: "tb-transcript-body tb-scroll" }, transcript.length === 0 ? /* @__PURE__ */ React7.createElement("p", { className: "tb-transcript-empty" }, "\u8FD9\u6B21\u8BBF\u8C08\u6CA1\u6709\u7559\u4E0B\u5BF9\u8BDD\u8BB0\u5F55\u3002") : transcript.map((message, index) => /* @__PURE__ */ React7.createElement(
    "div",
    {
      key: message.id || index,
      className: classNames("tb-transcript-row", message.role === "user" ? "is-user" : "is-assistant")
    },
    /* @__PURE__ */ React7.createElement("span", { className: "tb-transcript-speaker" }, message.role === "user" ? "\u4F60" : "\u8BBF\u8C08\u5458"),
    /* @__PURE__ */ React7.createElement("p", { className: "tb-transcript-text" }, message.text)
  )))), notice ? /* @__PURE__ */ React7.createElement("div", { className: classNames("tb-ended-notice", notice.tone === "error" ? "is-error" : "is-ok"), role: "status", "aria-live": "polite" }, notice.tone === "error" ? /* @__PURE__ */ React7.createElement(AlertIcon, { size: 15 }) : /* @__PURE__ */ React7.createElement(CheckCircleIcon, { size: 15 }), /* @__PURE__ */ React7.createElement("span", null, notice.text)) : null, executeStatus === "error" ? /* @__PURE__ */ React7.createElement("div", { className: "tb-alert tb-alert-error", role: "alert" }, /* @__PURE__ */ React7.createElement(AlertIcon, { size: 16 }), /* @__PURE__ */ React7.createElement("span", null, executeState.error || "\u521B\u5EFA\u6267\u884C\u4F1A\u8BDD\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5\u3002"), /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-alert-retry", onClick: onExecute }, /* @__PURE__ */ React7.createElement(RefreshIcon, { size: 13 }), "\u91CD\u8BD5")) : null, executeStatus === "done" ? /* @__PURE__ */ React7.createElement("div", { className: "tb-execute-done", role: "status" }, /* @__PURE__ */ React7.createElement(CheckCircleIcon, { size: 17 }), /* @__PURE__ */ React7.createElement("div", null, /* @__PURE__ */ React7.createElement("strong", null, embedded ? "\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD" : "\u5DF2\u521B\u5EFA\u6267\u884C\u4F1A\u8BDD"), /* @__PURE__ */ React7.createElement("p", null, embedded ? "\u8FD9\u4E00\u8F6E\u8C03\u6574\u5DF2\u7ECF\u4EA4\u7ED9\u5F53\u524D\u5BF9\u8BDD\u63A5\u7740\u5904\u7406\u3002\u7B49\u5B83\u6539\u5B8C\uFF0C\u53EF\u4EE5\u70B9\u201C\u518D\u8C03\u6574\u4E00\u8F6E\u201D\u7EE7\u7EED\u8865\u5145\u3002" : "\u5BF9\u8BDD\u5185\u5BB9\u5DF2\u53D1\u9001\u7ED9\u6267\u884C\u4F1A\u8BDD\uFF0C\u6B63\u5728\u4E3A\u4F60\u6253\u5F00\u3002\u5982\u679C\u9875\u9762\u6CA1\u6709\u8DF3\u8F6C\uFF0C\u53EF\u4EE5\u5728\u4F1A\u8BDD\u5217\u8868\u91CC\u627E\u5230\u5B83\u3002"))) : null, embedded ? /* @__PURE__ */ React7.createElement("div", { className: "tb-ended-actions" }, /* @__PURE__ */ React7.createElement(
    "button",
    {
      type: "button",
      className: "tb-btn tb-btn-primary tb-execute-btn",
      onClick: onExecute,
      disabled: executing || !documentReady || executeStatus === "done",
      title: documentReady ? void 0 : "\u5B8C\u6574\u6587\u6863\u751F\u6210\u540E\u624D\u80FD\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD"
    },
    executing ? /* @__PURE__ */ React7.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React7.createElement(PlayIcon, { size: 14 }),
    executing ? "\u6B63\u5728\u53D1\u9001\u2026" : executeStatus === "done" ? "\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD" : "\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD"
  ), typeof onNextRound === "function" ? /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost", onClick: onNextRound, disabled: executing || starting }, starting ? /* @__PURE__ */ React7.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React7.createElement(RefreshIcon, { size: 15 }), starting ? "\u6B63\u5728\u63A5\u4E0A\u5F53\u524D\u5BF9\u8BDD\u2026" : "\u518D\u8C03\u6574\u4E00\u8F6E") : null, /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost", onClick: onContinue, disabled: executing || starting }, /* @__PURE__ */ React7.createElement(ArrowRightIcon, { size: 15 }), "\u7EE7\u7EED\u804A"), /* @__PURE__ */ React7.createElement(
    "button",
    {
      type: "button",
      className: "tb-btn tb-btn-ghost",
      onClick: onExport,
      disabled: executing || !documentReady,
      title: documentReady ? void 0 : "\u5B8C\u6574\u6587\u6863\u751F\u6210\u540E\u624D\u80FD\u5BFC\u51FA"
    },
    /* @__PURE__ */ React7.createElement(DownloadIcon, { size: 15 }),
    "\u5BFC\u51FA\u9700\u6C42\u6587\u6863"
  )) : /* @__PURE__ */ React7.createElement("div", { className: "tb-ended-actions" }, /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost", onClick: onExport, disabled: executing || !documentReady, title: documentReady ? void 0 : "\u5B8C\u6574\u6587\u6863\u751F\u6210\u540E\u624D\u80FD\u5BFC\u51FA" }, /* @__PURE__ */ React7.createElement(DownloadIcon, { size: 15 }), "\u5BFC\u51FA\u9700\u6C42\u6587\u6863"), /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-btn tb-btn-primary tb-execute-btn", onClick: onExecute, disabled: executing || !documentReady, title: documentReady ? void 0 : "\u5B8C\u6574\u6587\u6863\u751F\u6210\u540E\u624D\u80FD\u53D1\u9001\u6267\u884C" }, executing ? /* @__PURE__ */ React7.createElement("span", { className: "tb-spin tb-spin-sm" }) : /* @__PURE__ */ React7.createElement(PlayIcon, { size: 14 }), executing ? "\u6B63\u5728\u521B\u5EFA\u4F1A\u8BDD\u2026" : "\u4E00\u952E\u53D1\u9001\u6267\u884C"), /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost", onClick: onContinue, disabled: executing }, /* @__PURE__ */ React7.createElement(ArrowRightIcon, { size: 15 }), "\u7EE7\u7EED\u804A")), /* @__PURE__ */ React7.createElement("div", { className: "tb-ended-foot" }, /* @__PURE__ */ React7.createElement("p", null, embedded ? "\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD\u540E\uFF0C\u5B83\u4F1A\u57FA\u4E8E\u5DF2\u7ECF\u5B8C\u6210\u7684\u5DE5\u4F5C\u63A5\u7740\u6539\uFF1B\u4E0D\u6EE1\u610F\u53EF\u4EE5\u518D\u8C03\u6574\u4E00\u8F6E\u3002\u5BFC\u51FA\u9700\u8981\u4E00\u4E2A\u5B8C\u6574\u751F\u6210\u6210\u529F\u7684\u9700\u6C42\u6587\u6863\u3002" : "\u5BFC\u51FA\u540E\u53EF\u4EE5\u5728\u4EFB\u610F\u7F16\u8F91\u5668\u91CC\u7EE7\u7EED\u8865\u5145\uFF1B\u4E00\u952E\u53D1\u9001\u6267\u884C\u4F1A\u628A\u8FD9\u4EFD\u9700\u6C42\u4EA4\u7ED9\u65B0\u7684 DSH \u4F1A\u8BDD\u9010\u9879\u843D\u5B9E\u3002\u5BFC\u51FA\u4E0E\u6267\u884C\u90FD\u9700\u8981\u5B8C\u6574\u9700\u6C42\u6587\u6863\u5148\u751F\u6210\u6210\u529F\u3002"), /* @__PURE__ */ React7.createElement("button", { type: "button", className: "tb-ended-restart", onClick: onRestart }, "\u91CD\u65B0\u5F00\u59CB\u4E00\u6B21\u8BBF\u8C08"))));
}

// task-brief/src/client/pages/Dialogs.jsx
var React8 = __toESM(require("react"), 1);
function ConfirmDialog({
  open,
  title,
  message,
  detail,
  confirmLabel = "\u786E\u8BA4",
  cancelLabel = "\u53D6\u6D88",
  tone = "default",
  loading = false,
  onConfirm,
  onCancel
}) {
  const confirmRef = React8.useRef(null);
  const onCancelRef = React8.useRef(onCancel);
  onCancelRef.current = onCancel;
  React8.useEffect(() => {
    if (!open) return void 0;
    const node = confirmRef.current;
    if (node) {
      try {
        node.focus();
      } catch (err) {
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape" && !loading) {
        event.preventDefault();
        if (typeof onCancelRef.current === "function") onCancelRef.current();
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, loading]);
  if (!open) return null;
  return /* @__PURE__ */ React8.createElement(
    "div",
    {
      className: "tb-modal",
      role: "presentation",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget && !loading) onCancel();
      }
    },
    /* @__PURE__ */ React8.createElement("div", { className: classNames("tb-dialog", `is-${tone}`), role: "dialog", "aria-modal": "true", "aria-labelledby": "tb-dialog-title" }, /* @__PURE__ */ React8.createElement("button", { type: "button", className: "tb-dialog-close", onClick: onCancel, disabled: loading, "aria-label": "\u5173\u95ED" }, /* @__PURE__ */ React8.createElement(XIcon, { size: 15 })), /* @__PURE__ */ React8.createElement("div", { className: "tb-dialog-icon", "aria-hidden": "true" }, /* @__PURE__ */ React8.createElement(AlertIcon, { size: 18 })), /* @__PURE__ */ React8.createElement("h2", { className: "tb-dialog-title", id: "tb-dialog-title" }, title), message ? /* @__PURE__ */ React8.createElement("p", { className: "tb-dialog-text" }, message) : null, detail ? /* @__PURE__ */ React8.createElement("p", { className: "tb-dialog-detail" }, detail) : null, /* @__PURE__ */ React8.createElement("div", { className: "tb-dialog-actions" }, /* @__PURE__ */ React8.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost", onClick: onCancel, disabled: loading }, cancelLabel), /* @__PURE__ */ React8.createElement(
      "button",
      {
        ref: confirmRef,
        type: "button",
        className: classNames("tb-btn", tone === "danger" ? "tb-btn-danger" : "tb-btn-primary"),
        onClick: onConfirm,
        disabled: loading
      },
      loading ? /* @__PURE__ */ React8.createElement("span", { className: "tb-spin tb-spin-sm" }) : null,
      confirmLabel
    )))
  );
}
function ExecuteDialog({
  open,
  targets,
  choice,
  newProject,
  loading,
  onChoiceChange,
  onNewProjectChange,
  onConfirm,
  onCancel
}) {
  if (!open) return null;
  const items = Array.isArray(targets && targets.items) ? targets.items : [];
  const mode = choice && choice.mode || "default";
  const activeWorkspaceId = choice && choice.workspaceId || "";
  const project = newProject || { parentPath: "", name: "" };
  const projectReady = project.parentPath.trim().length > 0 && project.name.trim().length > 0;
  const canConfirm = !loading && (mode === "default" || mode === "workspace" && activeWorkspaceId || mode === "new" && projectReady);
  return /* @__PURE__ */ React8.createElement(
    "div",
    {
      className: "tb-modal",
      role: "presentation",
      onMouseDown: (event) => {
        if (event.target === event.currentTarget && !loading) onCancel();
      }
    },
    /* @__PURE__ */ React8.createElement("div", { className: "tb-dialog tb-exec-dialog", role: "dialog", "aria-modal": "true", "aria-labelledby": "tb-exec-title" }, /* @__PURE__ */ React8.createElement("button", { type: "button", className: "tb-dialog-close", onClick: onCancel, disabled: loading, "aria-label": "\u5173\u95ED" }, /* @__PURE__ */ React8.createElement(XIcon, { size: 15 })), /* @__PURE__ */ React8.createElement("h2", { className: "tb-dialog-title", id: "tb-exec-title" }, "\u5728\u54EA\u91CC\u6267\u884C\u8FD9\u9879\u4EFB\u52A1\uFF1F"), /* @__PURE__ */ React8.createElement("p", { className: "tb-dialog-text" }, "\u6267\u884C\u4F1A\u5728\u4E00\u4E2A\u65B0\u7684 DSH \u4F1A\u8BDD\u91CC\u9010\u9879\u63A8\u8FDB\u3002\u9009\u4E00\u4E2A\u5DF2\u6709\u9879\u76EE\uFF0C\u6216\u65B0\u5EFA\u4E00\u4E2A\u9879\u76EE\u76EE\u5F55\u3002"), targets && targets.status === "loading" ? /* @__PURE__ */ React8.createElement("p", { className: "tb-dialog-detail" }, /* @__PURE__ */ React8.createElement("span", { className: "tb-spin tb-spin-sm" }), " \u6B63\u5728\u8BFB\u53D6\u9879\u76EE\u2026") : null, targets && targets.status === "error" ? /* @__PURE__ */ React8.createElement("p", { className: "tb-dialog-detail" }, "\u8BFB\u53D6\u9879\u76EE\u5217\u8868\u5931\u8D25\uFF1A", targets.error, "\uFF0C\u53EF\u4EE5\u5148\u7528\u9ED8\u8BA4\u5DE5\u4F5C\u533A\u6267\u884C\u3002") : null, /* @__PURE__ */ React8.createElement("div", { className: "tb-exec-options" }, /* @__PURE__ */ React8.createElement("label", { className: classNames("tb-exec-option", mode === "default" && "is-active") }, /* @__PURE__ */ React8.createElement(
      "input",
      {
        type: "radio",
        name: "tb-exec-target",
        checked: mode === "default",
        onChange: () => onChoiceChange({ mode: "default", workspaceId: "" })
      }
    ), /* @__PURE__ */ React8.createElement("span", { className: "tb-exec-option-main" }, /* @__PURE__ */ React8.createElement("strong", null, "\u9ED8\u8BA4\u5DE5\u4F5C\u533A"), /* @__PURE__ */ React8.createElement("span", null, "\u4E0D\u5355\u72EC\u5EFA\u9879\u76EE\uFF0C\u76F4\u63A5\u5728\u9ED8\u8BA4\u5DE5\u4F5C\u533A\u6267\u884C"))), items.map((item) => {
      const active = mode === "workspace" && activeWorkspaceId === item.workspaceId;
      return /* @__PURE__ */ React8.createElement("label", { key: item.workspaceId, className: classNames("tb-exec-option", active && "is-active") }, /* @__PURE__ */ React8.createElement(
        "input",
        {
          type: "radio",
          name: "tb-exec-target",
          checked: active,
          onChange: () => onChoiceChange({ mode: "workspace", workspaceId: item.workspaceId })
        }
      ), /* @__PURE__ */ React8.createElement("span", { className: "tb-exec-option-main" }, /* @__PURE__ */ React8.createElement("strong", null, item.title), /* @__PURE__ */ React8.createElement("span", null, item.path)));
    }), /* @__PURE__ */ React8.createElement("label", { className: classNames("tb-exec-option", mode === "new" && "is-active") }, /* @__PURE__ */ React8.createElement("input", { type: "radio", name: "tb-exec-target", checked: mode === "new", onChange: () => onChoiceChange({ mode: "new", workspaceId: "" }) }), /* @__PURE__ */ React8.createElement("span", { className: "tb-exec-option-main" }, /* @__PURE__ */ React8.createElement("strong", null, "\u65B0\u5EFA\u9879\u76EE"), /* @__PURE__ */ React8.createElement("span", null, "\u65B0\u5EFA\u4E00\u4E2A\u76EE\u5F55\u5E76\u6CE8\u518C\u4E3A\u5DE5\u4F5C\u533A"))), mode === "new" ? /* @__PURE__ */ React8.createElement("div", { className: "tb-exec-new" }, /* @__PURE__ */ React8.createElement("label", null, /* @__PURE__ */ React8.createElement("span", null, "\u7236\u76EE\u5F55"), /* @__PURE__ */ React8.createElement(
      "input",
      {
        className: "tb-exec-input",
        value: project.parentPath,
        placeholder: "\u4F8B\u5982 /home/user/projects",
        onChange: (event) => onNewProjectChange({ ...project, parentPath: event.target.value })
      }
    )), /* @__PURE__ */ React8.createElement("label", null, /* @__PURE__ */ React8.createElement("span", null, "\u9879\u76EE\u540D"), /* @__PURE__ */ React8.createElement(
      "input",
      {
        className: "tb-exec-input",
        value: project.name,
        placeholder: "\u4F8B\u5982 \u5BA2\u6237\u8DDF\u8FDB\u63D0\u9192",
        onChange: (event) => onNewProjectChange({ ...project, name: event.target.value })
      }
    ))) : null), /* @__PURE__ */ React8.createElement("div", { className: "tb-dialog-actions" }, /* @__PURE__ */ React8.createElement("button", { type: "button", className: "tb-btn tb-btn-ghost", onClick: onCancel, disabled: loading }, "\u53D6\u6D88"), /* @__PURE__ */ React8.createElement("button", { type: "button", className: "tb-btn tb-btn-primary", onClick: onConfirm, disabled: !canConfirm }, loading ? /* @__PURE__ */ React8.createElement("span", { className: "tb-spin tb-spin-sm" }) : null, "\u5F00\u59CB\u6267\u884C")))
  );
}

// task-brief/src/client/pages/InterviewPage.jsx
var FALLBACK_VOICE = Object.freeze({
  supported: false,
  readiness: "unavailable",
  preparation: null,
  listening: false,
  transcribing: false,
  interimText: "",
  level: 0,
  error: "\u8BED\u97F3\u529F\u80FD\u5F53\u524D\u4E0D\u53EF\u7528",
  language: "zh",
  languages: ["zh"],
  ttsSupported: false,
  ttsEnabled: false,
  speaking: false,
  ttsSynthesizing: false,
  ttsProvider: "",
  ttsReplyMode: "none",
  ttsFastAvailable: false,
  ttsHqAvailable: false,
  ttsVoices: [],
  ttsVoiceId: "",
  ttsPreviewStatus: {},
  ttsPreviewingId: "",
  ttsPreviewText: ""
});
function useVoiceStore(voice) {
  const subscribe = React9.useCallback(
    (onStoreChange) => {
      if (!voice || typeof voice.subscribe !== "function") return () => {
      };
      try {
        const unsubscribe = voice.subscribe(onStoreChange);
        return typeof unsubscribe === "function" ? unsubscribe : () => {
        };
      } catch (err) {
        return () => {
        };
      }
    },
    [voice]
  );
  const getSnapshot = React9.useCallback(() => {
    if (!voice || typeof voice.getSnapshot !== "function") return FALLBACK_VOICE;
    try {
      return voice.getSnapshot() || FALLBACK_VOICE;
    } catch (err) {
      return FALLBACK_VOICE;
    }
  }, [voice]);
  return React9.useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}
function mapApiError(err) {
  if (!err) return { message: "\u8BF7\u6C42\u6CA1\u6709\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002", retryable: true, restart: false };
  if (err.name === "AbortError" || err.code === "aborted") return null;
  const message = errorText(err) || "\u8BF7\u6C42\u6CA1\u6709\u5B8C\u6210\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002";
  if (err.code === "ended" || err.code === "interview-not-found") {
    return { message, retryable: false, restart: true };
  }
  if (err.code === "too-early") return { message, retryable: false, restart: false };
  if (err.code === "busy") return { message, retryable: true, restart: false };
  return { message, retryable: err.retryable !== false, restart: false };
}
function readTextFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(reader.error || new Error("\u6587\u4EF6\u8BFB\u53D6\u5931\u8D25"));
    reader.readAsText(file);
  });
}
function BootSplash({ text }) {
  return /* @__PURE__ */ React9.createElement("div", { className: "tb-boot", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React9.createElement("span", { className: "tb-boot-mark", "aria-hidden": "true" }, /* @__PURE__ */ React9.createElement(SparkIcon, { size: 22 })), /* @__PURE__ */ React9.createElement("p", null, text || "\u6B63\u5728\u6062\u590D\u4E0A\u6B21\u7684\u8BBF\u8C08\u2026"), /* @__PURE__ */ React9.createElement("span", { className: "tb-boot-bar", "aria-hidden": "true" }));
}
function InterviewPage({ ctx, api, executor, voice, sessionId = null, embedded = false }) {
  const apiRef = React9.useRef(api);
  apiRef.current = api;
  const executorRef = React9.useRef(executor);
  executorRef.current = executor;
  const sessionIdRef = React9.useRef(sessionId);
  React9.useEffect(() => {
    sessionIdRef.current = sessionId;
  }, [sessionId]);
  const [screen, setScreen] = React9.useState("start");
  const screenRef = React9.useRef("start");
  React9.useEffect(() => {
    screenRef.current = screen;
  }, [screen]);
  const [restoring, setRestoring] = React9.useState(() => Boolean(embedded ? sessionId : readStoredSession()));
  const [starting, setStarting] = React9.useState(false);
  const [startError, setStartError] = React9.useState(null);
  const [interviewId, setInterviewId] = React9.useState(null);
  const interviewIdRef = React9.useRef(null);
  React9.useEffect(() => {
    interviewIdRef.current = interviewId;
  }, [interviewId]);
  const [startedAt, setStartedAt] = React9.useState(0);
  const [durationMs, setDurationMs] = React9.useState(0);
  const [deadline, setDeadline] = React9.useState(0);
  const [phase, setPhase] = React9.useState("interviewing");
  const [canConclude, setCanConclude] = React9.useState(false);
  const [concluded, setConcluded] = React9.useState(false);
  const [messages, setMessages] = React9.useState([]);
  const messagesRef = React9.useRef(messages);
  React9.useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);
  const [streaming, setStreaming] = React9.useState("");
  const streamingRef = React9.useRef("");
  const [thinking, setThinking] = React9.useState(false);
  const [busy, setBusy] = React9.useState(false);
  const busyRef = React9.useRef(false);
  const [sendError, setSendError] = React9.useState(null);
  const [brief, setBrief] = React9.useState(() => emptyBrief());
  const prevBriefRef = React9.useRef(brief);
  const flashSeqRef = React9.useRef(0);
  const [flashes, setFlashes] = React9.useState({});
  const [draft, setDraft] = React9.useState("");
  const [attachments, setAttachments] = React9.useState([]);
  const attachmentsRef = React9.useRef(attachments);
  React9.useEffect(() => {
    attachmentsRef.current = attachments;
  }, [attachments]);
  const [focusToken, setFocusToken] = React9.useState(0);
  const [confirm, setConfirm] = React9.useState(null);
  const [ending, setEnding] = React9.useState(false);
  const [endedData, setEndedData] = React9.useState(null);
  const [endedNotice, setEndedNotice] = React9.useState(null);
  const [executeState, setExecuteState] = React9.useState({ status: "idle" });
  const [voiceNotice, setVoiceNotice] = React9.useState(null);
  const [micBusy, setMicBusy] = React9.useState(false);
  const [docState, setDocState] = React9.useState({ status: "idle", text: "", error: null });
  const docAbortRef = React9.useRef(null);
  const [executeDialogOpen, setExecuteDialogOpen] = React9.useState(false);
  const [executeTargets, setExecuteTargets] = React9.useState({ status: "idle", items: [], error: null });
  const [executeChoice, setExecuteChoice] = React9.useState({ mode: "default", workspaceId: "" });
  const [newProject, setNewProject] = React9.useState({ parentPath: "", name: "" });
  const abortRef = React9.useRef(null);
  const lastFailedRef = React9.useRef(null);
  const lastTranscriptRef = React9.useRef({ text: "", at: 0 });
  const sendTextRef = React9.useRef(() => {
  });
  const voiceState = useVoiceStore(voice);
  const voiceRef = React9.useRef(voiceState);
  React9.useEffect(() => {
    voiceRef.current = voiceState;
  }, [voiceState]);
  React9.useEffect(() => {
    if (!voiceState || !voiceState.autoStopped) return;
    const actions = voice && voice.actions;
    if (actions && typeof actions.ackAutoStop === "function") {
      try {
        actions.ackAutoStop();
      } catch (err) {
      }
    }
    const maxMinutes = Math.max(1, Math.round((Number(voiceState.maxRecordingMs) || 6e5) / 6e4));
    setVoiceNotice(`\u5F55\u97F3\u5DF2\u5230\u6700\u957F\u65F6\u957F\uFF08${maxMinutes} \u5206\u949F\uFF09\uFF0C\u5DF2\u81EA\u52A8\u7ED3\u675F\u5E76\u53D1\u9001\u3002\u53EF\u4EE5\u7EE7\u7EED\u8BF4\u8BDD\u6216\u6253\u5B57\u8865\u5145\u3002`);
  }, [voiceState, voice]);
  React9.useEffect(() => {
    const error = voiceState && typeof voiceState.error === "string" ? voiceState.error : "";
    if (!error) return;
    setVoiceNotice(error);
    const actions = voice && voice.actions;
    if (actions && typeof actions.clearError === "function") {
      try {
        actions.clearError();
      } catch (err) {
      }
    }
  }, [voiceState, voice]);
  function goTo(nextScreen) {
    screenRef.current = nextScreen;
    setScreen(nextScreen);
  }
  function applyBrief(raw, options = {}) {
    const next = normalizeBrief(raw);
    const prev = prevBriefRef.current;
    const changed = {};
    BRIEF_SECTIONS.forEach((section) => {
      const before = JSON.stringify(prev[section.key] == null ? null : prev[section.key]);
      const after = JSON.stringify(next[section.key] == null ? null : next[section.key]);
      if (before !== after) {
        flashSeqRef.current += 1;
        changed[section.key] = flashSeqRef.current;
      }
    });
    prevBriefRef.current = next;
    setBrief(next);
    if (!options.silent && Object.keys(changed).length > 0) {
      setFlashes((current) => ({ ...current, ...changed }));
    }
  }
  function applyPhaseEvent(nextPhase, remainingMsValue) {
    if (remainingMsValue != null && Number.isFinite(Number(remainingMsValue))) {
      setDeadline(Date.now() + Math.max(0, Number(remainingMsValue)));
    }
    if (!nextPhase) return;
    if (nextPhase === "concluding") setPhase("concluding");
    else if (nextPhase === "ended") setPhase("overtime");
    else setPhase(nextPhase);
    if (nextPhase !== "interviewing") setCanConclude(true);
  }
  function speakIfEnabled(text) {
    const current = voiceRef.current || {};
    const actions = voice && voice.actions;
    if (!current.ttsEnabled || !text || !actions || typeof actions.speak !== "function") return;
    try {
      Promise.resolve(actions.speak(stripForSpeech(text))).catch(() => {
      });
    } catch (err) {
    }
  }
  function appendAssistant(rawMessage, options = {}) {
    const [message] = normalizeMessages([rawMessage]);
    if (!message) return;
    setMessages((prev) => [...prev, message]);
    if (options.speak !== false) speakIfEnabled(options.speakText || message.text);
  }
  function stopVoice() {
    const actions = voice && voice.actions;
    if (!actions) return;
    try {
      if (typeof actions.cancelListening === "function") actions.cancelListening();
    } catch (err) {
    }
    try {
      if (typeof actions.stopSpeaking === "function") Promise.resolve(actions.stopSpeaking()).catch(() => {
      });
    } catch (err) {
    }
  }
  async function fetchSnapshot(id) {
    const fn = apiRef.current && apiRef.current.getSnapshot;
    if (!id || typeof fn !== "function") return null;
    let lastError = null;
    const attempts = [id, { interviewId: id }];
    for (const arg of attempts) {
      try {
        const snapshot = await fn(arg);
        if (snapshot && typeof snapshot === "object") return snapshot;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError) throw lastError;
    return null;
  }
  async function fetchSessionSnapshot(id) {
    if (!id) return null;
    const apiInstance = apiRef.current;
    if (!apiInstance) return null;
    try {
      if (typeof apiInstance.getSnapshotForSession === "function") {
        return await apiInstance.getSnapshotForSession(id);
      }
      if (typeof apiInstance.getSnapshot === "function") {
        return await apiInstance.getSnapshot({ sessionId: id });
      }
    } catch (err) {
      if (err && err.code === "interview-not-found") return null;
      throw err;
    }
    return null;
  }
  function applySnapshot(snapshot, options = {}) {
    if (!snapshot || typeof snapshot !== "object") return false;
    if (Number.isFinite(Number(snapshot.startedAt))) setStartedAt(Number(snapshot.startedAt));
    if (Number.isFinite(Number(snapshot.durationMs))) setDurationMs(Number(snapshot.durationMs));
    if (snapshot.remainingMs != null && Number.isFinite(Number(snapshot.remainingMs))) {
      setDeadline(Date.now() + Math.max(0, Number(snapshot.remainingMs)));
    }
    const nextPhase = snapshot.phase === "concluding" ? "overtime" : snapshot.phase;
    if (nextPhase === "interviewing" || nextPhase === "overtime" || nextPhase === "ended") {
      setPhase(nextPhase);
    }
    if (snapshot.interviewId) {
      interviewIdRef.current = snapshot.interviewId;
      setInterviewId(snapshot.interviewId);
    }
    if (nextPhase !== "interviewing") setCanConclude(true);
    if (snapshot.canConclude) setCanConclude(true);
    if (snapshot.endedAt) setConcluded(true);
    if (Array.isArray(snapshot.messages) && snapshot.messages.length > 0) {
      setMessages(normalizeMessages(snapshot.messages));
    }
    if (snapshot.brief) applyBrief(snapshot.brief, { silent: Boolean(options.silent) });
    return true;
  }
  React9.useEffect(() => {
    let cancelled = false;
    if (embedded) {
      if (!sessionId) {
        setRestoring(false);
        return void 0;
      }
      resetLocalState({ clearStorage: false });
      setRestoring(true);
      (async () => {
        try {
          const snapshot = await fetchSessionSnapshot(sessionId);
          if (cancelled) return;
          if (!snapshot) {
            setRestoring(false);
            return;
          }
          const ended = snapshot.endedAt || snapshot.phase === "ended";
          applySnapshot(snapshot, { silent: true });
          if (ended) {
            const transcript = normalizeMessages(snapshot.messages);
            if (typeof snapshot.document === "string" && snapshot.document.length > 0) {
              setDocState({ status: "ready", text: snapshot.document, error: null });
            }
            setEndedData({
              interviewId: snapshot.interviewId || sessionId,
              brief: normalizeBrief(snapshot.brief),
              transcript,
              endedAt: Number(snapshot.endedAt) || Date.now(),
              startedAt: Number(snapshot.startedAt) || 0,
              durationMs: Number(snapshot.durationMs) || 0
            });
            setPhase("ended");
            goTo("ended");
          } else {
            goTo("interview");
          }
        } catch (err) {
          if (!cancelled) setStartError(`\u8BFB\u53D6\u5F53\u524D\u5BF9\u8BDD\u7684\u4EFB\u52A1\u8BB0\u5F55\u5931\u8D25\uFF1A${errorText(err) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`);
        } finally {
          if (!cancelled) setRestoring(false);
        }
      })();
      return () => {
        cancelled = true;
      };
    }
    const stored = readStoredSession();
    if (!stored || !stored.interviewId) {
      setRestoring(false);
      return void 0;
    }
    ;
    (async () => {
      try {
        const snapshot = await fetchSnapshot(stored.interviewId);
        if (cancelled) return;
        if (!snapshot) throw new Error("\u65E0\u6CD5\u6062\u590D\u8BBF\u8C08");
        const ended = snapshot.endedAt || snapshot.phase === "ended";
        applySnapshot(snapshot, { silent: true });
        if (ended) {
          const transcript = normalizeMessages(snapshot.messages);
          if (typeof snapshot.document === "string" && snapshot.document.length > 0) {
            setDocState({ status: "ready", text: snapshot.document, error: null });
          }
          setEndedData({
            interviewId: stored.interviewId,
            brief: normalizeBrief(snapshot.brief || stored.brief),
            transcript: transcript.length ? transcript : normalizeMessages(stored.messages),
            endedAt: Number(snapshot.endedAt) || stored.endedAt || Date.now(),
            startedAt: Number(snapshot.startedAt) || stored.startedAt || 0,
            durationMs: Number(snapshot.durationMs) || stored.durationMs || 0
          });
          setPhase("ended");
          goTo("ended");
        } else {
          goTo("interview");
        }
      } catch (err) {
        if (!cancelled) clearStoredSession();
      } finally {
        if (!cancelled) setRestoring(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [embedded, sessionId]);
  React9.useEffect(() => {
    if (screen !== "ended") return;
    if (!endedData || !endedData.interviewId) return;
    if (docState.status !== "idle") return;
    startDocumentGeneration(endedData.interviewId);
  }, [screen, endedData, docState.status]);
  React9.useEffect(() => {
    return () => {
      if (abortRef.current) {
        try {
          abortRef.current.abort();
        } catch (err) {
        }
      }
      const actions = voice && voice.actions;
      if (actions) {
        try {
          if (typeof actions.cancelListening === "function") actions.cancelListening();
        } catch (err) {
        }
        try {
          if (typeof actions.stopSpeaking === "function") actions.stopSpeaking();
        } catch (err) {
        }
      }
    };
  }, [voice]);
  async function handleStart(durationSec) {
    const seconds = Number(durationSec);
    if (!Number.isFinite(seconds) || seconds < 60 || seconds > 10800) {
      setStartError("\u8BBF\u8C08\u65F6\u957F\u9700\u8981\u5728 1\u2013180 \u5206\u949F\u4E4B\u95F4\u3002");
      return;
    }
    if (starting) return;
    const apiInstance = apiRef.current;
    if (!apiInstance || typeof apiInstance.startInterview !== "function") {
      setStartError("\u8BBF\u8C08\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
      return;
    }
    const targetSessionId = embedded ? String(sessionIdRef.current || "") : "";
    if (embedded && !targetSessionId) {
      setStartError("\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u5BF9\u8BDD\uFF0C\u518D\u4ECE\u8BE5\u5BF9\u8BDD\u53F3\u4E0A\u89D2\u7684\u4EFB\u52A1\u5E03\u7F6E\u6309\u94AE\u8FDB\u5165\u3002");
      return;
    }
    setStarting(true);
    setStartError(null);
    try {
      let contextText = "";
      if (targetSessionId) {
        const executorInstance = executorRef.current;
        if (!executorInstance || typeof executorInstance.collectSessionContext !== "function") {
          throw new Error("\u8BFB\u53D6\u5F53\u524D\u5BF9\u8BDD\u7684\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
        }
        const contextInfo = await executorInstance.collectSessionContext(targetSessionId);
        contextText = contextInfo && typeof contextInfo.text === "string" ? contextInfo.text : "";
      }
      const request = { durationSec: seconds };
      if (targetSessionId) {
        request.sessionId = targetSessionId;
        request.context = contextText;
        request.carryPrevious = true;
      }
      const snapshot = await apiInstance.startInterview(request);
      if (!snapshot || typeof snapshot !== "object") throw new Error("\u8BBF\u8C08\u670D\u52A1\u8FD4\u56DE\u4E86\u7A7A\u7ED3\u679C\u3002");
      const nextStartedAt = Number(snapshot.startedAt) || Date.now();
      const nextDurationMs = Number(snapshot.durationMs) || seconds * 1e3;
      const remaining = snapshot.remainingMs != null ? Number(snapshot.remainingMs) : nextDurationMs;
      setInterviewId(snapshot.interviewId || null);
      interviewIdRef.current = snapshot.interviewId || null;
      setStartedAt(nextStartedAt);
      setDurationMs(nextDurationMs);
      setDeadline(Date.now() + Math.max(0, remaining));
      setPhase(snapshot.phase === "concluding" ? "overtime" : snapshot.phase || "interviewing");
      setCanConclude(Boolean(snapshot.canConclude));
      setConcluded(Boolean(snapshot.endedAt));
      const seeded = normalizeMessages(snapshot.messages);
      const fallback = normalizeMessages(snapshot.message ? [snapshot.message] : []);
      setMessages(seeded.length ? seeded : fallback);
      speakIfEnabled(snapshot.speak || "");
      prevBriefRef.current = emptyBrief();
      setBrief(emptyBrief());
      applyBrief(snapshot.brief || emptyBrief(), { silent: true });
      setFlashes({});
      setSendError(null);
      setEndedData(null);
      setEndedNotice(null);
      setExecuteState({ status: "idle" });
      setExecuteDialogOpen(false);
      cancelDocumentGeneration();
      setDocState({ status: "idle", text: "", error: null });
      setDraft("");
      setAttachments([]);
      attachmentsRef.current = [];
      setVoiceNotice(null);
      setStreaming("");
      streamingRef.current = "";
      goTo("interview");
      setFocusToken((token) => token + 1);
      if (!embedded) {
        storeSession({
          interviewId: snapshot.interviewId || null,
          durationMs: nextDurationMs,
          startedAt: nextStartedAt,
          phase: snapshot.phase || "interviewing"
        });
      }
    } catch (err) {
      const message = errorText(err) || "\u542F\u52A8\u8BBF\u8C08\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002";
      if (screenRef.current === "ended") {
        setEndedNotice({ tone: "error", text: `\u5F00\u59CB\u65B0\u4E00\u8F6E\u5931\u8D25\uFF1A${message}` });
      } else {
        setStartError(message);
      }
    } finally {
      setStarting(false);
    }
  }
  async function sendMessage(input) {
    const payload = input || {};
    const apiInstance = apiRef.current;
    const id = interviewIdRef.current;
    if (busyRef.current || !id || screenRef.current !== "interview") return;
    const wireText = String(payload.wireText || "");
    if (!wireText.trim()) return;
    if (!apiInstance || typeof apiInstance.chat !== "function") {
      setSendError({ message: "\u8BBF\u8C08\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002", retryable: false, restart: false });
      return;
    }
    busyRef.current = true;
    setBusy(true);
    setSendError(null);
    setThinking(true);
    setStreaming("");
    streamingRef.current = "";
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    abortRef.current = controller;
    const signal = controller ? controller.signal : void 0;
    const attachmentNames = Array.isArray(payload.attachments) ? payload.attachments : [];
    if (payload.appendLocal !== false) {
      const displayText = String(payload.displayText || "").trim();
      const localMessage = {
        id: uid("local"),
        role: "user",
        text: displayText || (attachmentNames.length ? `\u5DF2\u53D1\u9001 ${attachmentNames.length} \u4E2A\u9644\u4EF6` : ""),
        at: Date.now(),
        attachments: attachmentNames
      };
      if (localMessage.text) setMessages((prev) => [...prev, localMessage]);
    }
    const sink = { done: null, error: null, speak: "" };
    let rerun = null;
    const onEvent = (event) => {
      if (!event || !event.type) return;
      if (event.type === "delta" && typeof event.text === "string") {
        if (!event.text) return;
        setThinking(false);
        streamingRef.current += event.text;
        setStreaming(streamingRef.current);
      } else if (event.type === "brief" && event.brief) {
        applyBrief(event.brief);
      } else if (event.type === "phase") {
        applyPhaseEvent(event.phase, event.remainingMs);
      } else if (event.type === "speak" && typeof event.text === "string") {
        sink.speak = event.text;
      } else if (event.type === "done") {
        sink.done = event;
      } else if (event.type === "error") {
        sink.error = event;
      }
    };
    try {
      const request = { interviewId: id, text: wireText, signal, onEvent };
      await apiInstance.chat(request, { signal, onEvent });
      if (sink.done) {
        if (sink.done.brief) applyBrief(sink.done.brief);
        if (sink.done.message) appendAssistant(sink.done.message, { speakText: sink.done.speak || sink.speak });
        if (sink.done.phase) {
          applyPhaseEvent(sink.done.phase === "concluding" ? "overtime" : sink.done.phase, sink.done.remainingMs);
        }
        if (sink.done.canConclude) setCanConclude(true);
        lastFailedRef.current = null;
      } else if (streamingRef.current.trim()) {
        appendAssistant({ role: "assistant", text: streamingRef.current, at: Date.now() });
      }
    } catch (err) {
      const failure = mapApiError(err);
      if (failure) {
        if (streamingRef.current.trim()) {
          appendAssistant({ role: "assistant", text: streamingRef.current, at: Date.now(), kind: "failed" }, { speak: false });
        }
        if (err && err.code === "ended" && !payload.retriedAfterEnd && screenRef.current === "interview") {
          rerun = { ...payload, appendLocal: false, retriedAfterEnd: true };
        } else {
          lastFailedRef.current = failure.retryable ? { ...payload, appendLocal: false } : null;
          setSendError(failure);
        }
      }
    } finally {
      busyRef.current = false;
      abortRef.current = null;
      setBusy(false);
      setThinking(false);
      setStreaming("");
      streamingRef.current = "";
    }
    if (rerun) {
      window.setTimeout(() => {
        sendMessage(rerun);
      }, 120);
    }
  }
  sendTextRef.current = (text) => {
    sendMessage({ wireText: text, displayText: text });
  };
  function acceptTranscript(rawText) {
    const value = String(rawText || "").trim();
    if (!value) return;
    const now = Date.now();
    const last = lastTranscriptRef.current;
    if (last.text === value && now - last.at < 2e3) return;
    lastTranscriptRef.current = { text: value, at: now };
    if (screenRef.current !== "interview" || busyRef.current) {
      setVoiceNotice("\u8BED\u97F3\u5DF2\u8BC6\u522B\uFF0C\u4F46\u5F53\u524D\u6682\u65F6\u65E0\u6CD5\u53D1\u9001\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002");
      return;
    }
    setVoiceNotice(null);
    sendTextRef.current(value);
  }
  React9.useEffect(() => {
    const actions = voice && voice.actions;
    if (!actions || typeof actions.setTranscriptHandler !== "function") return void 0;
    try {
      actions.setTranscriptHandler((text) => acceptTranscript(text));
    } catch (err) {
      return void 0;
    }
    return () => {
      try {
        actions.setTranscriptHandler(null);
      } catch (err) {
      }
    };
  }, [voice]);
  async function handleMicToggle() {
    if (micBusy) return;
    const actions = voice && voice.actions;
    const state = voiceRef.current || {};
    const readiness = state.readiness;
    if (!actions || !state.supported) return;
    if (state.transcribing) {
      setVoiceNotice(null);
      if (typeof actions.cancelListening === "function") {
        try {
          await actions.cancelListening();
        } catch {
        }
      }
      return;
    }
    if (readiness === "unavailable" || readiness === "checking" || readiness === "preparing") return;
    setVoiceNotice(null);
    setMicBusy(true);
    try {
      if (readiness === "needs-setup" || readiness === "error") {
        if (typeof actions.prepare !== "function") {
          setVoiceNotice("\u8BED\u97F3\u529F\u80FD\u6682\u65F6\u4E0D\u53EF\u7528\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57\u53D1\u9001\u3002");
          return;
        }
        await actions.prepare();
        return;
      }
      if (state.listening) {
        if (typeof actions.stopListening !== "function") return;
        const text = await actions.stopListening();
        if (text) acceptTranscript(text);
        return;
      }
      if (typeof actions.startListening !== "function") return;
      if ((state.speaking || state.ttsSynthesizing) && typeof actions.stopSpeaking === "function") {
        try {
          Promise.resolve(actions.stopSpeaking()).catch(() => {
          });
        } catch (err) {
        }
      }
      await actions.startListening();
    } catch (err) {
      setVoiceNotice(errorText(err) || "\u8BED\u97F3\u64CD\u4F5C\u6CA1\u6709\u6210\u529F\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6253\u5B57\u53D1\u9001\u3002");
    } finally {
      setMicBusy(false);
    }
  }
  function handleToggleTts() {
    const actions = voice && voice.actions;
    if (!actions) return;
    const state = voiceRef.current || {};
    try {
      if ((state.speaking || state.ttsSynthesizing) && typeof actions.stopSpeaking === "function") {
        Promise.resolve(actions.stopSpeaking()).catch(() => {
        });
        return;
      }
      if (typeof actions.toggleTts === "function") actions.toggleTts();
    } catch (err) {
      setVoiceNotice("\u8BED\u97F3\u6717\u8BFB\u6682\u65F6\u4E0D\u53EF\u7528\u3002");
    }
  }
  function readAttachment(attachment) {
    const file = attachment.file;
    if (!file) {
      patchAttachment(attachment.id, { status: "error", error: "\u6587\u4EF6\u4E0D\u53EF\u7528" });
      return;
    }
    if (attachment.size > 2 * 1024 * 1024) {
      patchAttachment(attachment.id, { status: "error", error: "\u6587\u4EF6\u8D85\u8FC7 2MB\uFF0C\u4EC5\u53D1\u9001\u6587\u4EF6\u540D" });
      return;
    }
    readTextFile(file).then((raw) => {
      const truncated = raw.length > MAX_ATTACHMENT_CHARS;
      patchAttachment(attachment.id, {
        status: "ready",
        content: truncated ? raw.slice(0, MAX_ATTACHMENT_CHARS) : raw,
        truncated
      });
    }).catch((err) => {
      patchAttachment(attachment.id, { status: "error", error: errorText(err) || "\u8BFB\u53D6\u5931\u8D25" });
    });
  }
  function patchAttachment(id, patch) {
    setAttachments((prev) => prev.map((item) => item.id === id ? { ...item, ...patch } : item));
  }
  function handleAddFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    const current = attachmentsRef.current;
    const room = Math.max(0, MAX_ATTACHMENTS - current.length);
    if (room <= 0) return;
    const created = files.slice(0, room).map((file) => {
      const ext = fileExtension(file.name);
      const isText = TEXT_EXTENSIONS.has(ext) || (file.type || "").indexOf("text/") === 0;
      return {
        id: uid("att"),
        name: file.name || "\u672A\u547D\u540D\u9644\u4EF6",
        size: Number(file.size) || 0,
        ext,
        kind: isText ? "text" : "file",
        status: isText ? "reading" : "ready",
        content: "",
        truncated: false,
        error: null,
        file
      };
    });
    const nextList = [...current, ...created];
    attachmentsRef.current = nextList;
    setAttachments(nextList);
    created.forEach((attachment) => {
      if (attachment.kind === "text") readAttachment(attachment);
    });
  }
  function handleRemoveAttachment(id) {
    const nextList = attachmentsRef.current.filter((item) => item.id !== id);
    attachmentsRef.current = nextList;
    setAttachments(nextList);
  }
  function handleComposerSend() {
    if (busyRef.current || ending) return;
    const list = attachmentsRef.current;
    if (list.some((item) => item.status === "reading")) return;
    const usable = list.filter((item) => item.status === "ready" || item.status === "error");
    const text = draft.trim();
    if (!text && usable.length === 0) return;
    const wireParts = [];
    usable.forEach((attachment) => {
      if (attachment.kind === "text" && attachment.status === "ready" && attachment.content) {
        wireParts.push(`\u3010\u9644\u4EF6\uFF1A${attachment.name}\u3011
${attachment.content}`);
      } else {
        wireParts.push(`\u3010\u9644\u4EF6\uFF1A${attachment.name}\u3011\uFF08\u672A\u8BFB\u53D6\u5185\u5BB9\uFF0C\u4EC5\u544A\u77E5\u6587\u4EF6\u540D\uFF09`);
      }
    });
    const wireText = wireParts.length ? `${wireParts.join("\n\n")}${text ? `

${text}` : ""}` : text;
    setDraft("");
    setAttachments([]);
    attachmentsRef.current = [];
    setFocusToken((token) => token + 1);
    sendMessage({ wireText, displayText: text, attachments: usable.map((item) => item.name) });
  }
  function handleSuggestion(text) {
    setDraft(text);
    setFocusToken((token) => token + 1);
  }
  function handleTimeUp() {
    setCanConclude(true);
    setPhase((current) => current === "interviewing" ? "overtime" : current);
  }
  function handleRetry() {
    if (busyRef.current) return;
    const last = lastFailedRef.current;
    if (!last) {
      setSendError(null);
      return;
    }
    sendMessage({ ...last, appendLocal: false });
  }
  async function runConclude(options = {}) {
    const apiInstance = apiRef.current;
    const id = interviewIdRef.current;
    if (busyRef.current || !id) return;
    if (!apiInstance || typeof apiInstance.conclude !== "function") {
      if (!options.silent) setSendError({ message: "\u7ED3\u8BBA\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002", retryable: false, restart: false });
      return;
    }
    busyRef.current = true;
    setBusy(true);
    setSendError(null);
    setThinking(true);
    setStreaming("");
    streamingRef.current = "";
    setPhase("concluding");
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    abortRef.current = controller;
    const signal = controller ? controller.signal : void 0;
    const sink = { done: null, error: null, speak: "" };
    const onEvent = (event) => {
      if (!event || !event.type) return;
      if (event.type === "delta" && typeof event.text === "string") {
        if (!event.text) return;
        setThinking(false);
        streamingRef.current += event.text;
        setStreaming(streamingRef.current);
      } else if (event.type === "brief" && event.brief) {
        applyBrief(event.brief);
      } else if (event.type === "phase") {
        if (event.phase === "concluding") setPhase("concluding");
        if (event.remainingMs != null && Number.isFinite(Number(event.remainingMs))) {
          setDeadline(Date.now() + Math.max(0, Number(event.remainingMs)));
        }
        if (event.canConclude) setCanConclude(true);
      } else if (event.type === "speak" && typeof event.text === "string") {
        sink.speak = event.text;
      } else if (event.type === "done") {
        sink.done = event;
      } else if (event.type === "error") {
        sink.error = event;
      }
    };
    try {
      const request = { interviewId: id, signal, onEvent };
      await apiInstance.conclude(request, { signal, onEvent });
      if (sink.done) {
        if (sink.done.brief) applyBrief(sink.done.brief);
        if (sink.done.message) appendAssistant(sink.done.message, { speakText: sink.done.speak || sink.speak });
        if (sink.done.remainingMs != null && Number.isFinite(Number(sink.done.remainingMs))) {
          setDeadline(Date.now() + Math.max(0, Number(sink.done.remainingMs)));
        }
        setPhase("overtime");
        setCanConclude(true);
        setConcluded(true);
      } else if (streamingRef.current.trim()) {
        appendAssistant({ role: "assistant", text: streamingRef.current, at: Date.now(), kind: "conclusion" });
        setConcluded(true);
      }
      lastFailedRef.current = null;
    } catch (err) {
      const failure = mapApiError(err);
      if (streamingRef.current.trim()) {
        appendAssistant({ role: "assistant", text: streamingRef.current, at: Date.now(), kind: "conclusion" }, { speak: false });
      }
      setPhase((current) => current === "concluding" ? "overtime" : current);
      if (failure && !options.silent) setSendError(failure);
    } finally {
      busyRef.current = false;
      abortRef.current = null;
      setBusy(false);
      setThinking(false);
      setStreaming("");
      streamingRef.current = "";
    }
  }
  function handleConclude() {
    if (busyRef.current || phase === "concluding") return;
    runConclude({});
  }
  async function finishInterview() {
    const apiInstance = apiRef.current;
    const id = interviewIdRef.current;
    const fallbackBrief = normalizeBrief(prevBriefRef.current);
    const fallbackTranscript = normalizeMessages(messagesRef.current);
    let nextData;
    let notice = null;
    const endAbort = typeof AbortController === "function" ? new AbortController() : null;
    const endTimer = endAbort ? setTimeout(() => {
      try {
        endAbort.abort();
      } catch (err) {
      }
    }, 2e4) : null;
    try {
      if (!apiInstance || typeof apiInstance.endInterview !== "function") throw new Error("\u8BBF\u8C08\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA");
      const result = await apiInstance.endInterview({ interviewId: id }, endAbort ? endAbort.signal : void 0);
      const remoteBrief = result && result.brief ? normalizeBrief(result.brief) : null;
      const transcript = normalizeMessages(result && result.transcript);
      nextData = {
        interviewId: id,
        brief: remoteBrief || fallbackBrief,
        transcript: transcript.length ? transcript : fallbackTranscript,
        document: result && typeof result.document === "string" ? result.document : "",
        endedAt: Number(result && result.endedAt) || Date.now(),
        startedAt,
        durationMs
      };
    } catch (err) {
      nextData = {
        interviewId: id,
        brief: fallbackBrief,
        transcript: fallbackTranscript,
        document: "",
        endedAt: Date.now(),
        startedAt,
        durationMs
      };
      notice = {
        tone: "error",
        text: `\u670D\u52A1\u7AEF\u7ED3\u675F\u8BBF\u8C08\u5931\u8D25\uFF1A${errorText(err) || "\u7F51\u7EDC\u5F02\u5E38"}\u3002\u5DF2\u4FDD\u7559\u5F53\u524D\u6574\u7406\u7ED3\u679C\u3002`
      };
    } finally {
      if (endTimer !== null) clearTimeout(endTimer);
    }
    applyBrief(nextData.brief, { silent: true });
    setEndedData(nextData);
    setEndedNotice(notice);
    setExecuteState({ status: "idle" });
    setPhase("ended");
    setConcluded(true);
    setSendError(null);
    setThinking(false);
    setStreaming("");
    streamingRef.current = "";
    if (nextData.document) setDocState({ status: "ready", text: nextData.document, error: null });
    else startDocumentGeneration(id);
    goTo("ended");
    if (!embedded) {
      storeSession({
        interviewId: id,
        durationMs,
        startedAt,
        phase: "ended",
        brief: nextData.brief,
        messages: nextData.transcript,
        endedAt: nextData.endedAt
      });
    }
    stopVoice();
  }
  async function confirmEndAction() {
    if (ending) return;
    setConfirm(null);
    setEnding(true);
    if (abortRef.current) {
      try {
        abortRef.current.abort();
      } catch (err) {
      }
    }
    if (canConclude && !concluded && phase !== "concluding") {
      try {
        await runConclude({ silent: true });
      } catch (err) {
      }
    }
    await finishInterview();
    setEnding(false);
  }
  function handleContinue() {
    cancelDocumentGeneration();
    setDocState({ status: "idle", text: "", error: null });
    setEndedData(null);
    setEndedNotice(null);
    setExecuteState({ status: "idle" });
    setSendError(null);
    setConcluded(false);
    const now = Date.now();
    const overtime = Boolean(endedData) && now >= Number(endedData.startedAt || 0) + Number(endedData.durationMs || 0);
    setCanConclude(overtime);
    setPhase(overtime ? "overtime" : "interviewing");
    goTo("interview");
    setFocusToken((token) => token + 1);
    const id = interviewIdRef.current;
    if (id) {
      fetchSnapshot(id).then((snapshot) => {
        if (!snapshot) return;
        if (snapshot.endedAt || snapshot.phase === "ended") return;
        applySnapshot(snapshot, { silent: true });
      }).catch(() => {
      });
    }
  }
  function resetLocalState({ clearStorage = !embedded, screen: nextScreen = "start" } = {}) {
    const actions = voice && voice.actions;
    if (actions) {
      try {
        if (typeof actions.cancelListening === "function") actions.cancelListening();
      } catch (err) {
      }
      try {
        if (typeof actions.stopSpeaking === "function") actions.stopSpeaking();
      } catch (err) {
      }
    }
    if (abortRef.current) {
      try {
        abortRef.current.abort();
      } catch (err) {
      }
    }
    if (clearStorage) clearStoredSession();
    setInterviewId(null);
    interviewIdRef.current = null;
    setStartedAt(0);
    setDurationMs(0);
    setDeadline(0);
    setPhase("interviewing");
    setCanConclude(false);
    setConcluded(false);
    setMessages([]);
    setStreaming("");
    streamingRef.current = "";
    setThinking(false);
    setBusy(false);
    busyRef.current = false;
    setSendError(null);
    prevBriefRef.current = emptyBrief();
    setBrief(emptyBrief());
    setFlashes({});
    setDraft("");
    setAttachments([]);
    attachmentsRef.current = [];
    setFocusToken(0);
    setConfirm(null);
    setEnding(false);
    cancelDocumentGeneration();
    setDocState({ status: "idle", text: "", error: null });
    setEndedData(null);
    setEndedNotice(null);
    setExecuteState({ status: "idle" });
    setExecuteDialogOpen(false);
    setVoiceNotice(null);
    setMicBusy(false);
    setStartError(null);
    setStarting(false);
    setRestoring(false);
    lastFailedRef.current = null;
    lastTranscriptRef.current = { text: "", at: 0 };
    goTo(nextScreen);
  }
  function resetToStart() {
    resetLocalState();
  }
  function cancelDocumentGeneration() {
    const controller = docAbortRef.current;
    docAbortRef.current = null;
    if (controller) {
      try {
        controller.abort();
      } catch (err) {
      }
    }
  }
  function startDocumentGeneration(id, options = {}) {
    const target = id ?? interviewIdRef.current;
    if (!target) {
      setDocState({ status: "error", text: "", error: "\u8BBF\u8C08\u5DF2\u5931\u6548\uFF0C\u65E0\u6CD5\u751F\u6210\u5B8C\u6574\u6587\u6863" });
      return;
    }
    const executorInstance = executorRef.current;
    if (!executorInstance || typeof executorInstance.generateDocument !== "function") {
      setDocState({ status: "error", text: "", error: "\u6587\u6863\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA" });
      return;
    }
    cancelDocumentGeneration();
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    docAbortRef.current = controller;
    setDocState({ status: "loading", text: "", error: null });
    executorInstance.generateDocument(target, {
      refresh: options.refresh === true,
      signal: controller ? controller.signal : void 0,
      onDelta(text) {
        setDocState((current) => ({ ...current, status: "loading", text: current.text + text }));
      }
    }).then((result) => {
      const markdown = result && typeof result.markdown === "string" ? result.markdown.trim() : "";
      if (markdown.length === 0) throw new Error("\u751F\u6210\u7684\u6587\u6863\u4E3A\u7A7A\uFF0C\u8BF7\u91CD\u8BD5");
      setDocState({ status: "ready", text: markdown, error: null });
    }).catch((err) => {
      if (controller && controller.signal.aborted) return;
      setDocState({ status: "error", text: "", error: errorText(err) || "\u751F\u6210\u5B8C\u6574\u6587\u6863\u5931\u8D25\uFF0C\u53EF\u4EE5\u91CD\u8BD5" });
    }).finally(() => {
      if (docAbortRef.current === controller) docAbortRef.current = null;
    });
  }
  function handleRetryDocument() {
    startDocumentGeneration(endedData && endedData.interviewId, { refresh: true });
  }
  function handleExport() {
    if (!endedData) return;
    if (docState.status === "loading") {
      setEndedNotice({ tone: "ok", text: "\u5B8C\u6574\u6587\u6863\u8FD8\u5728\u751F\u6210\uFF0C\u51E0\u79D2\u540E\u518D\u5BFC\u51FA\u5373\u53EF\u3002" });
      return;
    }
    if (docState.status !== "ready" || docState.text.trim().length === 0) {
      setEndedNotice({ tone: "error", text: "\u5B8C\u6574\u6587\u6863\u8FD8\u6CA1\u751F\u6210\u6210\u529F\uFF0C\u8BF7\u5148\u70B9\u201C\u91CD\u8BD5\u201D\u751F\u6210\u6587\u6863\u540E\u518D\u5BFC\u51FA\u3002" });
      return;
    }
    const executorInstance = executorRef.current;
    try {
      if (!executorInstance || typeof executorInstance.exportMarkdown !== "function") {
        throw new Error("\u5BFC\u51FA\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA");
      }
      const document2 = docState.status === "ready" ? docState.text : "";
      const filename = executorInstance.exportMarkdown(endedData.brief, endedData.transcript, document2);
      setEndedNotice({ tone: "ok", text: filename ? `\u5DF2\u5BFC\u51FA ${filename}` : "\u9700\u6C42\u6587\u6863\u5DF2\u5BFC\u51FA\u3002" });
    } catch (err) {
      setEndedNotice({ tone: "error", text: `\u5BFC\u51FA\u5931\u8D25\uFF1A${errorText(err) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"}` });
    }
  }
  function openExecuteDialog() {
    if (!endedData || executeState.status === "running") return;
    if (docState.status !== "ready" || docState.text.trim().length === 0) {
      setEndedNotice({ tone: "error", text: "\u5B8C\u6574\u6587\u6863\u8FD8\u6CA1\u751F\u6210\u6210\u529F\uFF0C\u8BF7\u5148\u70B9\u201C\u91CD\u8BD5\u201D\u751F\u6210\u6587\u6863\u540E\u518D\u53D1\u9001\u6267\u884C\u3002" });
      return;
    }
    setExecuteDialogOpen(true);
    if (executeTargets.status === "loading") return;
    setExecuteTargets({ status: "loading", items: [], error: null });
    const executorInstance = executorRef.current;
    (async () => {
      try {
        const items = executorInstance && typeof executorInstance.listWorkspaces === "function" ? await executorInstance.listWorkspaces() : [];
        let home = "";
        if (executorInstance && typeof executorInstance.getHomeDirectory === "function") {
          try {
            home = await executorInstance.getHomeDirectory();
          } catch (err) {
            home = "";
          }
        }
        setExecuteTargets({ status: "ready", items: Array.isArray(items) ? items : [], error: null });
        setNewProject((current) => current.parentPath ? current : { ...current, parentPath: home || "" });
      } catch (err) {
        setExecuteTargets({ status: "error", items: [], error: errorText(err) || "\u8BFB\u53D6\u9879\u76EE\u5217\u8868\u5931\u8D25" });
      }
    })();
  }
  async function confirmExecute() {
    if (!endedData || executeState.status === "running") return;
    if (docState.status !== "ready" || docState.text.trim().length === 0) {
      setExecuteDialogOpen(false);
      setEndedNotice({ tone: "error", text: "\u5B8C\u6574\u6587\u6863\u5C1A\u672A\u751F\u6210\u6210\u529F\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002" });
      return;
    }
    const executorInstance = executorRef.current;
    setExecuteDialogOpen(false);
    setExecuteState({ status: "running" });
    try {
      if (!executorInstance || typeof executorInstance.executeBrief !== "function") {
        throw new Error("\u6267\u884C\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002");
      }
      let workspaceId = "";
      if (executeChoice.mode === "workspace") workspaceId = executeChoice.workspaceId;
      if (executeChoice.mode === "new") {
        const project = await executorInstance.createProject({
          parentPath: newProject.parentPath,
          name: newProject.name
        });
        workspaceId = project && project.workspaceId ? project.workspaceId : "";
      }
      const document2 = docState.status === "ready" ? docState.text : "";
      const result = await executorInstance.executeBrief(endedData.brief, endedData.transcript, { workspaceId, document: document2 });
      setExecuteState({ status: "done", sessionId: result && result.sessionId });
      setEndedNotice({ tone: "ok", text: "\u5DF2\u521B\u5EFA\u6267\u884C\u4F1A\u8BDD\uFF0C\u4F1A\u5728\u5DE6\u4FA7\u51FA\u73B0\u5E76\u9010\u9879\u6267\u884C\u3002" });
    } catch (err) {
      console.warn("[task-interview] execute failed:", err);
      setExecuteState({ status: "error", error: errorText(err) || "\u53D1\u9001\u6267\u884C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002" });
      setEndedNotice({ tone: "error", text: `\u53D1\u9001\u6267\u884C\u5931\u8D25\uFF1A${errorText(err) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"}` });
    }
  }
  async function sendFollowUp() {
    if (!embedded || !endedData || executeState.status === "running" || executeState.status === "done") return;
    if (docState.status !== "ready" || docState.text.trim().length === 0) {
      setEndedNotice({ tone: "error", text: "\u5B8C\u6574\u6587\u6863\u8FD8\u6CA1\u751F\u6210\u6210\u529F\uFF0C\u8BF7\u5148\u70B9\u201C\u91CD\u8BD5\u201D\u751F\u6210\u6587\u6863\u540E\u518D\u53D1\u9001\u3002" });
      return;
    }
    const targetSessionId = sessionIdRef.current;
    if (!targetSessionId) {
      setEndedNotice({ tone: "error", text: "\u5F53\u524D\u5BF9\u8BDD\u5DF2\u4E0D\u5728\uFF0C\u8BF7\u56DE\u5230\u8BE5\u5BF9\u8BDD\u540E\u91CD\u65B0\u6253\u5F00\u4EFB\u52A1\u5E03\u7F6E\u3002" });
      return;
    }
    const executorInstance = executorRef.current;
    if (!executorInstance || typeof executorInstance.executeFollowUp !== "function") {
      setEndedNotice({ tone: "error", text: "\u53D1\u9001\u670D\u52A1\u5C1A\u672A\u5C31\u7EEA\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002" });
      return;
    }
    setExecuteState({ status: "running" });
    setEndedNotice(null);
    try {
      const result = await executorInstance.executeFollowUp(endedData.brief, {
        sessionId: targetSessionId,
        document: docState.text
      });
      setExecuteState({ status: "done", sessionId: result && result.sessionId, followUp: true });
      setEndedNotice({ tone: "ok", text: "\u5DF2\u53D1\u9001\u5230\u5F53\u524D\u5BF9\u8BDD\uFF0C\u5B83\u4F1A\u63A5\u7740\u5904\u7406\u8FD9\u6B21\u8C03\u6574\u3002" });
      const apiInstance = apiRef.current;
      if (apiInstance && typeof apiInstance.markDelivered === "function") {
        try {
          await apiInstance.markDelivered({ interviewId: endedData.interviewId });
        } catch (err) {
        }
      }
    } catch (err) {
      console.warn("[task-interview] follow-up failed:", err);
      setExecuteState({ status: "error", error: errorText(err) || "\u53D1\u9001\u8C03\u6574\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002" });
      setEndedNotice({ tone: "error", text: `\u53D1\u9001\u8C03\u6574\u5931\u8D25\uFF1A${errorText(err) || "\u8BF7\u7A0D\u540E\u91CD\u8BD5"}` });
    }
  }
  async function handleNextRound() {
    if (starting || executeState.status === "running") return;
    await handleStart(300);
  }
  const elapsedMs = deadline ? Math.max(0, durationMs - Math.max(0, deadline - Date.now())) : 0;
  const completed = briefFilledCount(prevBriefRef.current);
  const confirmIsEnd = Boolean(confirm && confirm.kind === "end");
  const executeDialog = /* @__PURE__ */ React9.createElement(
    ExecuteDialog,
    {
      open: executeDialogOpen,
      targets: executeTargets,
      choice: executeChoice,
      newProject,
      loading: executeState.status === "running",
      onChoiceChange: setExecuteChoice,
      onNewProjectChange: setNewProject,
      onConfirm: confirmExecute,
      onCancel: () => setExecuteDialogOpen(false)
    }
  );
  const confirmDialog = /* @__PURE__ */ React9.createElement(
    ConfirmDialog,
    {
      open: Boolean(confirm),
      title: confirmIsEnd ? "\u7ED3\u675F\u8FD9\u6B21\u8BBF\u8C08\uFF1F" : "\u91CD\u65B0\u5F00\u59CB\u8BBF\u8C08\uFF1F",
      message: confirmIsEnd ? embedded ? "\u7ED3\u675F\u540E\u4F1A\u6574\u7406\u51FA\u8FD9\u4E00\u8F6E\u7684\u8C03\u6574\u9700\u6C42\uFF0C\u53EF\u4EE5\u53D1\u56DE\u5F53\u524D\u5BF9\u8BDD\u7EE7\u7EED\u5904\u7406\u3002" : "\u7ED3\u675F\u540E\u4F1A\u6574\u7406\u51FA\u5B8C\u6574\u9700\u6C42\u6587\u6863\uFF0C\u53EF\u4EE5\u5BFC\u51FA Markdown\uFF0C\u4E5F\u53EF\u4EE5\u4E00\u952E\u53D1\u9001\u5230\u65B0\u4F1A\u8BDD\u6267\u884C\u3002" : "\u5F53\u524D\u8BBF\u8C08\u5185\u5BB9\u4F1A\u88AB\u6E05\u7A7A\uFF0C\u5DF2\u6574\u7406\u7684\u9700\u6C42\u6587\u6863\u4E0D\u4F1A\u4FDD\u7559\u3002",
      detail: confirmIsEnd ? `\u5DF2\u8FDB\u884C ${formatClock(elapsedMs)} \xB7 \u9700\u6C42\u5B8C\u6210\u5EA6 ${completed}/${BRIEF_SECTIONS.length}` : null,
      confirmLabel: confirmIsEnd ? "\u7ED3\u675F\u8BBF\u8C08\u5E76\u6574\u7406" : "\u91CD\u65B0\u5F00\u59CB",
      cancelLabel: "\u518D\u60F3\u60F3",
      tone: confirm && confirm.kind === "restart" ? "danger" : "default",
      loading: Boolean(confirmIsEnd && ending),
      onConfirm: confirmIsEnd ? confirmEndAction : resetToStart,
      onCancel: () => setConfirm(null)
    }
  );
  if (restoring) {
    return /* @__PURE__ */ React9.createElement("div", { className: `tb-shell tb-page${embedded ? " tb-embedded" : ""}`, "data-screen": "restoring" }, /* @__PURE__ */ React9.createElement(BootSplash, null));
  }
  if (screen === "ended") {
    return /* @__PURE__ */ React9.createElement("div", { className: `tb-shell tb-page${embedded ? " tb-embedded" : ""}`, "data-screen": "ended" }, endedData ? /* @__PURE__ */ React9.createElement(
      EndedScreen,
      {
        data: endedData,
        executeState,
        notice: endedNotice,
        docState,
        embedded,
        starting,
        onExport: handleExport,
        onExecute: embedded ? sendFollowUp : openExecuteDialog,
        onContinue: handleContinue,
        onNextRound: embedded ? handleNextRound : null,
        onRestart: () => setConfirm({ kind: "restart" }),
        onRetryDocument: handleRetryDocument
      }
    ) : /* @__PURE__ */ React9.createElement(BootSplash, { text: "\u6B63\u5728\u6574\u7406\u9700\u6C42\u6587\u6863\u2026" }), executeDialog, confirmDialog);
  }
  if (screen !== "interview") {
    return /* @__PURE__ */ React9.createElement("div", { className: `tb-shell tb-page${embedded ? " tb-embedded" : ""}`, "data-screen": "start" }, /* @__PURE__ */ React9.createElement(
      StartScreen,
      {
        onStart: handleStart,
        starting,
        error: startError || (embedded && !sessionId ? "\u8BF7\u5148\u6253\u5F00\u4E00\u4E2A\u5BF9\u8BDD\uFF0C\u518D\u4ECE\u8BE5\u5BF9\u8BDD\u53F3\u4E0A\u89D2\u7684\u4EFB\u52A1\u5E03\u7F6E\u6309\u94AE\u8FDB\u5165\u3002" : null),
        voiceState,
        embedded,
        blocked: Boolean(embedded && !sessionId)
      }
    ), confirmDialog);
  }
  const readingAttachments = attachments.some((item) => item.status === "reading");
  const usableAttachments = attachments.filter((item) => item.status === "ready" || item.status === "error");
  const canSend = !readingAttachments && (draft.trim().length > 0 || usableAttachments.length > 0);
  return /* @__PURE__ */ React9.createElement("div", { className: `tb-shell tb-page is-interview${embedded ? " tb-embedded" : ""}`, "data-screen": "interview" }, /* @__PURE__ */ React9.createElement("div", { className: "tb-interview" }, /* @__PURE__ */ React9.createElement(
    TopBar,
    {
      phase,
      deadline,
      durationMs,
      canConclude,
      busy: busy || ending,
      onConclude: handleConclude,
      onEnd: () => setConfirm({ kind: "end" }),
      onTimeUp: handleTimeUp
    }
  ), /* @__PURE__ */ React9.createElement("div", { className: "tb-workspace" }, /* @__PURE__ */ React9.createElement(
    ChatPanel,
    {
      messages,
      streaming,
      thinking,
      sendError,
      phase,
      onRetry: handleRetry,
      onRestart: () => setConfirm({ kind: "restart" }),
      onUseSuggestion: handleSuggestion
    }
  ), /* @__PURE__ */ React9.createElement(
    BriefPanel,
    {
      brief,
      completed,
      flashes,
      phase,
      concluded
    }
  )), /* @__PURE__ */ React9.createElement(
    Composer,
    {
      value: draft,
      onChange: setDraft,
      onSend: handleComposerSend,
      busy,
      canSend,
      attachments,
      readingAttachments,
      onAddFiles: handleAddFiles,
      onRemoveAttachment: handleRemoveAttachment,
      voiceState,
      voiceActions: voice && voice.actions,
      onMicToggle: handleMicToggle,
      micBusy,
      onToggleTts: handleToggleTts,
      focusToken,
      voiceNotice,
      onDismissVoiceNotice: () => setVoiceNotice(null)
    }
  )), ending ? /* @__PURE__ */ React9.createElement("div", { className: "tb-ending-mask", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React9.createElement("span", { className: "tb-spin", "aria-hidden": "true" }), /* @__PURE__ */ React9.createElement("p", null, "\u6B63\u5728\u6574\u7406\u5E76\u7ED3\u675F\u8BBF\u8C08\u2026")) : null, confirmDialog);
}

// task-brief/src/client/entry.jsx
var PANEL_ID = "task-interview";
var STYLE_ID = "dsh-task-interview-style";
var SIDEBAR_TAB_ID = "dsh-task-interview/sidebar";
var SIDEBAR_TAB_KIND = "task-interview-sidebar";
function injectStyles() {
  if (typeof document === "undefined" || document.getElementById(STYLE_ID) !== null) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = generated_css_default;
  document.head.appendChild(style);
}
var PanelBoundary = class extends React10.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error("[task-interview] panel crashed:", error);
  }
  render() {
    if (this.state.error !== null) {
      return React10.createElement(
        "div",
        { className: "tb-crash" },
        React10.createElement("h2", null, "\u9700\u6C42\u8BBF\u8C08\u9762\u677F\u51FA\u9519\u4E86"),
        React10.createElement("p", null, String(this.state.error && this.state.error.message || this.state.error)),
        React10.createElement("button", {
          type: "button",
          className: "tb-btn tb-btn-primary",
          onClick: () => this.setState({ error: null })
        }, "\u91CD\u65B0\u6253\u5F00")
      );
    }
    return this.props.children;
  }
};
function TaskInterviewIcon(props) {
  const size = props && props.size ? props.size : 20;
  return React10.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.6,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    React10.createElement("path", { d: "M4.5 5.5h15v10.2l-3.1 2.6v-2.6H4.5z" }),
    React10.createElement("path", { d: "M9 9.2h6M9 12h3.6" })
  );
}
var inject = ["slots", "layout", "sessions", "uiWorkspace", "sidebarRight", "sidebarRightTabs"];
function apply(ctx) {
  injectStyles();
  const api = createInterviewApi();
  const executor = createExecutor(ctx);
  const voice = createVoiceFeature(React10, ctx);
  ctx.effect(() => ctx.sidebarRightTabs.register({
    id: SIDEBAR_TAB_ID,
    kind: SIDEBAR_TAB_KIND,
    priority: "extension",
    keepMounted: true,
    title: () => "\u4EFB\u52A1\u5E03\u7F6E",
    guide: [{
      id: "task-interview",
      order: 30,
      title: () => "\u4EFB\u52A1\u5E03\u7F6E",
      description: () => "\u56F4\u7ED5\u5F53\u524D\u5BF9\u8BDD\uFF0C\u7528\u8BED\u97F3\u7EE7\u7EED\u8C03\u6574\u4EFB\u52A1",
      icon: TaskInterviewIcon
    }]
  }), "task-interview: sidebar tab type");
  ctx.slots.inject("sidebar.right.pane.tab", () => ctx.slots.register({
    name: "sidebar.right.pane.tab",
    key: SIDEBAR_TAB_ID
  }, (props) => React10.createElement(
    PanelBoundary,
    null,
    React10.createElement(InterviewPage, {
      ctx,
      api,
      executor,
      voice,
      embedded: true,
      sessionId: props && props.sessionId ? props.sessionId : null
    })
  )));
  ctx.slots.inject("conversation.session.header.utilities", () => ctx.slots.register({
    name: "conversation.session.header.utilities",
    id: "task-interview-open",
    order: -5,
    inject: () => ({
      open: () => ctx.sidebarRight.openTab(SIDEBAR_TAB_KIND)
    })
  }, (props) => React10.createElement("button", {
    type: "button",
    className: "tb-header-trigger",
    title: "\u5728\u5F53\u524D\u5BF9\u8BDD\u4E2D\u5B89\u6392\u4EFB\u52A1",
    "aria-label": "\u5728\u5F53\u524D\u5BF9\u8BDD\u4E2D\u5B89\u6392\u4EFB\u52A1\uFF08\u4EFB\u52A1\u5E03\u7F6E\uFF09",
    onClick: props && props.open
  }, React10.createElement(TaskInterviewIcon, { size: 16 }))));
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID
  }, () => React10.createElement(
    PanelBoundary,
    null,
    React10.createElement(InterviewPage, { ctx, api, executor, voice })
  )));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 5,
    label: () => "\u4EFB\u52A1\u5E03\u7F6E"
  }, TaskInterviewIcon));
}

		return module.exports;
	}
});
