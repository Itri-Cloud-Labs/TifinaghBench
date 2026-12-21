# claude-sonnet-5-6 on claude-code (reasoning: high)

Status: completed

1000 words per dialect · batch size 100 · seed 1 · 1302.2 s

Model cost: $7.8866 · Judge cost: $0.1976. Reported costs are sums of known costs; unreported calls are not estimated.

Tifinagh → English judged by claude-haiku-5-5 on claude-code.

**TifinaghBench: 34.0** · Script score: 96.5

With the dictionaries' own spelling conventions required: TifinaghBench 32.8 · Script score 77.6

TifinaghBench is the equal-weight mean of the 3 dialects × 2 meaning tasks, with unanswered questions counted as 0; the script score is the same for transliteration. Both need all three dialects.

Pooled accuracy: 54.9% (4761 correct, 337 partial, 3882 wrong, 0 errors; 0 pending, 20 skipped)

123 sessions (93 answer, 30 judge); 467 judge calls skipped by exact sense. Item latency is answer-batch latency. Compare scores only at the same batch size.

| Dialect | Tifinagh → English | English → Tifinagh | Tifinagh ↔ Latin | All tasks |
| --- | ---: | ---: | ---: | ---: |
| Standard Moroccan Amazigh | 34.0% | 15.5% | 99.6% | 49.7% |
| Tarifit (Riffian) | 47.5% | 11.0% | 93.0% | 50.6% |
| Kabyle | 64.7% | 31.5% | 96.9% | 64.4% |
| All dialects | 48.7% | 19.3% | 96.5% | 54.9% |

## Character error rate

| Task | Mean CER |
| --- | ---: |
| en-to-tif | 0.6246 |
| transliterate | 0.0604 |

## Errors

0 errors. Questions that failed after all retries count as 0 in TifinaghBench and the script score, and are left out of pooled accuracy and CER.

Per-question results and transcripts are withheld until the datasets are released.
