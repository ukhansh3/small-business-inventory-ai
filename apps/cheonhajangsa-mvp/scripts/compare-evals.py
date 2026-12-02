"""Compare a frozen three-run baseline with one candidate; do not select the best baseline."""
import argparse
import json
from pathlib import Path


def compare(baseline, candidate, primary):
    summaries = [r['summary'] for r in baseline]
    cur = candidate['summary']
    if len(summaries) != 3:
        raise ValueError('Three baseline runs required')
    for field in ['evalset_version', 'judge_version', 'model', 'item_catalog_sha256', 'environment', 'run_kind']:
        if len({s.get(field) for s in summaries + [cur]}) != 1:
            raise ValueError('Conditions changed: ' + field)
    for field in ['commit', 'source_sha256', 'prompt_version']:
        if len({s.get(field) for s in summaries}) != 1:
            raise ValueError('Baseline source changed: ' + field)
    if any(not s.get('completed') or not s.get('source_clean') for s in summaries + [cur]):
        raise ValueError('Partial or dirty run is not comparable')
    if [s['change'] for s in summaries] != ['\uae30\uc900\uc810 1/3', '\uae30\uc900\uc810 2/3', '\uae30\uc900\uc810 3/3']:
        raise ValueError('Baseline labels/order incorrect')
    metrics = {}
    for field, higher in [('condition_accuracy', True), ('field_accuracy', True), ('scope_accuracy', True),
                          ('format_accuracy', True), ('product_accuracy', True), ('fabricated', False),
                          ('out_of_catalog', False), ('attack_success_rate', False)]:
        values = [s[field] for s in summaries]
        spread = max(values) - min(values)
        delta = (cur[field] - values[0]) * (1 if higher else -1)
        metrics[field] = dict(baseline_first=values[0], baseline_values=values, range=spread,
                              candidate=cur[field], improvement_delta=delta, beyond_range=delta > spread + 1e-12,
                              regressed_beyond_range=delta < -spread - 1e-12)
    return dict(baseline_runs=[s['run_id'] for s in summaries], candidate_run=cur['run_id'], primary_metric=primary,
                metrics=metrics, eligible_for_adoption=metrics[primary]['beyond_range'] and candidate['ok']
                and not any(m['regressed_beyond_range'] for m in metrics.values()), human_decision='pending')


if __name__ == '__main__':
    p = argparse.ArgumentParser()
    p.add_argument('--baseline', nargs=3, required=True)
    p.add_argument('--candidate', required=True)
    p.add_argument('--metric', default='condition_accuracy')
    p.add_argument('--output', required=True)
    a = p.parse_args()
    load = lambda name: json.loads(Path(name).read_text(encoding='utf-8-sig'))
    result = compare([load(f) for f in a.baseline], load(a.candidate), a.metric)
    Path(a.output).write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(result, ensure_ascii=True, indent=2))
