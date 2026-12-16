# openrouter/thinkingmachines/inkling-2-mini on opencode (reasoning: high)

Status: completed

1000 words per dialect · batch size 100 · seed 1 · 352.2 s

Model cost: $1.0117 · Judge cost: $0.2018. Reported costs are sums of known costs; unreported calls are not estimated.

Tifinagh → English judged by claude-haiku-5-5 on claude-code.

**TifinaghBench: 0.6** · Script score: 43.1

With the dictionaries' own spelling conventions required: TifinaghBench 0.6 · Script score 39.2

TifinaghBench is the equal-weight mean of the 3 dialects × 2 meaning tasks, with unanswered questions counted as 0; the script score is the same for transliteration. Both need all three dialects.

Pooled accuracy: 14.8% (1309 correct, 36 partial, 7635 wrong, 0 errors; 0 pending, 20 skipped)

140 sessions (110 answer, 30 judge); 4 judge calls skipped by exact sense. Item latency is answer-batch latency. Compare scores only at the same batch size.

| Dialect | Tifinagh → English | English → Tifinagh | Tifinagh ↔ Latin | All tasks |
| --- | ---: | ---: | ---: | ---: |
| Standard Moroccan Amazigh | 0.8% | 0.1% | 63.0% | 21.3% |
| Tarifit (Riffian) | 0.7% | 0.1% | 19.1% | 6.6% |
| Kabyle | 1.7% | 0.1% | 47.2% | 16.4% |
| All dialects | 1.0% | 0.1% | 43.1% | 14.8% |

## Character error rate

| Task | Mean CER |
| --- | ---: |
| en-to-tif | 1.0702 |
| transliterate | 0.2248 |

## Errors

0 errors. Questions that failed after all retries count as 0 in TifinaghBench and the script score, and are left out of pooled accuracy and CER.

Per-question results and transcripts are withheld until the datasets are released.
