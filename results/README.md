# TifinaghBench results

Public results of TifinaghBench V1 runs: scores and run metadata only. Per-question results and transcripts are withheld until the datasets are released (see [`tifinagh-dataset/README.md`](../tifinagh-dataset/README.md)).

All runs use the same setup: 1,000 words per dialect, seed 1, batch size 100, all three dialects and tasks, and Claude Haiku 5.5 (on Claude Code) as the judge for Tifinagh → English. Scores use spelling-convention folding; see [methodology](../docs/methodology.md).

## Leaderboard

| # | Model | Harness | Reasoning | **TifinaghBench** | Script score | Strict TifinaghBench |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | [Gemini 4 Argon](2026-10-21-opencode-go-gemini-4-argon-high/report.md) | OpenCode | high | **37.8** | 96.9 | 36.8 |
| 1 | [Claude Opus 5.6](2026-12-21-claude-code-claude-opus-5-6-high/report.md) | Claude Code | high | **36.6** | 96.8 | 35.7 |
| 3 | [Claude Fable 5.2](2026-11-09-claude-code-claude-fable-5-2-medium/report.md) | Claude Code | medium | **34.1** | 96.8 | 32.9 |
| 3 | [Claude Sonnet 5.6](2026-12-21-claude-code-claude-sonnet-5-6-high/report.md) | Claude Code | high | **34.0** | 96.5 | 32.8 |
| 3 | [GPT-6.2-Astra](2026-11-17-opencode-gpt-6.2-astra-high/report.md) | OpenCode (OpenAI API) | high | **33.6** | 97.4 | 32.4 |
| 3 | [GPT-6.3-Astra](2026-12-11-opencode-gpt-6.3-astra-high/report.md) | OpenCode (OpenAI API) | high | **33.3** | 97.3 | 32.3 |
| 7 | [GPT-6.2-Sol](2026-11-17-opencode-gpt-6.2-sol-high/report.md) | OpenCode (OpenAI API) | high | **31.2** | 96.8 | 30.2 |
| 7 | [GPT-6.1-Sol](2026-10-20-codex-gpt-6.1-sol-high/report.md) | Codex | high | **29.9** | 96.5 | 29.0 |
| 9 | [GPT-6-Astra](2026-10-20-codex-gpt-6-astra-low/report.md) | Codex | low | **29.4** | 96.4 | 28.5 |
| 10 | [Claude Opus 5.5](2026-10-20-claude-code-claude-opus-5-5-high/report.md) | Claude Code | high | **27.3** | 96.0 | 26.3 |
| 11 | [GPT-6.1-Terra](2026-10-28-codex-gpt-6.1-terra-high/report.md) | Codex | high | **20.9** | 94.5 | 20.4 |
| 12 | [GPT-6-Luna](2026-10-19-codex-gpt-6-luna-high/report.md) | Codex | high | **18.2** | 88.3 | 17.7 |
| 13 | [DeepSeek v4.1 Flash](2026-10-20-opencode-go-deepseek-v4.1-flash-high/report.md) | OpenCode | high | **16.8** | 93.1 | 16.3 |
| 14 | [Hy4 Flash](2026-11-16-openrouter-hy4-flash-default/report.md) | OpenCode (OpenRouter) | default (on) | **14.9** | 87.1 | 14.5 |
| 14 | [Muse Ember 1.1](2026-12-15-openrouter-muse-ember-1.1-free-high/report.md) | OpenCode (OpenRouter) | high | **13.9** | 87.7 | 13.4 |
| 14 | [Kimi K3.1 Pro](2026-10-31-opencode-kimi-k3.1-pro-high/report.md) | OpenCode | high | **13.8** | 92.0 | 13.2 |
| 17 | [Claude Sonnet 5.5](2026-10-20-claude-code-claude-sonnet-5-5-high/report.md) | Claude Code | high | **12.9** | 89.4 | 12.3 |
| 17 | [GLM 5.3 Flash](2026-10-20-opencode-go-glm-5.3-flash-high/report.md) | OpenCode | high | **12.0** | 80.6 | 11.7 |
| 19 | [Mistral Large 4](2026-11-01-openrouter-mistral-large-4-0-high/report.md) | OpenCode (OpenRouter) | high | **11.7** | 46.6 | 11.5 |
| 20 | [Claude Haiku 5.5](2026-10-20-claude-code-claude-haiku-5-5-high/report.md) | Claude Code | high | **8.0** | 81.3 | 7.9 |
| 21 | [MiniMax M3.1 Flash](2026-10-24-openrouter-minimax-m3.1-flash-high/report.md) | OpenCode (OpenRouter) | high | **1.4** | 56.5 | 1.4 |
| 22 | [Inkling 2 Mini](2026-12-16-openrouter-inkling-2-mini-high/report.md) | OpenCode (OpenRouter) | high | **0.6** | 43.1 | 0.6 |

