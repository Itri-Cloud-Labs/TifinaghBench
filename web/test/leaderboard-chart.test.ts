import {createElement, type ReactNode} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {assert, expect, it, vi} from 'vitest';
import {LeaderboardChart} from '../src/components/LeaderboardChart';
import {rankedRuns} from '../src/data/runs';

vi.mock('@tanstack/react-router', () => ({
	useParams: () => ({lang: 'en'}),
	Link: ({children}: {children: ReactNode}) => children,
}));

it('uses the Artificial Analysis palette with white OpenAI bars in dark mode', () => {
	const colors: Record<string, string> = {
		OpenAI: '#1f1f1f',
		Anthropic: '#cc785c',
		Google: '#34a853',
		DeepSeek: '#2243e6',
		'Zhipu AI': '#1c7ff8',
		MiniMax: '#eb3568',
		'Moonshot AI': '#047afe',
		'Mistral AI': '#f32e02',
		Tencent: '#5cb9ff',
		Meta: '#0668e1',
		'Thinking Machines': '#8b5cf6',
	};
	for (const run of rankedRuns()) {
		const chart = renderToStaticMarkup(createElement(LeaderboardChart, {runs: [run]}));
		const bar = chart.match(/<rect [^>]*fill="(#[\da-f]{6})"[^>]*>/i);
		assert(bar?.[1]);
		expect(bar[1].toLowerCase()).toBe(colors[run.lab]);
		expect(bar[0].includes('dark:fill-white')).toBe(run.lab === 'OpenAI');
	}
});
