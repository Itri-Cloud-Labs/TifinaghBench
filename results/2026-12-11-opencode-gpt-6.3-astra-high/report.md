# openai/gpt-6.3-astra on opencode (reasoning: high)

Status: completed

1000 words per dialect · batch size 100 · seed 1 · 3344.5 s

Model cost: $23.9802 · Judge cost: $0.1998. Reported costs are sums of known costs; unreported calls are not estimated.

Tifinagh → English judged by claude-haiku-5-5 on claude-code.

**TifinaghBench: 33.3** · Script score: 97.3

With the dictionaries' own spelling conventions required: TifinaghBench 32.3 · Script score 82.0

TifinaghBench is the equal-weight mean of the 3 dialects × 2 meaning tasks, with unanswered questions counted as 0; the script score is the same for transliteration. Both need all three dialects.

Pooled accuracy: 54.7% (4750 correct, 326 partial, 3904 wrong, 0 errors; 0 pending, 20 skipped)

123 sessions (93 answer, 30 judge); 474 judge calls skipped by exact sense. Item latency is answer-batch latency. Compare scores only at the same batch size.

| Dialect | Tifinagh → English | English → Tifinagh | Tifinagh ↔ Latin | All tasks |
| --- | ---: | ---: | ---: | ---: |
| Standard Moroccan Amazigh | 33.5% | 15.3% | 99.6% | 49.5% |
| Tarifit (Riffian) | 44.6% | 10.5% | 94.9% | 50.1% |
| Kabyle | 63.6% | 32.5% | 97.5% | 64.6% |
| All dialects | 47.2% | 19.4% | 97.3% | 54.7% |

## Character error rate

| Task | Mean CER |
| --- | ---: |
| en-to-tif | 0.6240 |
| transliterate | 0.0430 |

## Errors

0 errors. Questions that failed after all retries count as 0 in TifinaghBench and the script score, and are left out of pooled accuracy and CER.

Per-question results and transcripts are withheld until the datasets are released.
