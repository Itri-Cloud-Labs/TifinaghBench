import {createElement, useState} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {assert, expect, it, vi} from 'vitest';
import {Race} from '../src/components/Race';
import {findingRuns, raceSteps} from '../src/data/findings';

vi.mock('@tanstack/react-router', () => ({useParams: () => ({lang: 'en'})}));
vi.mock('react', {spy: true});

it('reserves the finished board height from the first arrival', () => {
	const runs = findingRuns().slice(0, 3);
	const steps = raceSteps(runs);
	const render = () => renderToStaticMarkup(createElement(Race, {runs, steps}));
	const finished = render();
	vi.mocked(useState).mockReturnValueOnce([0, vi.fn()]);
	const first = render();
	expect(first).toContain('1 model');
	const height = /<ol aria-hidden="true"[^>]*style="height:(\d+)px"/;
	const finalHeight = finished.match(height)?.[1];
	assert(finalHeight);
	expect(first.match(height)?.[1]).toBe(finalHeight);
});
