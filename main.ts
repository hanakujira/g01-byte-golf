// G01 Byte Golf - stable, numeric-aware sort of TSV rows by their second field.
// Node 22 runs this TypeScript file directly. The grader names one case file in
// the input directory; we write the answer under the same case id in the output
// directory. MAKEFUN_*_DIR is set by grade-local's process driver; the grader's
// container leaves them unset and mounts /input and /output.
const fs = require('node:fs')

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input'
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output'
const fileName = fs.readdirSync(inputDir)[0]
const input = fs.readFileSync(inputDir + '/' + fileName, 'utf8')

// Every row, including the last, ends in LF, and no row is empty.
const rows: string[] = input.split('\n')
rows.pop()

function key(row: string): string {
  const first = row.indexOf('\t')
  const second = row.indexOf('\t', first + 1)
  return row.slice(first + 1, second < 0 ? undefined : second)
}

function isDigit(c: number): boolean {
  return c >= 48 && c <= 57
}

// Compare keys as alternating digit runs and single other characters.
function compare(a: string, b: string): number {
  let i = 0
  let j = 0
  while (i < a.length && j < b.length) {
    const x = a.charCodeAt(i)
    const y = b.charCodeAt(j)
    if (isDigit(x) && isDigit(y)) {
      // Digit runs compare by numeric value, ignoring leading zeros.
      const p = i
      const q = j
      while (i < a.length && isDigit(a.charCodeAt(i))) i++
      while (j < b.length && isDigit(b.charCodeAt(j))) j++
      const u = a.slice(p, i).replace(/^0+/, '')
      const v = b.slice(q, j).replace(/^0+/, '')
      if (u.length !== v.length) return u.length - v.length
      if (u !== v) return u < v ? -1 : 1
    } else {
      // Every other part compares by ASCII code.
      if (x !== y) return x - y
      i++
      j++
    }
  }
  // The key that runs out first comes first.
  return (a.length - i) - (b.length - j)
}

// Array.prototype.sort is stable in Node 22, so equal keys keep input order.
rows.sort((a, b) => compare(key(a), key(b)))
fs.writeFileSync(outputDir + '/' + fileName.replace(/\.in$/, '.out'), rows.join('\n') + '\n')
