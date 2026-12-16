import React, { createContext, useContext, useState } from 'react';
import { FIRMS, FINANCIAL_YEARS } from '../data/dummyData';
import { PdfPayload, UserRole } from '../types';

interface AppContextValue {
  role: UserRole;
  userName: string;
  firm: string;
  financialYear: string;
  isAuthenticated: boolean;
  pdfPayload: PdfPayload | null;
  roleMenuVisible: boolean;
  signIn: (opts: { role: UserRole; firm: string; year: string; username?: string }) => void;
  switchRole: (role: UserRole) => void;
  signOut: () => void;
  openPdf: (payload: PdfPayload) => void;
  closePdf: () => void;
  setRoleMenuVisible: (v: boolean) => void;
  setFirm: (f: string) => void;
  setFinancialYear: (y: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<UserRole>('admin');
  const [userName, setUserName] = useState<string>('Arvind');
  const [firm, setFirm] = useState<string>(FIRMS[0]);
  const [financialYear, setFinancialYear] = useState<string>(FINANCIAL_YEARS[0]);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pdfPayload, setPdfPayload] = useState<PdfPayload | null>(null);
  const [roleMenuVisible, setRoleMenuVisible] = useState<boolean>(false);

  const signIn = ({
    role: nextRole,
    firm: nextFirm,
    year: nextYear,
    username,
  }: {
    role: UserRole;
    firm: string;
    year: string;
    username?: string;
  }) => {
    const trimmed = username?.trim();
    setRole(nextRole);
    setFirm(nextFirm);
    setFinancialYear(nextYear);
    if (nextRole === 'admin') {
      setUserName(trimmed || 'Arvind');
    } else {
      const cap = trimmed ? trimmed.charAt(0).toUpperCase() + trimmed.slice(1) : 'Ravi Swami';
      setUserName(cap);
    }
    setIsAuthenticated(true);
  };

  const switchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    setUserName(nextRole === 'admin' ? 'Arvind' : 'Ravi Swami');
    setRoleMenuVisible(false);
    setIsAuthenticated(true);
  };

  const signOut = () => {
    setRoleMenuVisible(false);
    setIsAuthenticated(false);
  };

  return (
    <AppContext.Provider
      value={{
        role,
        userName,
        firm,
        financialYear,
        isAuthenticated,
        pdfPayload,
        roleMenuVisible,
        signIn,
        switchRole,
        signOut,
        openPdf: setPdfPayload,
        closePdf: () => setPdfPayload(null),
        setRoleMenuVisible,
        setFirm,
        setFinancialYear,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
