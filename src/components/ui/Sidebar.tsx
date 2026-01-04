'use client';

import { cn } from '@/lib/utils';

interface SidebarProps {
  children: React.ReactNode;
  className?: string;
}

export function Sidebar({ children, className }: SidebarProps) {
  return (
    <aside
      className={cn(
        'w-36 border-r p-3 hidden sm:block text-xs',
        className
      )}
    >
      {children}
    </aside>
  );
}

interface SidebarSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function SidebarSection({ title, children, className }: SidebarSectionProps) {
  return (
    <div className={className}>
      <p className="font-bold mb-2">{title}</p>
      {children}
    </div>
  );
}

interface SidebarItemProps {
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function SidebarItem({ label, isActive, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'block w-full text-left py-1 text-gray-600 hover:text-orange-500 cursor-pointer',
        isActive && 'text-orange-500 font-medium'
      )}
    >
      {label}
    </button>
  );
}

interface SidebarCheckboxProps {
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}

export function SidebarCheckbox({ label, checked, onChange }: SidebarCheckboxProps) {
  return (
    <label className="flex items-center gap-1 py-1 text-gray-600 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="rounded border-gray-300"
      />
      {label}
    </label>
  );
}
