# claude-opus-5-6 on claude-code (reasoning: high)

Status: completed

1000 words per dialect · batch size 100 · seed 1 · 1254.7 s

Model cost: $11.8078 · Judge cost: $0.2083. Reported costs are sums of known costs; unreported calls are not estimated.

Tifinagh → English judged by claude-haiku-5-5 on claude-code.

**TifinaghBench: 36.6** · Script score: 96.8

With the dictionaries' own spelling conventions required: TifinaghBench 35.7 · Script score 78.0

TifinaghBench is the equal-weight mean of the 3 dialects × 2 meaning tasks, with unanswered questions counted as 0; the script score is the same for transliteration. Both need all three dialects.

Pooled accuracy: 56.7% (4943 correct, 292 partial, 3745 wrong, 0 errors; 0 pending, 20 skipped)

123 sessions (93 answer, 30 judge); 453 judge calls skipped by exact sense. Item latency is answer-batch latency. Compare scores only at the same batch size.

| Dialect | Tifinagh → English | English → Tifinagh | Tifinagh ↔ Latin | All tasks |
| --- | ---: | ---: | ---: | ---: |
| Standard Moroccan Amazigh | 36.3% | 15.8% | 99.6% | 50.5% |
| Tarifit (Riffian) | 55.8% | 11.6% | 93.1% | 53.6% |
| Kabyle | 66.0% | 33.9% | 97.6% | 65.9% |
| All dialects | 52.7% | 20.4% | 96.8% | 56.7% |

## Character error rate

| Task | Mean CER |
| --- | ---: |
| en-to-tif | 0.5930 |
| transliterate | 0.0579 |

## Errors

0 errors. Questions that failed after all retries count as 0 in TifinaghBench and the script score, and are left out of pooled accuracy and CER.

Per-question results and transcripts are withheld until the datasets are released.
