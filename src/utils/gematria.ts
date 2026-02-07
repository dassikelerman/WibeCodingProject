const ones = ['', 'א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ז', 'ח', 'ט']
const tens = ['', 'י', 'כ', 'ל', 'מ', 'נ', 'ס', 'ע', 'פ', 'צ']
const hundreds = ['', 'ק', 'ר', 'ש']

export function numberToHebrew(num: number): string {
  if (num <= 0) return ''
  let n = num
  let parts: string[] = []
  if (n >= 100) {
    const h = Math.floor(n / 100)
    if (h > 0) parts.push(hundreds[h] ?? '')
    n = n % 100
  }
  if (n >= 10) {
    const t = Math.floor(n / 10)
    const o = n % 10
    // special cases 15 and 16
    if (t === 1 && o === 5) return (parts.join('') || '') + 'טו'
    if (t === 1 && o === 6) return (parts.join('') || '') + 'טז'
    if (t > 0) parts.push(tens[t])
    if (o > 0) parts.push(ones[o])
  } else {
    if (n > 0) parts.push(ones[n])
  }
  return parts.join('')
}

export function numberToHebrewWithGeresh(num: number): string {
  const base = numberToHebrew(num)
  if (base.length === 0) return ''
  if (base.length === 1) return base + '׳'
  if (base.length === 2) return base.charAt(0) + '״' + base.charAt(1)
  if (base.length >= 3) return base.slice(0, -1) + '״' + base.charAt(base.length - 1)
  return base
}
