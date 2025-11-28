import fs from 'fs/promises'
import path from 'path'

const repoRoot = process.cwd()

const INCLUDE_DIRS = [
  'src',
  'public',
  'supabase',
]

const INCLUDE_FILES_ROOT = [
  'index.html',
  'package.json',
  'vite.config.ts',
  'tailwind.config.ts',
  'postcss.config.js',
  'eslint.config.js',
  'tsconfig.json',
  'tsconfig.app.json',
  'tsconfig.node.json',
  // Database SQL helpers in root
  'add_discount_rates.sql',
  'add_metal_rates.sql',
  'check_current_rates.sql',
  'fix_old_product_rates_now.sql',
  'MANUAL_AUTH_FIX.sql',
  'update_existing_products_rates.sql',
  'supabase_cart_setup.sql',
  'supabase_simple_cart_setup.sql',
]

const EXCLUDE_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  '.vscode',
  '.idea',
])

const TEXT_EXTS = new Set([
  '.ts', '.tsx', '.js', '.jsx', '.json', '.css', '.scss', '.md', '.html', '.sql', '.toml'
])

function inferLang(ext) {
  switch (ext) {
    case '.ts':
    case '.tsx':
      return 'ts'
    case '.js':
    case '.jsx':
      return 'javascript'
    case '.json':
      return 'json'
    case '.css':
    case '.scss':
      return 'css'
    case '.md':
      return ''
    case '.html':
      return 'html'
    case '.sql':
      return 'sql'
    case '.toml':
      return 'toml'
    default:
      return ''
  }
}

async function* walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (EXCLUDE_DIRS.has(entry.name)) continue
      yield* walk(full)
    } else {
      yield full
    }
  }
}

function toPosix(p) {
  return p.split(path.sep).join('/')
}

function sectionFor(filePath) {
  const p = toPosix(path.relative(repoRoot, filePath))
  if (p.startsWith('src/') || p.startsWith('public/') || p === 'index.html' || p.endsWith('.config.js') || p.endsWith('.config.ts') || p.endsWith('.json') || p.endsWith('.ts')) {
    return 'Frontend'
  }
  if (p.startsWith('supabase/') || p.endsWith('.sql')) {
    return 'Backend / Database'
  }
  return 'Other'
}

async function main() {
  const outDir = path.join(repoRoot, 'docs')
  const outFile = path.join(outDir, 'Full_Code_Report.md')
  await fs.mkdir(outDir, { recursive: true })

  const collected = []

  // Include explicit root files first (if they exist)
  for (const fname of INCLUDE_FILES_ROOT) {
    const full = path.join(repoRoot, fname)
    try {
      const stat = await fs.stat(full)
      if (stat.isFile()) collected.push(full)
    } catch {}
  }

  // Include all files under target directories
  for (const d of INCLUDE_DIRS) {
    const fullDir = path.join(repoRoot, d)
    try {
      const stat = await fs.stat(fullDir)
      if (!stat.isDirectory()) continue
    } catch { continue }
    for await (const f of walk(fullDir)) {
      collected.push(f)
    }
  }

  // Filter to text files we can render
  const textFiles = collected
    .filter((p) => TEXT_EXTS.has(path.extname(p)) || INCLUDE_FILES_ROOT.includes(path.relative(repoRoot, p)))
    .sort((a, b) => toPosix(path.relative(repoRoot, a)).localeCompare(toPosix(path.relative(repoRoot, b))))

  let md = ''
  md += '# Gleam-Heaven Full Code Report\n\n'
  md += `Generated on: ${new Date().toISOString()}\\n\\n`
  md += 'This report includes the complete frontend code and backend/database artifacts present in the repository.\n\n'

  const sections = new Map([
    ['Frontend', []],
    ['Backend / Database', []],
    ['Other', []],
  ])

  for (const file of textFiles) {
    const section = sectionFor(file)
    const arr = sections.get(section)
    arr.push(file)
  }

  for (const [section, files] of sections) {
    if (files.length === 0) continue
    md += `## ${section}\n\n`
    for (const file of files) {
      const rel = toPosix(path.relative(repoRoot, file))
      const ext = path.extname(file)
      const lang = inferLang(ext)
      let content = ''
      try {
        content = await fs.readFile(file, 'utf8')
      } catch (e) {
        content = `/* Failed to read file: ${e?.message || e} */`
      }
      md += `### ${rel}\n\n`
      md += '```' + lang + '\n'
      md += content.replaceAll('```', '\u0060\u0060\u0060')
      md += '\n```\n\n'
    }
  }

  await fs.writeFile(outFile, md, 'utf8')
  console.log(`Report written to: ${toPosix(path.relative(repoRoot, outFile))}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
