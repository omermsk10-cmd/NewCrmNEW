"use client";

import { NavLink, useLocation } from 'react-router-dom';
import { Home, Users, Trello, UserCog, X, Zap, Briefcase, FileText, ClipboardList, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { to: '/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/leads', icon: Users, label: 'Leads' },
  { to: '/pipeline', icon: Trello, label: 'Pipeline' },
];

const technicianSubItems = [
  { to: '/technician/jobs', icon: Briefcase, label: 'Jobs' },
  { to: '/technician/quotes', icon: ClipboardList, label: 'Quotes' },
  { to: '/technician/invoices', icon: FileText, label: 'Invoices' },
];

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const isTechnicianRoute = pathname?.startsWith('/technician');
  const [techExpanded, setTechExpanded] = useState(isTechnicianRoute);

  useEffect(() => {
    if (isTechnicianRoute) {
      setTechExpanded(true);
    }
  }, [isTechnicianRoute]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed top-0 left-0 h-full w-60 bg-white border-r border-gray-200',
          'flex flex-col z-50 transition-transform duration-300',
          'md:translate-x-0 md:static',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="h-16 flex items-center justify-between px-5 border-b border-gray-100">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg
              flex items-center justify-center shadow-md">
              <Zap className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-gray-900 text-lg">LeadFlow</span>
          </div>
          <button
            onClick={onClose}
            className="md:hidden p-2 text-gray-400 hover:text-gray-600 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-4 px-3">
          <ul className="space-y-1">
            {navItems.map(({ to, icon: Icon, label }) => (
              <li key={to}>
                <Link
                  href={to}
                  onClick={onClose}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium',
                    'transition-all duration-200',
                    pathname === to
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {label}
                </Link>
              </li>
            ))}

            <li>
              <button
                onClick={() => setTechExpanded(!techExpanded)}
                className={cn(
                  'w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-medium',
                  'transition-all duration-200',
                  isTechnicianRoute
                    ? 'bg-blue-50 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                )}
              >
                <div className="flex items-center gap-3">
                  <UserCog className="w-5 h-5" />
                  Technician
                </div>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    techExpanded ? 'rotate-180' : ''
                  )}
                />
              </button>

              {techExpanded && (
                <ul className="mt-1 ml-4 pl-4 border-l border-gray-200 space-y-1">
                  {technicianSubItems.map(({ to, icon: Icon, label }) => (
                    <li key={to}>
                      <Link
                        href={to}
                        onClick={onClose}
                        className={cn(
                          'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium',
                          'transition-all duration-200',
                          pathname === to
                            ? 'bg-blue-50 text-blue-600'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                        )}
                      >
                        <Icon className="w-4 h-4" />
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-4">
            <p className="text-sm font-medium text-gray-800 mb-1">
              Need help?
            </p>
            <p className="text-xs text-gray-600 mb-3">
              Check out our documentation
            </p>
            <button className="w-full py-2 px-3 bg-white text-blue-600 text-sm font-medium
              rounded-lg shadow-sm hover:shadow transition-all border border-blue-100">
              View Docs
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
