import { CopyMarkdownButton } from '@/components/ui/copy-markdown-button';
import { markdownTable } from '@/lib/markdown';
import { useEffect, useRef, useState, type RefObject } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { Plus, Pencil, Archive, Trash2, CreditCard, ArrowRight, GripVertical } from 'lucide-react';
import { useDataStore } from '@/store/dataStore';
import type { Account, PaymentMethod } from '@/types';
import { useTranslation } from '@/hooks/useTranslation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { ResponsiveModal } from '@/components/ui/responsive-modal';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import SettingsLayout from '@/components/Layout/SettingsLayout';
import { InfoTooltip } from '@/components/ui/info-tooltip';
import { useIsMobile } from '@/hooks/useIsMobile';
import { boundDragScroll } from '@/lib/boundedDragScroll';
import { cn } from '@/lib/utils';

export default function Methods() {
  const {
    methods,
    accounts,
    addMethod,
    updateMethod,
    archiveMethod,
    deleteMethod,
    reorderMethods,
  } = useDataStore();
  const { t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PaymentMethod | null>(null);
  const [form, setForm] = useState({ name: '', linkedAccountId: '' });
  const [deleteError, setDeleteError] = useState<Record<string, string>>({});
  const [error, setError] = useState('');

  const openAdd = () => {
    setEditing(null);
    setForm({ name: '', linkedAccountId: '' });
    setError('');
    setModalOpen(true);
  };
  const openEdit = (m: PaymentMethod) => {
    setEditing(m);
    setForm({ name: m.name, linkedAccountId: m.linkedAccountId || '' });
    setError('');
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      setError(t('common.displayNameRequired'));
      return;
    }
    if (!form.linkedAccountId) {
      setError(t('method.linkedAccountRequired'));
      return;
    }
    setError('');
    const data = { name: form.name.trim(), linkedAccountId: form.linkedAccountId, isActive: true };
    if (editing) updateMethod(editing.id, data);
    else addMethod(data);
    setModalOpen(false);
  };

  const active = methods
    .filter(m => m.isActive && !m.isDeleted)
    .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
  const archived = methods.filter(m => !m.isActive && !m.isDeleted);

  return (
    <SettingsLayout>
      <div id="tour-target-methods-page" className="space-y-6 [@media(max-height:500px)]:space-y-3">
        <div className="sticky top-0 bg-background/95 backdrop-blur-md z-40 pb-4 pt-2 -mx-1 px-1 [@media(max-height:500px)]:pb-2 [@media(max-height:500px)]:pt-1">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center">
                <h2 className="truncate text-lg font-bold tracking-tight sm:text-xl">
                  {t('method.title')}
                </h2>
                <InfoTooltip position="bottom" text={t('method.tooltip')} />
              </div>
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider [@media(max-height:500px)]:hidden">
                {t('method.activeMethods')} ({active.length})
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <CopyMarkdownButton
                disabled={active.length + archived.length === 0}
                getMarkdown={() =>
                  markdownTable(
                    ['Payment method', 'Linked account', 'Status'],
                    [...active, ...archived].map(method => [
                      method.name,
                      accounts.find(account => account.id === method.linkedAccountId)?.name ?? '—',
                      method.isActive ? 'Active' : 'Archived',
                    ])
                  )
                }
              />
              <Button size="sm" onClick={openAdd} className="h-9 gap-2 px-2 sm:px-3">
                <Plus className="h-4 w-4" /> {t('method.addMethod')}
              </Button>
            </div>
          </div>
        </div>

        <MethodReorderList
          methods={active}
          accounts={accounts}
          onEdit={openEdit}
          onArchive={archiveMethod}
          onCommit={reorderMethods}
        />

        {archived.length > 0 && (
          <div className="pt-8 space-y-4">
            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 px-1">
              {t('method.archivedMethods')}
            </h4>
            <div className="grid grid-cols-1 gap-2">
              {archived.map(m => (
                <div key={m.id}>
                  <div className="flex items-center justify-between p-3 px-4 rounded-lg bg-accent/20 border border-transparent opacity-60">
                    <span className="text-xs font-bold text-muted-foreground">{m.name}</span>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-[10px] font-bold uppercase tracking-wider"
                        onClick={() => {
                          setDeleteError(prev => {
                            const n = { ...prev };
                            delete n[m.id];
                            return n;
                          });
                          updateMethod(m.id, { isActive: true });
                        }}
                      >
                        {t('common.restore')}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-[10px] font-bold uppercase tracking-wider text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => {
                          const result = deleteMethod(m.id);
                          if (!result.success)
                            setDeleteError(prev => ({
                              ...prev,
                              [m.id]: result.reason || t('common.cannotDelete'),
                            }));
                          else
                            setDeleteError(prev => {
                              const n = { ...prev };
                              delete n[m.id];
                              return n;
                            });
                        }}
                      >
                        <Trash2 className="h-3 w-3 mr-1" /> {t('common.delete')}
                      </Button>
                    </div>
                  </div>
                  {deleteError[m.id] && (
                    <p className="text-[10px] font-medium text-destructive mt-1 ml-4">
                      {deleteError[m.id]}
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
        title={editing ? t('method.editMethod') : t('method.newMethod')}
        footer={
          <>
            <Button
              variant="ghost"
              onClick={() => setModalOpen(false)}
              className="h-10 px-6 font-bold uppercase text-[10px] tracking-widest w-full sm:w-auto"
            >
              {t('common.cancel')}
            </Button>
            <Button
              onClick={handleSave}
              className="h-10 px-8 font-bold uppercase text-[10px] tracking-widest w-full sm:w-auto"
            >
              {t('common.saveChanges')}
            </Button>
          </>
        }
      >
        <div className="px-6 py-4 space-y-6">
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center">
              {t('common.displayName')}
              <InfoTooltip text={t('method.nameTooltip')} />
            </Label>
            <Input
              placeholder={t('method.displayNamePlaceholder')}
              value={form.name}
              onChange={e => {
                setForm({ ...form, name: e.target.value });
                setError('');
              }}
              className="h-10"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground flex items-center">
              {t('method.linkedAccount')}
              <InfoTooltip text={t('method.linkedAccountTooltip')} />
            </Label>
            <Select
              value={form.linkedAccountId || undefined}
              onValueChange={val => {
                setForm({ ...form, linkedAccountId: val });
                setError('');
              }}
            >
              <SelectTrigger className="h-10">
                <SelectValue placeholder={t('method.linkedAccountPlaceholder')} />
              </SelectTrigger>
              <SelectContent>
                {accounts
                  .filter(s => s.isActive && !s.isDeleted)
                  .map(s => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.name}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>

          {error && <p className="text-sm font-medium text-destructive">{error}</p>}
        </div>
      </ResponsiveModal>
    </SettingsLayout>
  );
}

interface MethodReorderListProps {
  methods: PaymentMethod[];
  accounts: Account[];
  onEdit: (method: PaymentMethod) => void;
  onArchive: (id: string) => void;
  onCommit: (ids: string[]) => void;
}

function MethodReorderList({
  methods,
  accounts,
  onEdit,
  onArchive,
  onCommit,
}: MethodReorderListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const scrollCleanup = useRef<(() => void) | null>(null);
  const isMobile = useIsMobile();
  const [draftIds, setDraftIds] = useState<string[] | null>(null);
  const draftIdsRef = useRef<string[] | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  useEffect(() => () => scrollCleanup.current?.(), []);

  const positions = draftIds ? new Map(draftIds.map((id, index) => [id, index])) : null;
  const displayedMethods = positions
    ? [...methods].sort(
        (a, b) => (positions.get(a.id) ?? Infinity) - (positions.get(b.id) ?? Infinity)
      )
    : methods;

  const startDrag = (id: string) => {
    setDraggedId(id);
    scrollCleanup.current?.();
    const list = listRef.current;
    const scroller = list?.closest<HTMLElement>('[data-settings-scroll-container]');
    if (isMobile && list && scroller) scrollCleanup.current = boundDragScroll(list, scroller);
  };

  const finishDrag = () => {
    scrollCleanup.current?.();
    scrollCleanup.current = null;
    setDraggedId(null);
    const ids = draftIdsRef.current;
    draftIdsRef.current = null;
    setDraftIds(null);
    if (ids && ids.some((id, index) => id !== methods[index]?.id)) onCommit(ids);
  };

  return (
    <Reorder.Group
      ref={listRef}
      axis="y"
      values={displayedMethods}
      onReorder={next => {
        const ids = next.map(method => method.id);
        if (ids.every((id, index) => id === draftIdsRef.current?.[index])) return;
        draftIdsRef.current = ids;
        setDraftIds(ids);
      }}
      className="grid grid-cols-1 gap-3"
    >
      {displayedMethods.map((method, index) => (
        <MethodReorderRow
          key={method.id}
          method={method}
          accounts={accounts}
          listRef={listRef}
          isDragging={draggedId !== null}
          isDragged={draggedId === method.id}
          onEdit={() => onEdit(method)}
          onArchive={() => onArchive(method.id)}
          onDragStart={() => startDrag(method.id)}
          onDragEnd={finishDrag}
          onMove={direction => {
            const nextIndex = index + direction;
            if (nextIndex < 0 || nextIndex >= displayedMethods.length) return;
            const next = [...displayedMethods];
            [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
            onCommit(next.map(item => item.id));
          }}
        />
      ))}
    </Reorder.Group>
  );
}

interface MethodReorderRowProps {
  method: PaymentMethod;
  accounts: Account[];
  listRef: RefObject<HTMLUListElement | null>;
  isDragging: boolean;
  isDragged: boolean;
  onEdit: () => void;
  onArchive: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
  onMove: (direction: -1 | 1) => void;
}

function MethodReorderRow({
  method,
  accounts,
  listRef,
  isDragging,
  isDragged,
  onEdit,
  onArchive,
  onDragStart,
  onDragEnd,
  onMove,
}: MethodReorderRowProps) {
  const controls = useDragControls();
  const { t } = useTranslation();

  return (
    <Reorder.Item
      value={method}
      dragListener={false}
      dragControls={controls}
      dragConstraints={listRef}
      dragElastic={0}
      dragMomentum={false}
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      whileDrag={{ zIndex: 1000 }}
      className={cn(
        'group relative border border-border/40 shadow-sm rounded-xl bg-card cursor-default select-none',
        !isDragging && 'hover:border-primary/30 transition-colors'
      )}
    >
      <Card className="border-none shadow-none bg-transparent">
        <CardContent className="p-4 [@media(max-height:500px)]:p-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-8 w-8 shrink-0 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                <CreditCard className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="font-bold text-sm tracking-tight truncate">{method.name}</p>
                {method.linkedAccountId && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <ArrowRight className="h-2 w-2 text-muted-foreground" />
                    <p className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground truncate">
                      {accounts.find(account => account.id === method.linkedAccountId)?.name ||
                        'Unknown'}
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <div
                data-method-actions
                className={cn(
                  'flex items-center gap-1 mr-2',
                  isDragging
                    ? cn(
                        'pointer-events-none opacity-100',
                        !isDragged && '[@media(hover:hover)]:opacity-0'
                      )
                    : 'opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 transition-opacity'
                )}
              >
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onEdit}>
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive/70 hover:text-destructive hover:bg-destructive/10"
                  onClick={onArchive}
                >
                  <Archive className="h-3.5 w-3.5" />
                </Button>
              </div>
              <button
                type="button"
                aria-label={t('method.reorderHandle', { name: method.name })}
                aria-keyshortcuts="ArrowUp ArrowDown"
                onPointerDown={event => {
                  if (event.pointerType !== 'mouse' || event.button === 0) controls.start(event);
                }}
                onKeyDown={event => {
                  if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
                  event.preventDefault();
                  onMove(event.key === 'ArrowUp' ? -1 : 1);
                }}
                className="p-2 -mr-2 cursor-grab active:cursor-grabbing touch-none text-muted-foreground/60 md:text-muted-foreground/30 group-hover:text-primary/60 transition-colors rounded-lg hover:bg-primary/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <GripVertical className="h-5 w-5" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </Reorder.Item>
  );
}
