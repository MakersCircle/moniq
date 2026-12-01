import { Link } from 'react-router-dom';
import { ledgerDrilldownHref } from '@/lib/ledgerDrilldown';
import { CopyMarkdownButton } from '@/components/ui/copy-markdown-button';
import { markdownTable } from '@/lib/markdown';
import { useState } from 'react';
import { Plus, Pencil, Archive, Trash2, Landmark, CreditCard } from 'lucide-react';
import { useDataStore } from '@/store/dataStore';
import { AccountForm, type AccountFormData } from '@/components/Forms/AccountForm';
import type { Account } from '@/types';
import { useAllBalances } from '@/hooks/useComputed';
import { formatCurrency } from '@/utils/format';
import { useTranslation } from '@/hooks/useTranslation';

import { InfoTooltip } from '@/components/ui/info-tooltip';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ResponsiveModal } from '@/components/ui/responsive-modal';
import SettingsLayout from '@/components/Layout/SettingsLayout';

export default function Accounts() {
  const { accounts, settings, addAccount, updateAccount, archiveAccount, deleteAccount } =
    useDataStore();
  const { t } = useTranslation();
  const balances = useAllBalances();

  const formatBalance = (account: Account) => {
    const balance = (balances[account.id] ?? 0) * (account.type === 'Liability' ? -1 : 1);
    return `${balance > 0 ? '+' : ''}${formatCurrency(balance, settings)}`;
  };

  const renderBalance = (account: Account) => {
    return (
      <div className="shrink-0 text-right">
        <p
          className={`text-xs font-bold mono ${account.type === 'Asset' ? 'text-income' : 'text-expense'}`}
        >
          {formatBalance(account)}
        </p>
        <p className="text-[9px] font-medium uppercase text-muted-foreground">
          {t('account.currentBalanceBadge')}
        </p>
      </div>
    );
  };
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Account | null>(null);
  const [deleteError, setDeleteError] = useState<Record<string, string>>({});

  const openAdd = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (a: Account) => {
    setEditing(a);
    setModalOpen(true);
  };

  const handleSave = (data: AccountFormData) => {
    const payload = {
      name: data.name,
      type: data.type,
      description: data.description || undefined,
      initialBalance: data.initialBalance,
      isSavings: data.isSavings,
      excludeFromNet: data.excludeFromNet,
      isActive: true,
    };
    if (editing) {
      updateAccount(editing.id, payload);
    } else {
      addAccount(payload, data.methodName);
    }
    setModalOpen(false);
  };

  const activeAccounts = accounts.filter(s => s.isActive && !s.isDeleted);
  const archivedAccounts = accounts.filter(s => !s.isActive && !s.isDeleted);

  return (
    <SettingsLayout>
      <div id="tour-target-accounts-page" className="space-y-6">
        <div className="sticky top-0 bg-background/95 backdrop-blur-md z-40 pb-4 pt-2 -mx-1 px-1">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center">
                <h2 className="truncate text-lg font-bold tracking-tight sm:text-xl">
                  {t('common.accounts')}
                </h2>
                <InfoTooltip position="bottom" text={t('account.tooltip')} />
              </div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
                {t('account.activeAccounts')} ({activeAccounts.length})
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <CopyMarkdownButton
                disabled={activeAccounts.length + archivedAccounts.length === 0}
                getMarkdown={() =>
                  markdownTable(
                    ['Account', 'Type', 'Current balance', 'Status'],
                    [...activeAccounts, ...archivedAccounts].map(account => [
                      account.name,
                      account.type,
                      formatBalance(account),
                      account.isActive ? 'Active' : 'Archived',
                    ])
                  )
                }
              />
              <Button size="sm" onClick={openAdd} className="h-9 gap-2 px-2 sm:px-3">
                <Plus className="h-4 w-4" /> {t('account.addAccount')}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {activeAccounts.map(a => {
            const Icon = a.type === 'Asset' ? Landmark : CreditCard;
            return (
              <Card
                key={a.id}
                className="group border-border hover:border-primary/30 transition-all shadow-sm overflow-hidden"
              >
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 p-4">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-accent flex items-center justify-center text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <Link
                          to={ledgerDrilldownHref('account', a.id)}
                          className="truncate text-sm font-bold tracking-tight hover:text-primary hover:underline"
                        >
                          {a.name}
                        </Link>
                        {a.isSavings && (
                          <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-black uppercase tracking-widest">
                            {t('account.savingsBadge')}
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
                        {a.type}
                        {a.description ? ` • ${a.description}` : ''}
                      </p>
                    </div>
                    {renderBalance(a)}
                    <div className="flex items-center gap-1 opacity-10 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => openEdit(a)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                        onClick={() => archiveAccount(a.id)}
                      >
                        <Archive className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {archivedAccounts.length > 0 && (
          <div className="pt-8 space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 px-1">
              {t('account.archivedAccounts')}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {archivedAccounts.map(a => (
                <div key={a.id}>
                  <div className="flex items-center justify-between p-3 px-4 rounded-lg bg-accent/20 border border-transparent opacity-60">
                    <div className="min-w-0 flex-1 pr-2">
                      <Link
                        to={ledgerDrilldownHref('account', a.id)}
                        className="block truncate text-xs font-bold text-muted-foreground hover:text-primary hover:underline"
                      >
                        {a.name}
                      </Link>
                    </div>
                    {renderBalance(a)}
                    <div className="flex shrink-0 items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-[10px] font-bold uppercase tracking-wider"
                        onClick={() => {
                          setDeleteError(prev => {
                            const n = { ...prev };
                            delete n[a.id];
                            return n;
                          });
                          updateAccount(a.id, { isActive: true });
                        }}
                      >
                        {t('common.restore')}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-[10px] font-bold uppercase tracking-wider text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => {
                          const result = deleteAccount(a.id);
                          if (!result.success)
                            setDeleteError(prev => ({
                              ...prev,
                              [a.id]: result.reason || t('common.cannotDelete'),
                            }));
                          else
                            setDeleteError(prev => {
                              const n = { ...prev };
                              delete n[a.id];
                              return n;
                            });
                        }}
                      >
                        <Trash2 className="h-3 w-3 mr-1" /> {t('common.delete')}
                      </Button>
                    </div>
                  </div>
                  {deleteError[a.id] && (
                    <p className="text-[10px] font-medium text-destructive mt-1 ml-4">
                      {deleteError[a.id]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ResponsiveModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={editing ? t('account.editAccount') : t('account.newAccount')}
        description={editing ? t('account.editDescription') : t('account.createDescription')}
      >
        {modalOpen && (
          <AccountForm
            initialData={
              editing
                ? {
                    name: editing.name,
                    type: editing.type,
                    description: editing.description,
                    initialBalance: editing.initialBalance,
                    isSavings: editing.isSavings,
                    excludeFromNet: editing.excludeFromNet,
                    isActive: editing.isActive,
                  }
                : undefined
            }
            onSave={handleSave}
            onCancel={() => setModalOpen(false)}
            submitLabel={editing ? t('common.saveChanges') : t('account.createAccount')}
          />
        )}
      </ResponsiveModal>
    </SettingsLayout>
  );
}
