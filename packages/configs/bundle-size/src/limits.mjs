const STEP = 500

const limitFor = (size, headroomPercent) =>
  (Math.ceil((size * (1 + headroomPercent / 100)) / STEP) * STEP) / 1000

export const updateLimits = ({ sizes, limits, names, headroomPercent }) => {
  const updated = {}
  for (const { group, name, size } of sizes) {
    const current = limits[group]?.[name]
    const isKept = current !== undefined && !names.includes(name)
    updated[group] ??= {}
    updated[group][name] = isKept ? current : limitFor(size, headroomPercent)
  }
  return updated
}
