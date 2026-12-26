import type { CSSProperties } from 'react'

export const styles = {
  canvasSvg: { position: 'absolute', inset: 0, overflow: 'visible', pointerEvents: 'none' },
  edge: { fill: 'none', stroke: 'var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 30%, transparent))', strokeWidth: 1.5, vectorEffect: 'non-scaling-stroke' },
  activeEdge: { stroke: 'var(--dsw-alias-brand-primary, currentColor)', strokeWidth: 2.5 },
  nodeShell: { position: 'absolute', boxSizing: 'border-box' },
  replyPreview: { position: 'absolute', zIndex: 4, boxSizing: 'border-box', padding: '9px 11px', borderRadius: 9, border: '1px solid var(--dsw-alias-border-l3, color-mix(in srgb, currentColor 26%, transparent))', color: 'var(--dsw-alias-label-primary, CanvasText)', background: 'var(--dsw-alias-bg-base, Canvas)', boxShadow: '0 4px 16px color-mix(in srgb, currentColor 12%, transparent)', fontSize: 12, lineHeight: '18px', display: '-webkit-box', WebkitBoxOrient: 'vertical', overflow: 'hidden', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', pointerEvents: 'none' },
  branchActions: { display: 'flex', flexWrap: 'wrap', gap: 6 },
  branchPanel: { display: 'grid', gap: 7, padding: '8px 10px', fontSize: 12, lineHeight: 1.45, background: 'var(--dsw-alias-bg-layer-1, color-mix(in srgb, currentColor 6%, transparent))', borderRadius: 8 },
  branchQuestion: { display: 'block', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
  dangerButton: { color: 'var(--dsw-alias-danger, #bd3e35)' },
  trashList: { display: 'grid', gap: 6, maxHeight: 150, overflowY: 'auto', margin: 0, padding: 0, listStyle: 'none' },
  trashItem: { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) auto', gap: 8, alignItems: 'center', padding: '3px 6px', fontSize: 12 },
  status: { padding: '20px 14px', lineHeight: 1.6 },
  button: { minHeight: 36, border: '0.5px solid var(--dsw-alias-border-l2, currentColor)', borderRadius: 9, background: 'var(--dsw-alias-bg-layer-1, transparent)', color: 'inherit', padding: '7px 10px', cursor: 'pointer' },
  visuallyHidden: { position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 },
} satisfies Record<string, CSSProperties>

export const mapStyles: string = `
.dsh-threadmap {
  --tm-base: var(--dsw-alias-bg-base, Canvas);
  --tm-ink: var(--dsw-alias-label-primary, CanvasText);
  --tm-accent: var(--dsw-alias-brand-primary, #3468db);
  --tm-inverse: var(--dsw-alias-label-primary-foreground, var(--tm-base));
  --tm-muted: color-mix(in srgb, var(--tm-ink) 72%, var(--tm-base));
  --tm-line: color-mix(in srgb, var(--tm-ink) 15%, transparent);
  --tm-soft: color-mix(in srgb, var(--tm-ink) 6%, var(--tm-base));
  position: relative;
  display: flex;
  flex-direction: column;
  container-type: inline-size;
  height: 100%;
  min-height: 0;
  color: var(--tm-ink);
  background: var(--tm-base);
  font-size: 13px;
  line-height: 1.45;
}
.dsh-threadmap button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  box-sizing: border-box;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  font: inherit;
  color: var(--tm-muted);
  cursor: pointer;
}
.dsh-threadmap button:disabled { opacity: .45; cursor: default; }
.dsh-threadmap button:focus-visible { outline: 2px solid var(--tm-accent); outline-offset: 2px; z-index: 2; }
.dsh-threadmap :is(header,footer) button:is(:hover:enabled,[aria-expanded=true]) {
  background: var(--tm-soft);
  color: var(--tm-ink);
}
.dsh-threadmap header {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  flex: none;
  max-height: 60%;
  overflow: auto;
  gap: 10px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--tm-line);
}
.dsh-threadmap .tm-summary, .dsh-threadmap footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 4px;
}
.dsh-threadmap .tm-summary strong { font-size: 15px; font-weight: 650; }
.dsh-threadmap .tm-meta { color: var(--tm-muted); font-size: 12px; margin-top: 2px; }
.dsh-threadmap .tm-actions, .dsh-threadmap .tm-zoom {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.dsh-threadmap .tm-actions button, .dsh-threadmap footer button { min-height: 34px; min-width: 34px; }
.dsh-threadmap .tm-views {
  display: flex;
  gap: 3px;
  padding: 3px;
  background: var(--tm-soft);
  border-radius: 9px;
}
.dsh-threadmap .tm-views button { flex: 1 1 0; min-width: 0; min-height: 32px; padding: 0 3px; font-size: 12px; }
.dsh-threadmap .tm-views button span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dsh-threadmap .tm-views button[aria-pressed=true] {
  color: var(--tm-accent);
  font-weight: 600;
  background: var(--tm-base);
  box-shadow: 0 1px 4px #0002;
}
.dsh-threadmap .tm-views button[aria-pressed=false]:hover { background: var(--tm-line); }
.dsh-threadmap footer { flex: none; padding: 5px 10px; border-top: 1px solid var(--tm-line); font-size: 12px; }
.dsh-threadmap .tm-percent { min-width: 50px; color: var(--tm-ink); }
.dsh-threadmap .tm-body {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  overflow-anchor: none;
  scrollbar-width: thin;
  background-color: var(--dsw-alias-bg-layer-1, var(--tm-soft));
  background-image: radial-gradient(circle, color-mix(in srgb, var(--tm-ink) 12%, transparent) .8px, transparent 1px);
  background-size: 18px 18px;
  background-attachment: local;
}
.dsh-threadmap .tm-stage { min-width: 100%; min-height: 100%; overflow: clip; cursor: grab; }
.dsh-threadmap .tm-stage:active { cursor: grabbing; }
.dsh-threadmap .tm-canvas { position: relative; transform-origin: top left; }
.dsh-threadmap .tm-node {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  gap: 4px;
  padding: 8px 12px;
  text-align: left;
  color: var(--tm-ink);
  background: var(--tm-base);
  border: 1px solid var(--tm-line);
  border-radius: 11px;
  box-shadow: 0 2px 4px #0000000a;
}
.dsh-threadmap .tm-level {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--tm-muted);
}
.dsh-threadmap .tm-level span { margin-left: auto; }
.dsh-threadmap .tm-question {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  white-space: normal;
  text-wrap: balance;
  overflow-wrap: anywhere;
  font-size: 13px;
  line-height: 18px;
  font-weight: 500;
}
.dsh-threadmap .tm-node[data-muted=true] { color: var(--tm-muted); box-shadow: none; }
.dsh-threadmap .tm-node[data-path=true] { border-color: color-mix(in srgb, var(--tm-accent) 55%, var(--tm-base)); }
.dsh-threadmap .tm-node[data-path=true] .tm-level { color: var(--tm-accent); }
.dsh-threadmap .tm-node[data-path=true] .tm-level::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}
.dsh-threadmap .tm-node[aria-current=step] {
  color: var(--tm-inverse);
  background: var(--tm-accent);
  border-color: var(--tm-accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--tm-accent) 16%, transparent);
}
.dsh-threadmap .tm-node[aria-current=step] .tm-level { color: inherit; }
.dsh-threadmap .tm-node:hover { border-color: var(--tm-accent); box-shadow: 0 2px 10px #0002; }
.dsh-threadmap [data-compact=true] .tm-node {
  flex-direction: row;
  align-items: center;
  padding: 6px 8px;
  gap: 8px;
  border-radius: 8px;
}
.dsh-threadmap [data-compact=true] .tm-level { flex-direction: column; gap: 1px; }
.dsh-threadmap [data-compact=true] .tm-question { flex: 1; font-size: 12px; line-height: 16px; }
.dsh-threadmap .tm-collapse {
  position: absolute;
  left: 50%;
  bottom: -20px;
  transform: translateX(-50%);
  width: 40px;
  height: 40px;
  padding: 0;
}
.dsh-threadmap .tm-collapse span {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  border: 1px solid var(--tm-line);
  background: var(--tm-base);
  box-shadow: 0 1px 3px #0001;
}
.dsh-threadmap .tm-collapse:hover span, .dsh-threadmap .tm-collapse[aria-expanded=false] span {
  color: var(--tm-inverse);
  background: var(--tm-accent);
}
@container (max-width: 345px) {
  .dsh-threadmap .tm-views svg { display: none; }
  .dsh-threadmap .tm-views button { padding: 0; }
  .dsh-threadmap .tm-views button span { white-space: normal; }
}
@container (max-width: 285px) {
  .dsh-threadmap header { padding-inline: 8px; }
  .dsh-threadmap .tm-actions button { min-width: 29px; padding-inline: 5px; }
}
@media (pointer: coarse) {
  .dsh-threadmap :is(header,footer) button { min-width: 40px !important; min-height: 40px !important; }
}

/* Only the current bubble and its incoming edge move while the map is idle. */
@keyframes tm-breathe {
  0%, 24%, 100% { opacity: 0; transform: scale(1); }
  32% { opacity: .42; transform: scale(1.015, 1.04); }
  72% { opacity: 0; transform: scale(1.1, 1.22); }
}
@keyframes tm-flow {
  0% { stroke-dashoffset: 0; opacity: 0; }
  5%, 25% { opacity: 1; }
  30%, 100% { stroke-dashoffset: -100; opacity: 0; }
}
@keyframes tm-preview {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: none; }
}
.dsh-threadmap .tm-flow { display: none; }
@media (prefers-reduced-motion: no-preference) {
  .dsh-threadmap .tm-node {
    transition: transform 180ms cubic-bezier(.2,.85,.35,1.45), box-shadow 160ms, border-color 160ms;
  }
  .dsh-threadmap .tm-active-shell::before {
    content: '';
    position: absolute;
    inset: -3px;
    border: 2px solid var(--tm-accent);
    border-radius: 14px;
    pointer-events: none;
    animation: tm-breathe 3.6s ease-out infinite;
  }
  .dsh-threadmap [data-compact=true] .tm-active-shell::before { border-radius: 11px; }
  .dsh-threadmap .tm-flow {
    display: inline;
    fill: none;
    stroke: var(--tm-accent);
    stroke-width: 7;
    stroke-linecap: round;
    stroke-dasharray: .1 110;
    animation: tm-flow 3.6s ease-in-out infinite;
  }
  .dsh-threadmap .tm-collapse span { transition: transform 180ms ease-out, background 160ms, color 160ms; }
  .dsh-threadmap .tm-collapse[aria-expanded=false] span { transform: rotate(90deg); }
  .dsh-threadmap .tm-collapse:active span { scale: .88; }
  .dsh-threadmap [role=tooltip] { animation: tm-preview 140ms 140ms backwards; }
  @media (hover: hover) {
    .dsh-threadmap .tm-node:hover { transform: translateY(-1px) scale(1.035); }
    .dsh-threadmap .tm-collapse:hover span { scale: 1.13; }
  }
  .dsh-threadmap .tm-node:active { transform: scale(.965); transition-duration: 75ms; }
}
`