Models that are statistically tied with the leader of their group share a rank, as on the website. At 1,000 words per dialect the margin of error on TifinaghBench is about ±1–2 points (95%). Gemini 4 Argon and Claude Opus 5.6 are tied for first, 1.2 points apart. Claude Opus 5.6 is 2.4 points ahead of the next group, outside that margin. Claude Fable 5.2, run at medium reasoning rather than high, Claude Sonnet 5.6, GPT-6.2-Astra and GPT-6.3-Astra are tied for third, within 0.8 points of each other; GPT-6.3-Astra scored 0.3 points below GPT-6.2-Astra, well within that margin. GPT-6.2-Sol is 2.1 points behind GPT-6.3-Astra, outside that margin. It is tied with GPT-6.1-Sol, 1.3 points behind it, and clearly ahead of GPT-6-Astra (1.8 points), which is in turn tied with GPT-6.1-Sol. Claude Opus 5.5 is 2.1 points behind GPT-6-Astra, at the edge of that margin, and well ahead of GPT-6.1-Terra, which is in turn clearly ahead of GPT-6-Luna. GPT-6-Luna is 1.4 points ahead of DeepSeek v4.1 Flash, just outside that margin. Hy4 Flash is 1.9 points behind DeepSeek v4.1 Flash, outside that margin; it is tied with Kimi K3.1 Pro and clearly ahead of Claude Sonnet 5.5. Muse Ember 1.1 is 1.0 points behind Hy4 Flash and tied with it, with Kimi K3.1 Pro and with Claude Sonnet 5.5. Kimi K3.1 Pro is tied with Claude Sonnet 5.5, which is tied with GLM 5.3 Flash, but Kimi K3.1 Pro is clearly ahead of GLM 5.3 Flash. Mistral Large 4 is tied with GLM 5.3 Flash and clearly behind Claude Sonnet 5.5. Claude Haiku 5.5 is also the judge, so it graded its own Tifinagh → English answers; it still scored lower on that task than every model except MiniMax M3.1 Flash. MiniMax M3.1 Flash is far behind every other model: it transliterates about half the words correctly but almost never knows what they mean. Inkling 2 Mini is last, 0.9 points behind MiniMax M3.1 Flash, just outside that margin: its answers are well formed, but it gets about 1 in 100 meanings right and transliterates fewer than half the words correctly.

## Scores by dialect and task

Tifinagh → English / English → Tifinagh / Tifinagh ↔ Latin, in %.

