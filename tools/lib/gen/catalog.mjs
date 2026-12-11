// tools/lib/gen/catalog.mjs: README `catalog` and `install` marker bodies and docs/catalog.md.
//
// Org policy status per plugin, from policy/org.json (docs only; the resolver is the real check):
//   blocked   org access.deny matches, org access.allow exists and does not match, or
//             enforced.plugins.<p>.enabled == false
//   required  enforced.plugins.<p>.enabled == true (and not blocked)
//   -         otherwise;  "?" when policy/org.json does not parse (CHK-12 reports it)

import { parse, canonicalPretty } from '../../kit/json.mjs';
import { category, codexPolicy } from './marketplaces.mjs';
import { hostOn } from './hosts.mjs';
import { globMatch } from '../policy/decide.mjs';

const cell = (s) => String(s).replace(/\r?\n/g, ' ').replace(/\|/g, '\\|');
const code = (s) => `\`${s}\``;

/** First sentence: up to and including the first ".", "!" or "?" followed by whitespace or the end. */
export function firstSentence(text) {
  const t = String(text ?? '').replace(/\s+/g, ' ').trim();
  const m = /^(.*?[.!?])(\s|$)/.exec(t);
  return m ? m[1] : t;
}

export function policyStatus(repo, name) {
  if (!repo.orgBytes) return '-';
  let org;
  try {
    org = parse(repo.orgBytes, { mode: 'config' });
  } catch {
    return '?';
  }
  if (org === null || typeof org !== 'object' || Array.isArray(org)) return '?';
  const deny = Array.isArray(org.access?.deny) ? org.access.deny : [];
  const allow = Array.isArray(org.access?.allow) ? org.access.allow : null;
  const enabled = org.enforced?.plugins?.[name]?.enabled;
  const blocked = deny.some((p) => typeof p === 'string' && globMatch(p, name))
    || (allow !== null && !allow.some((p) => typeof p === 'string' && globMatch(p, name)))
    || enabled === false;
  if (blocked) return 'blocked';
  return enabled === true ? 'required' : '-';
}

// A plugin with codex.policy.installation NOT_AVAILABLE cannot be added on Codex ("not available
// for install"), so no Codex install command is printed for it.
const codexInstallable = (p, repo) => codexPolicy(p, repo).installation !== 'NOT_AVAILABLE';

const hostBadge = (p) => (p.hostSpecific.length ? 'host-specific' : '-');

export function catalogBody(repo) {
  if (repo.included.length === 0) {
    return '_No plugins yet. Start with `./mb new skill <plugin>/<skill> "<description>"`._\n';
  }
  const lines = [
    '| Plugin | Skills | Description | Configurable | Host | Org policy |',
    '|---|---|---|---|---|---|',
  ];
  for (const p of repo.included) {
    const skills = p.skills.length ? p.skills.map((s) => code(s.name)).join(', ') : '-';
    lines.push(`| [${p.name}](docs/catalog.md#${p.name}) | ${skills} | ${cell(firstSentence(p.src.description))} | ${p.configurable ? 'yes' : 'no'} | ${hostBadge(p)} | ${policyStatus(repo, p.name)} |`);
  }
  return lines.join('\n') + '\n';
}

export function repoRef(repo) {
  return repo.config.distribution?.repo ?? '<owner>/<repo>';
}

/**
 * README `install`: the example plugin is the first included plugin by name (`<plugin>` if none);
 * the Codex example is the first plugin Codex can install. Extra hosts appear only when on.
 */
