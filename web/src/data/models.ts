// Display metadata the result exports don't carry. Add an entry when a new model's results land.
export type Lab = 'OpenAI' | 'Anthropic' | 'Google' | 'DeepSeek' | 'Zhipu AI' | 'MiniMax' | 'Moonshot AI' | 'Mistral AI' | 'Tencent' | 'Meta' | 'Thinking Machines' | 'Unknown';

export type ModelInfo = {name: string; lab: Lab};

export const models: Record<string, ModelInfo> = {
	'openai/gpt-6.3-astra': {name: 'GPT-6.3-Astra', lab: 'OpenAI'},
	'openai/gpt-6.2-astra': {name: 'GPT-6.2-Astra', lab: 'OpenAI'},
	'openai/gpt-6.2-sol': {name: 'GPT-6.2-Sol', lab: 'OpenAI'},
	'gpt-6.1-sol': {name: 'GPT-6.1-Sol', lab: 'OpenAI'},
	'gpt-6.1-terra': {name: 'GPT-6.1-Terra', lab: 'OpenAI'},
	'gpt-6-astra': {name: 'GPT-6-Astra', lab: 'OpenAI'},
	'gpt-6-luna': {name: 'GPT-6-Luna', lab: 'OpenAI'},
	'claude-fable-5-2': {name: 'Claude Fable 5.2', lab: 'Anthropic'},
	'claude-opus-5-6': {name: 'Claude Opus 5.6', lab: 'Anthropic'},
	'claude-sonnet-5-6': {name: 'Claude Sonnet 5.6', lab: 'Anthropic'},
	'claude-opus-5-5': {name: 'Claude Opus 5.5', lab: 'Anthropic'},
	'claude-sonnet-5-5': {name: 'Claude Sonnet 5.5', lab: 'Anthropic'},
	'claude-haiku-5-5': {name: 'Claude Haiku 5.5', lab: 'Anthropic'},
	'opencode-go/deepseek-v4.1-flash': {name: 'DeepSeek v4.1 Flash', lab: 'DeepSeek'},
	'opencode-go/glm-5.3-flash': {name: 'GLM 5.3 Flash', lab: 'Zhipu AI'},
	'opencode-go/gemini-4-argon': {name: 'Gemini 4 Argon', lab: 'Google'},
	'openrouter/minimax/minimax-m3.1-flash': {name: 'MiniMax M3.1 Flash', lab: 'MiniMax'},
	'openrouter/moonshotai/kimi-k3.1-pro': {name: 'Kimi K3.1 Pro', lab: 'Moonshot AI'},
	'openrouter/mistralai/mistral-large-4-0': {name: 'Mistral Large 4', lab: 'Mistral AI'},
	'openrouter/tencent/hy4-flash': {name: 'Hy4 Flash', lab: 'Tencent'},
	'openrouter/meta/muse-ember-1.1:free': {name: 'Muse Ember 1.1', lab: 'Meta'},
	'openrouter/thinkingmachines/inkling-2-mini': {name: 'Inkling 2 Mini', lab: 'Thinking Machines'},
};

export function modelInfo(id: string): ModelInfo {
	const known = models[id];
	if (known) return known;
	console.warn(`[tifinaghbench] No display metadata for model "${id}"; add it to web/src/data/models.ts.`);
	return {name: id.replace(/^[\w-]+\//, ''), lab: 'Unknown'};
}

export const harnessNames = {codex: 'Codex', 'claude-code': 'Claude Code', opencode: 'OpenCode', pi: 'Pi'} as const;

export const judgeName = (model: string) => models[model]?.name ?? model;
