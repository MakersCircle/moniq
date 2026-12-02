import type { UserSettings } from '@/types';
import { formatCurrency } from '@/utils/format';
import type { LedgerReport, LedgerReportRow } from './ledgerReport';
import { escapeMarkdown, markdownTable } from './markdown';

export function formatLedgerMarkdown(report: LedgerReport, settings: UserSettings): string {
  const calendar = new Intl.DateTimeFormat(settings.numberLocale || 'en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const date = (value: string) => calendar.format(new Date(`${value}T00:00:00Z`));
  const money = (value: number) => formatCurrency(value, settings);
  const amount = (value: number) => (value ? money(value) : '');
  const transactionTable = (rows: LedgerReportRow[]) =>
    markdownTable(
      ['Date', 'Account', 'Description', 'Income', 'Expense', 'Transfer'],
      rows.map(row => [
        date(row.date),
        row.account,
        row.note,
        amount(row.income),
        amount(row.expense),
        amount(row.transfer),
      ])
    );

  const sections = [
    '# Ledger report',
    `**Date range:** ${date(report.startDate)} – ${date(report.endDate)}`,
    '## Summary',
    markdownTable(
      ['Income', 'Expenses', 'Transfers', 'Net income'],
      [
        [
          money(report.income),
          money(report.expense),
          money(report.transferTotal),
          money(report.netIncome),
        ],
      ]
    ),
    '## Account balances',
    markdownTable(
      ['Account', 'Opening', 'Incoming', 'Outgoing', 'Closing'],
      report.accountBalances.map(balance => [
        balance.account,
        money(balance.opening),
        money(balance.incoming),
        money(balance.outgoing),
        money(balance.closing),
      ])
    ),
  ];

  if (report.layout === 'full') {
    sections.push('## Transactions', transactionTable(report.rows));
  } else {
    sections.push('## Categories');
    for (const category of report.categories) {
      sections.push(
        `### ${escapeMarkdown(category.label)} · ${escapeMarkdown(category.group)}`,
        transactionTable(category.rows)
      );
    }
    if (report.transfers.length) {
      sections.push(
        '## Transfers',
        markdownTable(
          ['Date', 'From', 'To', 'Description', 'Amount'],
          report.transfers.map(row => [
            date(row.date),
            row.fromAccount,
            row.toAccount,
            row.note,
            money(row.transfer),
          ])
        )
      );
    }
  }

  return sections.join('\n\n');
}
