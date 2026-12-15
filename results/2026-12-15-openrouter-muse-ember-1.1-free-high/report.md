# openrouter/meta/muse-ember-1.1:free on opencode (reasoning: high)

Status: completed

1000 words per dialect · batch size 100 · seed 1 · 168.8 s

Model cost: $0.0000 · Judge cost: $0.2118. Reported costs are sums of known costs; unreported calls are not estimated.

Tifinagh → English judged by claude-haiku-5-5 on claude-code.

**TifinaghBench: 13.9** · Script score: 87.7

With the dictionaries' own spelling conventions required: TifinaghBench 13.4 · Script score 74.7

TifinaghBench is the equal-weight mean of the 3 dialects × 2 meaning tasks, with unanswered questions counted as 0; the script score is the same for transliteration. Both need all three dialects.

Pooled accuracy: 38.6% (3330 correct, 270 partial, 5380 wrong, 0 errors; 0 pending, 20 skipped)

348 sessions (298 answer, 50 judge); 163 judge calls skipped by exact sense. Item latency is answer-batch latency. Compare scores only at the same batch size.

| Dialect | Tifinagh → English | English → Tifinagh | Tifinagh ↔ Latin | All tasks |
| --- | ---: | ---: | ---: | ---: |
| Standard Moroccan Amazigh | 12.5% | 4.3% | 94.6% | 37.1% |
| Tarifit (Riffian) | 15.2% | 1.4% | 72.6% | 29.8% |
| Kabyle | 39.9% | 10.3% | 95.9% | 48.8% |
| All dialects | 22.5% | 5.4% | 87.7% | 38.6% |

## Character error rate

| Task | Mean CER |
| --- | ---: |
| en-to-tif | 0.8107 |
| transliterate | 0.0750 |

## Errors

0 errors. Questions that failed after all retries count as 0 in TifinaghBench and the script score, and are left out of pooled accuracy and CER.

Per-question results and transcripts are withheld until the datasets are released.