export function installBody(repo) {
  const r = repoRef(repo), m = repo.mkt;
  const first = repo.included[0];
  const p = first?.name ?? '<plugin>';
  const dir = first?.dir ?? 'plugins/<plugin>';
  const skill = first?.skills[0]?.name ?? '<skill>';
  const cp = repo.included.length ? repo.included.find((x) => codexInstallable(x, repo))?.name : '<plugin>';
  const block = (title, lines) => [`**${title}**`, '', '```sh', ...lines, '```', ''];
  const out = [
    ...block('Claude Code', [`claude plugin marketplace add ${r}`, `claude plugin install ${p}@${m}`]),
    ...block('Codex', [
      `codex plugin marketplace add ${r}`,
      cp ? `codex plugin add ${cp}@${m}` : '# no plugin of this marketplace is available on Codex (Claude Code only)',
    ]),
    ...block('GitHub Copilot CLI (reads the Claude Code marketplace)', [`copilot plugin marketplace add ${r}`, `copilot plugin install ${p}@${m}`]),
  ];
  if (hostOn(repo, 'antigravity')) out.push(...block('Antigravity', [`agy plugin install https://github.com/${r}/tree/main/${dir}`]));
  if (hostOn(repo, 'gemini')) {
    out.push(...block('Gemini CLI', [
      `gemini skills install https://github.com/${r} --path ${dir}/skills/${skill}`,
      `# or, from a clone, the whole plugin as an extension: gemini extensions install ./${dir}`,
    ]));
  }
  if (hostOn(repo, 'pi')) out.push(...block('Pi (every skill of the marketplace)', [`pi install git:github.com/${r}`]));
  out.push(
    ...block('Any other agent that reads Agent Skills (OpenCode, Cursor, Amp, Goose, ...)', [
      `npx skills add ${r} --skill ${skill}`,
      '# or, from a clone: ./mb export skills ~/.agents/skills   (~/.claude/skills for Claude Code)',
    ]),
  );
  out.pop();
  return out.join('\n') + '\n';
}

/** The catalog's "other agents" cell: Copilot always, the extra hosts that are on, then Agent Skills. */
function hostsCell(p, repo) {
  const r = repoRef(repo);
  const parts = [`Copilot CLI: ${code(`copilot plugin install ${p.name}@${repo.mkt}`)}`];
  if (hostOn(repo, 'antigravity')) parts.push(`Antigravity: ${code(`agy plugin install https://github.com/${r}/tree/main/${p.dir}`)}`);
  if (hostOn(repo, 'gemini')) parts.push(`Gemini CLI: ${code(`gemini extensions install ./${p.dir}`)} (from a clone)`);
  if (hostOn(repo, 'pi')) parts.push(`Pi: ${code(`pi install git:github.com/${r}`)} (all plugins)`);
  parts.push(`any Agent Skills agent: ${code(`npx skills add ${r}`)}`);
  return parts.join('<br>');
}

/** docs/catalog.md (G): per-plugin detail. versions = Map<name, generated version>. */
export function catalogDoc(repo, versions) {
  const out = [
    '# Catalog',
    '',
    `Plugins of the \`${repo.mkt}\` marketplace. Generated by \`./mb gen\` from each plugin's`,
    '`plugin.src.json`, `SKILL.md` files and `config.defaults.json`. Do not edit.',
  ];
  if (repo.included.length === 0) out.push('', '_No plugins yet._');
  for (const p of repo.included) {
    out.push(
      '',
      `## ${p.name}`,
      '',
      cell(p.src.description),
      '',
      '| Field | Value |',
      '|---|---|',
      `| Version | ${code(versions.get(p.name))} |`,
      `| Source | ${code('./' + p.dir)} |`,
      `| Category | ${cell(category(p, repo))} |`,
      `| Keywords | ${p.src.keywords?.length ? p.src.keywords.map(code).join(', ') : '-'} |`,
      `| Configurable | ${p.configurable ? 'yes' : 'no'} |`,
      `| Host-specific components | ${p.hostSpecific.length ? p.hostSpecific.map(code).join(', ') : '-'} |`,
      `| Org policy | ${policyStatus(repo, p.name)} |`,
      `| Install (Claude Code) | ${code(`claude plugin install ${p.name}@${repo.mkt}`)} |`,
      `| Install (Codex) | ${codexInstallable(p, repo) ? code(`codex plugin add ${p.name}@${repo.mkt}`) : 'not available (Claude Code only)'} |`,
      `| Install (other agents) | ${hostsCell(p, repo)} |`,
      '',
      '### Skills',
      '',
    );
    if (p.skills.length === 0) out.push('_None._');
    else {
      out.push('| Skill | Description |', '|---|---|');
      for (const s of p.skills) out.push(`| ${code(s.name)} | ${cell(s.frontmatter.description ?? '-')} |`);
    }
    if (p.configurable) {
      out.push('', '### Default settings', '', '```json', canonicalPretty(p.defaults).trimEnd(), '```');
    }
  }
  return out.join('\n') + '\n';
}
