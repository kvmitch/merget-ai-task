import type { Agent } from '$lib/types/merget';

export const AGENT_COLORS: Record<Agent, string> = {
	claude: '#FFB05F',
	gpt: '#749ECD',
	gemini: '#8749D6'
};

/** UI labels; Figma calls the purple agent "Grok" while data still uses `agent: "gemini"`. */
export const AGENT_LABELS: Record<Agent, string> = {
	claude: 'Claude',
	gpt: 'GPT',
	gemini: 'Grok'
};

/** Order for legend / key-style lists (footer, etc.). */
export const AGENT_LEGEND_ORDER = ['claude', 'gpt', 'gemini'] as const satisfies readonly Agent[];

export function agentDotStyle(agent: Agent): string {
	return `background-color: ${AGENT_COLORS[agent]}`;
}