| Model | Standard Moroccan Amazigh | Tarifit | Kabyle |
| --- | ---: | ---: | ---: |
| Gemini 4 Argon (high) | 43.0 / 21.1 / 99.6 | 53.4 / 10.9 / 93.5 | 66.8 / 31.8 / 97.6 |
| Claude Opus 5.6 (high) | 36.3 / 15.8 / 99.6 | 55.8 / 11.6 / 93.1 | 66.0 / 33.9 / 97.6 |
| Claude Fable 5.2 (medium) | 37.9 / 16.4 / 99.5 | 45.8 / 11.3 / 93.4 | 64.5 / 28.9 / 97.4 |
| Claude Sonnet 5.6 (high) | 34.0 / 15.5 / 99.6 | 47.5 / 11.0 / 93.0 | 64.7 / 31.5 / 96.9 |
| GPT-6.2-Astra (high) | 33.1 / 14.2 / 99.6 | 46.0 / 10.3 / 94.9 | 64.9 / 33.1 / 97.6 |
| GPT-6.3-Astra (high) | 33.5 / 15.3 / 99.6 | 44.6 / 10.5 / 94.9 | 63.6 / 32.5 / 97.5 |
| GPT-6.2-Sol (high) | 29.8 / 11.7 / 99.6 | 43.0 / 9.1 / 93.5 | 63.0 / 30.5 / 97.2 |
| GPT-6.1-Sol (high) | 31.0 / 11.2 / 99.6 | 38.7 / 8.0 / 92.8 | 62.0 / 28.4 / 97.0 |
| GPT-6-Astra (low) | 29.0 / 11.7 / 99.0 | 37.8 / 9.0 / 93.0 | 62.1 / 26.7 / 97.1 |
| Claude Opus 5.5 (high) | 21.9 / 9.6 / 99.1 | 37.2 / 7.0 / 92.5 | 59.0 / 29.0 / 96.5 |
| GPT-6.1-Terra (high) | 20.0 / 6.2 / 97.2 | 27.6 / 3.8 / 90.6 | 52.2 / 15.7 / 95.8 |
| GPT-6-Luna (high) | 16.1 / 3.5 / 94.9 | 19.1 / 2.7 / 75.6 | 49.5 / 18.2 / 94.4 |
| DeepSeek v4.1 Flash (high) | 13.3 / 5.4 / 99.2 | 17.0 / 3.5 / 82.6 | 44.0 / 17.4 / 97.4 |
| Hy4 Flash (default) | 15.3 / 1.8 / 98.5 | 18.7 / 2.7 / 66.2 | 40.8 / 9.8 / 96.7 |
| Muse Ember 1.1 (high) | 12.5 / 4.3 / 94.6 | 15.2 / 1.4 / 72.6 | 39.9 / 10.3 / 95.9 |
| Kimi K3.1 Pro (high) | 10.3 / 4.1 / 99.4 | 14.8 / 2.3 / 79.5 | 36.6 / 14.6 / 97.0 |
| Claude Sonnet 5.5 (high) | 9.3 / 0.9 / 97.4 | 14.1 / 2.2 / 78.0 | 38.6 / 12.0 / 92.8 |
| GLM 5.3 Flash (high) | 9.3 / 2.6 / 90.7 | 12.0 / 1.9 / 60.6 | 35.2 / 10.9 / 90.5 |
| Mistral Large 4 (high) | 11.8 / 0.5 / 54.1 | 11.9 / 1.0 / 23.3 | 39.4 / 5.8 / 62.3 |
| Claude Haiku 5.5 (high) | 3.9 / 0.8 / 89.0 | 8.5 / 0.9 / 61.9 | 25.4 / 8.4 / 93.0 |
| MiniMax M3.1 Flash (high) | 1.6 / 0.2 / 71.0 | 2.6 / 0.1 / 41.7 | 3.2 / 0.9 / 56.9 |
| Inkling 2 Mini (high) | 0.8 / 0.1 / 63.0 | 0.7 / 0.1 / 19.1 | 1.7 / 0.1 / 47.2 |

## Runs

Each folder has `report.md` (score tables), `summary.json` (all scores and counts), `config.json` (settings) and `run.json` (versions, dataset checksums, sessions, tokens and cost).

