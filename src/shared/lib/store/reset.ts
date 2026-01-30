type ResetFn = () => void

const resetters = new Set<ResetFn>()

export function registerReset(fn: ResetFn) {
  resetters.add(fn)
}

export function resetAllStores() {
  resetters.forEach((reset) => reset())
}
