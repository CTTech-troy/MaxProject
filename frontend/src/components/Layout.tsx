import React from 'react';
import { Navbar } from './Navbar';
import { LanguageModal } from './LanguageModal';
import { useLanguage } from '../context/LanguageContext';
interface LayoutProps {
  children: React.ReactNode;
}
export function Layout({ children }: LayoutProps) {
  const { t } = useLanguage();
  return (
    <div className="h-[100dvh] w-full flex flex-col bg-brand-bg text-brand-text overflow-hidden">
      <LanguageModal />
      <Navbar />
      <main className="flex-1 overflow-hidden pt-16 flex flex-col">
        <div className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden">{children}</div>
        <footer className="shrink-0 border-t border-slate-200 bg-slate-50 py-8 mt-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="mb-2 font-medium text-slate-600 max-w-2xl mx-auto leading-relaxed text-sm">
              {t.disclaimer}
            </p>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {t.brandName}. All rights
              reserved.
            </p>
          </div>
        </footer>
      </main>
    </div>);

}