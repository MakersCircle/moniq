import type { Category } from '@/types';

export function escapeMarkdown(value: string): string {
  return value
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[\\`*_{}[\]<>()#+.!|~>&-]/g, '\\$&');
}

export function markdownTable(headers: string[], rows: string[][]): string {
  const line = (cells: string[]) => `| ${cells.map(escapeMarkdown).join(' | ')} |`;
  const separator = `| ${headers.map(() => '---').join(' | ')} |`;
  return [line(headers), separator, ...rows.map(line)].join('\n');
}

export function categoryMarkdown(categories: Category[], archivedLabel: string): string {
  const groups = new Map<string, Map<string, Category[]>>();
  for (const category of categories) {
    const heads = groups.get(category.group) ?? new Map<string, Category[]>();
    groups.set(category.group, heads);
    const entries = heads.get(category.head) ?? [];
    heads.set(category.head, entries);
    entries.push(category);
  }

  const archived = (category: Category) =>
    category.isActive ? '' : ` (${escapeMarkdown(archivedLabel)})`;
  return [...groups]
    .flatMap(([group, heads]) => [
      `## ${escapeMarkdown(group)}`,
      ...[...heads].flatMap(([head, entries]) => {
        const direct = entries.find(category => !category.subHead);
        return [
          `- ${escapeMarkdown(head)}${direct ? archived(direct) : ''}`,
          ...entries.flatMap(category =>
            category.subHead ? [`  - ${escapeMarkdown(category.subHead)}${archived(category)}`] : []
          ),
        ];
      }),
      '',
    ])
    .join('\n')
    .trimEnd();
}
