# Benchmarking Grok Build's Models (Challenge 2)

## Prompt used (identical for all three models)

> "Write a Python bubble sort algorithm and explain how it works"

## Honesty note — read this first

I do **not** have access to the Grok Build desktop app on this VM, so I did **not** run this prompt in Grok Build and I did **not** measure real run times. The table below is prepared from the prompt specification: the bubble-sort code and explanation in `bubble_sort.py` are the reference answer, and the model comparison is a structured expectation based on what each model tier is designed for (Auto = router picks a model, Fast Reasoning = speed-first, Thinking = deeper reasoning) — not measured timings. Any "speed" rating below is a qualitative expectation, not a stopwatch result. Do not present it as measured data.

## Comparison table

| Criterion | Auto | Grok 4.1 Fast Reasoning | Grok 4.1 Thinking |
|---|---|---|---|
| Accuracy (correct bubble sort) | Expected correct for this standard algorithm | Expected correct | Expected correct |
| Completeness (code + explanation + complexity) | Varies by routed model; usually code + short explanation | Code + concise explanation; may skip edge cases | Most complete: code + step-by-step explanation + complexity + edge cases |
| Speed | Fastest in expectation (router favours a quick model) | Fast by design; short reasoning chain | Slowest in expectation (longer reasoning before answering) |
| Code quality | Good, standard implementation | Good, clean and compact | Best in expectation: early-exit optimisation (`swapped` flag), tests, docstring |
| Best for | Quick, routine answers | Quick answers where reasoning depth matters a little | Learning / tricky problems where the explanation matters as much as the code |

## Reference answer

See `bubble_sort.py`: an in-place bubble sort with an early-exit `swapped` flag, a plain-English explanation of the pass-and-swap idea, O(n²) worst/average and O(n) best-case time, O(1) extra space, and example runs including an empty list and an already-sorted list.
