const fs = require('fs')
const env = process.env
const inputDir = env.MAKEFUN_INPUT_DIR || '/input'
const outputDir = env.MAKEFUN_OUTPUT_DIR || '/output'
const name = fs.readdirSync(inputDir)[0]
const rows: string[] = fs.readFileSync(inputDir + '/' + name, 'utf8').split('\n')
rows.pop()

// Canonical key: each digit run becomes its numeric value padded to 100 digits.
// Comparing these strings with JavaScript < is then exactly the required order.
const canon = (s: string) => s.replace(/\d+/g, (d) => d.replace(/^0+/, '').padStart(100, '0'))

const keyed = rows.map((row) => [canon(row.split('\t')[1]), row] as const)
keyed.sort((a, b) => (a[0] > b[0] ? 1 : a[0] < b[0] ? -1 : 0))
fs.writeFileSync(outputDir + '/' + name.replace(/\.in$/, '.out'), keyed.map((x) => x[1]).join('\n') + '\n')
