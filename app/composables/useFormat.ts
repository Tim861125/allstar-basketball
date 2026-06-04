const WEEKDAYS = ['日', '一', '二', '三', '四', '五', '六']

/** '2026-06-06' -> '6 月 6 日（六）' */
export function formatDate(date: string) {
  const d = new Date(`${date}T00:00:00`)
  return `${d.getMonth() + 1} 月 ${d.getDate()} 日（${WEEKDAYS[d.getDay()]}）`
}

/** '2026-06' -> '6 月' */
export function formatMonth(month: string) {
  return `${Number(month.split('-')[1])} 月`
}

/** 依程度回傳 badge 樣式 */
export function levelBadgeClass(level: string) {
  switch (level) {
    case '新手友善':
      return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
    case '進階':
      return 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
    default:
      return 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
  }
}
