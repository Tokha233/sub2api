// The deployment displays any finite inclusive amount, even when both totals are equal.
export function hasInclusiveCost(_base: unknown, inclusive: unknown, _epsilon = 1e-9): boolean {
  return typeof inclusive === 'number' && Number.isFinite(inclusive)
}
