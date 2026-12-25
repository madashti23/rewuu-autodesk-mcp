#!/usr/bin/env node
// Checks the public wording and listing structure of the Rewuu Autodesk package.
//
// Allowed public strings: Company "Rewuu", Product "Rewuu Feedback Forms",
// Category "AI customer feedback software".
//
// Banned: interview, AI survey generator, CSAT, NPS, ratings, feedback
// analytics, competitor names, internal model/architecture details, and any
// talk of backlinks, dofollow/nofollow, SEO, link building, rankings or
// traffic. Run before anything is published (GitHub repo, README, listing).
import { readFile, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const banned = [
  ['interview', /\binterview(?:s|ed|ing)?\b/i],
  ['AI survey generator', /\bAI survey generator\b/i],
  ['CSAT', /\bCSAT\b/i],
  ['NPS', /\bNPS\b/i],
  ['ratings', /\bratings?\b/i],
  ['feedback analytics', /\bfeedback analytics?\b/i],
  ['survey wording', /\bsurvey (?:tool|platform|software|maker|builder)\b/i],
  [
    'competitor name',
    /\b(?:Typeform|SurveyMonkey|Qualtrics|Google Forms|Jotform|Hotjar|Medallia|Delighted|AskNicely|Survicate|Formbricks|Fillout|Nicereply|Zonka|GetFeedback|Alchemer|SoGoSurvey|LimeSurvey|RapidAPI)\b/i,
  ],
  [
    'model or provider name',
    /\b(?:GPT(?:-[0-9A-Za-z.]+)?|ChatGPT|OpenAI|Anthropic|Claude|Gemini|Llama|Mistral|DeepSeek|LLM|prompt(?:s|ing)?|embedding(?:s)?|transformer|fine-tun(?:e|ed|ing)|vector (?:store|database)|inference)\b/i,
  ],
  ['backlink talk', /\b(?:backlinks?|dofollow|nofollow|do-follow|no-follow|link building|link-building|off-page)\b/i],
  ['SEO', /\bSEO\b/i],
  ['rankings', /\brank(?:ing|ings)\b/i],
  ['traffic', /\btraffic\b/i],
  ['domain authority', /\b(?:domain authority|page ?rank|DR|DA)\b/],
  ['hardcoded API key', /\brwu_[A-Za-z0-9]{20,}\b/],
];

const targets = [
  'README.md',
  'LISTING_FIELDS.md',
  'LICENSE',
  'mcp-config.json',
  'mcp-tool-manifest.json',
];

const failures = [];
const scanned = [];

// The Autodesk MCP Tool Manifest schema requires the keys `prompts` and
// `ai_llm_providers`. Only those exact JSON key lines are exempt.
const schemaKeyAllow = /^\s*"(?:prompts|ai_llm_providers)":\s*\[\],?\s*$/;

for (const target of targets) {
  let text;
  try {
    text = await readFile(join(root, target), 'utf8');
  } catch {
    failures.push(`missing public-copy file: ${target}`);
    continue;
  }
  scanned.push(target);

  const lines = text.split('\n');
  lines.forEach((line, index) => {
    if (schemaKeyAllow.test(line)) return;
    for (const [label, pattern] of banned) {
      const match = line.match(pattern);
      if (match) failures.push(`${target}:${index + 1}: ${label} — "${match[0]}"`);
    }
  });
}

const readme = scanned.includes('README.md') ? await readFile(join(root, 'README.md'), 'utf8') : '';
for (const phrase of [
  'Rewuu',
  'Rewuu Feedback Forms',
  'AI customer feedback software',
  'https://rewuu.com',
  'https://rewuu.com/mcp',
  'https://rewuu.com/privacy',
  'https://rewuu.com/terms',
  'https://github.com/madashti23/rewuu-autodesk-mcp',
]) {
  if (!readme.includes(phrase)) failures.push(`README.md must contain "${phrase}"`);
}

const listing = scanned.includes('LISTING_FIELDS.md')
  ? await readFile(join(root, 'LISTING_FIELDS.md'), 'utf8')
  : '';
for (const phrase of [
  'Rewuu Feedback Forms',
  'AI customer feedback software',
  'https://rewuu.com/mcp',
  'https://rewuu.com/privacy',
  'https://rewuu.com/integrations/mcp',
  '120 x 120',
  '2000 x 2000',
  'mcp-tool-manifest.json',
  'Publisher Declaration Form',
  'https://apps.autodesk.com/en/MyUploads',
  '24 hours',
]) {
  if (!listing.includes(phrase)) failures.push(`LISTING_FIELDS.md must contain "${phrase}"`);
}

const config = scanned.includes('mcp-config.json')
  ? await readFile(join(root, 'mcp-config.json'), 'utf8')
  : '';
try {
  const parsed = JSON.parse(config);
  if (parsed?.mcpServers?.rewuu?.url !== 'https://rewuu.com/mcp') {
    failures.push('mcp-config.json must point rewuu at https://rewuu.com/mcp');
  }
} catch {
  failures.push('mcp-config.json is not valid JSON');
}

const manifest = scanned.includes('mcp-tool-manifest.json')
  ? await readFile(join(root, 'mcp-tool-manifest.json'), 'utf8')
  : '';
try {
  const parsed = JSON.parse(manifest);
  if (parsed.mcp_manifest_version !== '1.0') failures.push('manifest mcp_manifest_version must be 1.0');
  if (parsed.app_model !== 'C') failures.push('manifest app_model must be C (remote hosted server)');
  if (parsed.server?.transport !== 'streamable-http') failures.push('manifest server.transport must be streamable-http');
  if (!Array.isArray(parsed.tools) || parsed.tools.length !== 9) failures.push('manifest must list all 9 tools');
  if (!parsed.external_endpoints?.includes('https://rewuu.com')) failures.push('manifest must declare https://rewuu.com');
} catch {
  failures.push('mcp-tool-manifest.json is not valid JSON');
}

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  if (/\.(md|json|yaml|yml)$/i.test(entry.name) && !targets.includes(entry.name)) {
    failures.push(`${entry.name}: public-copy file not covered by the wording scan — add it to scripts/wording-scan.mjs`);
  }
}

if (failures.length > 0) {
  console.error(`wording-scan: ${failures.length} problem(s)`);
  for (const message of failures) console.error(`  ✗ ${message}`);
  process.exit(1);
}

console.log(`wording-scan: OK — ${scanned.length} files, ${banned.length} patterns, 0 matches`);
console.log(`  scanned: ${scanned.join(', ')}`);
console.log('  public strings: Rewuu · Rewuu Feedback Forms · AI customer feedback software');
