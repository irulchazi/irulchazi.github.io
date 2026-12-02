<div class="data-flow" aria-hidden="true">
	<div class="diagram-label"><span class="bracket">[</span> A SYSTEMS PERSPECTIVE <span class="bracket">]</span></div>
	<svg class="flow-canvas" viewBox="0 0 580 440" fill="none">
		<defs>
			<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#829ca7" opacity=".18" /></pattern>
			<linearGradient id="node-border" x1="248" y1="150" x2="390" y2="294" gradientUnits="userSpaceOnUse"><stop stop-color="#77e6ce" /><stop offset="1" stop-color="#2a5d57" /></linearGradient>
			<radialGradient id="platform-glow"><stop stop-color="#54d6b9" stop-opacity=".1" /><stop offset="1" stop-color="#54d6b9" stop-opacity="0" /></radialGradient>
		</defs>
		<rect width="580" height="440" fill="url(#dots)" />
		<circle cx="320" cy="220" r="200" fill="url(#platform-glow)" />
		<circle cx="320" cy="220" r="151" stroke="#26363e" stroke-dasharray="3 8" />
		<circle cx="320" cy="220" r="113" stroke="#1b3037" />
		<g stroke="#35535a" stroke-width="1.4">
			<path d="M164 100h25c35 0 10 120 59 120" /><path d="M164 220h84" /><path d="M164 340h25c35 0 10-120 59-120" /><path d="M390 220h48" />
		</g>
		<g class="signals" stroke="#78e6cb" stroke-width="2" stroke-linecap="round" stroke-dasharray="5 200">
			<path d="M164 100h25c35 0 10 120 59 120" /><path d="M164 220h84" /><path d="M164 340h25c35 0 10-120 59-120" />
		</g>
		<g class="source-node">
			<rect x="26" y="69" width="138" height="62" rx="8" /><path d="M46 98h4v9h-4zm8-8h4v17h-4zm8 4h4v13h-4z" fill="#80959e" stroke="none" /><text x="80" y="105">Events</text>
			<rect x="26" y="189" width="138" height="62" rx="8" /><ellipse cx="56" cy="210" rx="10" ry="4" /><path d="M46 210v15c0 5 20 5 20 0v-15m-20 7c0 5 20 5 20 0" /><text x="80" y="225">Databases</text>
			<rect x="26" y="309" width="138" height="62" rx="8" /><path d="M48 327h12l5 5v19H48zm12 0v6h5m-13 7h9m-9 5h9" /><text x="80" y="345">Files</text>
		</g>
		<rect x="248" y="152" width="142" height="136" rx="12" fill="#11262a" stroke="url(#node-border)" />
		<path d="m320 178 23 13v27l-23 13-23-13v-27l23-13Z" fill="#76e5cc" fill-opacity=".06" stroke="#76e5cc" stroke-width="1.3" />
		<path d="m297 191 23 13 23-13m-23 13v27m-12-46 24 13" stroke="#76e5cc" stroke-width="1.3" />
		<text x="319" y="252" text-anchor="middle" class="platform-title">Data platform</text>
		<text x="319" y="273" text-anchor="middle" class="platform-detail">BUILD · CONNECT · REFINE</text>
		<circle cx="248" cy="220" r="4" fill="#78e6cb" /><circle cx="390" cy="220" r="4" fill="#78e6cb" />
		<g class="output-node">
			<rect x="438" y="189" width="118" height="62" rx="8" /><path d="m480 217 6-8 7 4 10-14m-4 0h4v4" /><text x="497" y="241" text-anchor="middle">Tools & insights</text>
		</g>
		<text x="26" y="409" class="diagram-note">COMPLEX INPUTS.</text><text x="554" y="409" text-anchor="end" class="diagram-note">USEFUL OUTCOMES.</text>
	</svg>
	<div class="diagram-caption"><span class="caption-line"></span> Thoughtful systems. Real-world impact.</div>
</div>

<style>
	.data-flow { position: relative; width: 100%; }
	.diagram-label { color: #93a6ae; font: .75rem/1.5 var(--font-mono); letter-spacing: .1em; text-align: center; }
	.bracket { color: var(--accent); margin: 0 .65rem; }
	.flow-canvas { display: block; width: 100%; height: auto; overflow: visible; }
	.source-node rect, .output-node rect { fill: #101b24; stroke: #35454f; }
	.source-node path, .source-node ellipse, .output-node path { stroke: #8fa8b0; stroke-width: 1.3; }
	.source-node text, .output-node text { fill: #c2cdd2; stroke: none; font: 12px var(--font-mono); }
	.output-node path { stroke: #78e6cb; }
	.platform-title { fill: #d6f5ec; font: 600 14px var(--font-sans); }
	.platform-detail { fill: #7ca49a; font: 8px var(--font-mono); letter-spacing: .5px; }
	.diagram-note { fill: #71858f; font: 10px var(--font-mono); letter-spacing: 1px; }
	.signals { animation: flow 12s linear infinite; }
	.signals path:nth-child(2) { stroke-dasharray: 5 110; }
	.signals path:nth-child(3) { opacity: .5; }
	.diagram-caption { display: flex; align-items: center; justify-content: center; gap: .7rem; color: #8b9fa8; font-size: .8125rem; }
	.caption-line { width: 24px; height: 1px; background: var(--accent); }
	@keyframes flow { to { stroke-dashoffset: -410; } }
	@media (prefers-reduced-motion: reduce) { .signals { animation: none; } }
</style>