- [`2026-10-21-opencode-go-gemini-4-argon-high`](2026-10-21-opencode-go-gemini-4-argon-high/): 219,473 input / 117,783 output tokens (1,707,659 reasoning); model cost $31.76 as reported by OpenCode, judge cost $0.18.
- [`2026-12-21-claude-code-claude-opus-5-6-high`](2026-12-21-claude-code-claude-opus-5-6-high/): 732,415 input / 474,043 output tokens (233,901 reasoning); model cost $11.81 as reported by Claude Code (API-equivalent, run on a subscription), judge cost $0.21.
- [`2026-12-21-claude-code-claude-sonnet-5-6-high`](2026-12-21-claude-code-claude-sonnet-5-6-high/): 800,269 input / 654,174 output tokens (398,708 reasoning); model cost $7.89 as reported by Claude Code (API-equivalent, run on a subscription), judge cost $0.20.
- [`2026-11-09-claude-code-claude-fable-5-2-medium`](2026-11-09-claude-code-claude-fable-5-2-medium/): 756,091 input / 298,123 output tokens (57,711 reasoning); model cost $8.04 as reported by Claude Code (API-equivalent, run on a subscription), judge cost $0.21.
- [`2026-11-17-opencode-gpt-6.2-astra-high`](2026-11-17-opencode-gpt-6.2-astra-high/): 207,857 input / 174,381 output tokens (362,816 reasoning); model cost $23.53 as reported by OpenCode (OpenAI API), judge cost $0.21.
- [`2026-12-11-opencode-gpt-6.3-astra-high`](2026-12-11-opencode-gpt-6.3-astra-high/): 206,323 input / 158,381 output tokens (390,186 reasoning); model cost $23.98 as reported by OpenCode (OpenAI API), judge cost $0.20.
- [`2026-11-17-opencode-gpt-6.2-sol-high`](2026-11-17-opencode-gpt-6.2-sol-high/): 206,323 input / 177,414 output tokens (523,172 reasoning); model cost $7.52 as reported by OpenCode (OpenAI API), judge cost $0.20.
- [`2026-10-20-codex-gpt-6.1-sol-high`](2026-10-20-codex-gpt-6.1-sol-high/): 1,074,029 input / 478,011 output tokens (320,688 reasoning); model cost not reported, judge cost $0.19.
- [`2026-10-20-codex-gpt-6-astra-low`](2026-10-20-codex-gpt-6-astra-low/): 1,042,163 input / 163,647 output tokens (7,775 reasoning); model cost not reported, judge cost $0.19.
- [`2026-10-20-claude-code-claude-opus-5-5-high`](2026-10-20-claude-code-claude-opus-5-5-high/): 735,978 input / 728,783 output tokens (494,495 reasoning); model cost $17.01 as reported by Claude Code (API-equivalent, run on a subscription), judge cost $0.18.
- [`2026-10-28-codex-gpt-6.1-terra-high`](2026-10-28-codex-gpt-6.1-terra-high/): 1,055,611 input / 162,059 output tokens (6,923 reasoning); model cost not reported, judge cost $0.18.
- [`2026-10-19-codex-gpt-6-luna-high`](2026-10-19-codex-gpt-6-luna-high/): 1,003,026 input / 282,988 output tokens (126,226 reasoning); model cost not reported, judge cost $0.20.
- [`2026-10-20-opencode-go-deepseek-v4.1-flash-high`](2026-10-20-opencode-go-deepseek-v4.1-flash-high/): 212,104 input / 164,952 output tokens (2,826,343 reasoning); model cost $1.83, judge cost $0.22.
- [`2026-10-20-opencode-go-glm-5.3-flash-high`](2026-10-20-opencode-go-glm-5.3-flash-high/): 212,948 input / 226,739 output tokens (1,213,801 reasoning); model cost $0.75, judge cost $0.23.
- [`2026-11-16-openrouter-hy4-flash-default`](2026-11-16-openrouter-hy4-flash-default/): 215,067 input / 167,389 output tokens (3,632,383 reasoning); model cost $0.54 (OpenRouter, through OpenCode), judge cost $0.22.
- [`2026-12-15-openrouter-muse-ember-1.1-free-high`](2026-12-15-openrouter-muse-ember-1.1-free-high/): 183,455 input / 136,311 output tokens (817,318 reasoning); model cost $0 (free OpenRouter endpoint, through OpenCode), judge cost $0.21.
- [`2026-10-31-opencode-kimi-k3.1-pro-high`](2026-10-31-opencode-kimi-k3.1-pro-high/): 230,337 input / 165,589 output tokens (934,303 reasoning); model cost $11.43 as reported by OpenCode, judge cost $0.20.
- [`2026-10-20-claude-code-claude-sonnet-5-5-high`](2026-10-20-claude-code-claude-sonnet-5-5-high/): 736,459 input / 477,488 output tokens (238,873 reasoning); model cost $5.98 as reported by Claude Code (API-equivalent, run on a subscription), judge cost $0.22.
- [`2026-11-01-openrouter-mistral-large-4-0-high`](2026-11-01-openrouter-mistral-large-4-0-high/): 801,416 input / 179,109 output tokens (3,721,712 reasoning); model cost $8.57 (OpenRouter, through OpenCode, including retries), judge cost $0.21.
- [`2026-10-20-claude-code-claude-haiku-5-5-high`](2026-10-20-claude-code-claude-haiku-5-5-high/): 784,886 input / 1,170,057 output tokens (923,891 reasoning); model cost $0.69, judge cost $0.22.
- [`2026-10-24-openrouter-minimax-m3.1-flash-high`](2026-10-24-openrouter-minimax-m3.1-flash-high/): 223,193 input / 144,977 output tokens (2,268,884 reasoning); model cost $1.48 (OpenRouter, through OpenCode), judge cost $0.20.
- [`2026-12-16-openrouter-inkling-2-mini-high`](2026-12-16-openrouter-inkling-2-mini-high/): 2,008,142 input / 232,884 output tokens (2,697,170 reasoning); model cost $1.01 (OpenRouter via DeepInfra, through OpenCode, including retries), judge cost $0.20.

