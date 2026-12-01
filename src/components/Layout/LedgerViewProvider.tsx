import { useState, type ReactNode } from 'react';
import { Routes } from 'react-router-dom';
import { defaultLedgerColumns, LedgerViewContext, type LedgerView } from '@/hooks/useLedgerView';
import { useDataStore } from '@/store/dataStore';

type ViewState = Pick<LedgerView, 'filter' | 'datePeriod' | 'optionalColumns'>;

export function LedgerWorkspaceRoutes({ children }: { children: ReactNode }) {
  const isDemoMode = useDataStore(state => state.isDemoMode);
  const spreadsheetId = useDataStore(state => state.spreadsheetId);
  const email = useDataStore(state => state.userProfile?.email);
  const workspaceKey = isDemoMode ? 'demo' : JSON.stringify([email, spreadsheetId]);

  return (
    <WorkspaceLedgerView key={workspaceKey}>
      <Routes>{children}</Routes>
    </WorkspaceLedgerView>
  );
}

function WorkspaceLedgerView({ children }: { children: ReactNode }) {
  const [view, setView] = useState<ViewState>({
    filter: {},
    datePeriod: 'day',
    optionalColumns: defaultLedgerColumns,
  });

  const setFilter: LedgerView['setFilter'] = update => {
    setView(current => {
      const filter = typeof update === 'function' ? update(current.filter) : update;
      const columns = current.optionalColumns;
      return {
        ...current,
        filter,
        optionalColumns:
          columns.balanceAfter && filter.accountIds?.length !== 1
            ? { ...columns, balanceAfter: false }
            : columns,
      };
    });
  };

  const toggleColumn: LedgerView['toggleColumn'] = column => {
    setView(current => {
      if (column === 'balanceAfter' && current.filter.accountIds?.length !== 1) return current;
      return {
        ...current,
        optionalColumns: { ...current.optionalColumns, [column]: !current.optionalColumns[column] },
      };
    });
  };

  return (
    <LedgerViewContext.Provider
      value={{
        ...view,
        setFilter,
        toggleColumn,
        setDatePeriod: datePeriod => setView(current => ({ ...current, datePeriod })),
        resetColumns: () =>
          setView(current => ({ ...current, optionalColumns: defaultLedgerColumns })),
      }}
    >
      {children}
    </LedgerViewContext.Provider>
  );
}