GPT-6.2-Sol, GPT-6.2-Astra and GPT-6.3-Astra ran through OpenCode on the OpenAI API rather than Codex. One GPT-6.2-Astra batch lost its connection to OpenAI and was answered on retry, so no question counts as unanswered. For GPT-6.2-Sol, partway through, the judge's Claude Code login expired, so 2,518 saved answers waited for the judge; they were judged in a second invocation with the same settings on a second Claude account, without asking the model again. Inkling 2 Mini ran on OpenRouter through DeepInfra. Two of its batches (200 questions) failed twice in the first invocation and were answered in a second invocation with the same settings, so no question counts as unanswered. Muse Ember 1.1 ran on its free OpenRouter endpoint (`meta/muse-ember-1.1:free`), which was heavily rate-limited upstream. The run stopped at the rate limit many times and was resumed with the same settings each time; batches refused by the rate limit were retried, so no question counts as unanswered. Hy4 Flash has no reasoning levels on OpenRouter, only reasoning on or off, so it ran at the default, with reasoning on. It was paused once and resumed with the same settings. Three of its batches came back empty on the first try, probably reasoning that ran into the 65,536-token reply limit, and were answered on retry, so no question counts as unanswered. GPT-6-Astra and Claude Sonnet 5.5 stopped at a usage limit (Codex and Claude Code respectively) and were resumed with the same settings; token totals cover both invocations. Claude Fable 5.2 stopped at the Claude Code usage limit once, at 8,180 of 8,980 questions, and was finished on a second Claude account with the same settings; token totals cover both invocations. Claude Opus 5.5 stopped at the Claude Code usage limit twice and was finished on a second Claude account, with the same settings throughout; token totals cover all three invocations. Gemini 4 Argon stopped at OpenCode Go usage limits (5-hour and weekly) several times and was resumed with the same settings. Its Tarifit batches took longer than the default 600 s session timeout, so the last part ran with a 1,800 s timeout; the timeout has no effect on scoring. Kimi K3.1 Pro stopped at OpenCode Go usage limits (5-hour and weekly) at 6,394 of 8,980 questions and was finished on OpenRouter, with the same model and settings; `config.json` shows the OpenRouter ID, and token totals cover every invocation. Batches that timed out or were interrupted were retried, so no question counts as unanswered. Mistral Large 4 often returned malformed replies or hit provider errors, so 585 questions were still unanswered after the first run. It was resumed several times with the same settings until every question was answered, so no question counts as unanswered. Token totals and cost cover every retry kept in the run. A discarded retry of the last 88 questions in smaller batches cost another $0.60; those questions were then rerun at the standard batch size of 100. GLM 5.3 Flash timed out or broke off in 9 of its 102 answer batches; every affected question was answered on retry, so no question counts as unanswered.
