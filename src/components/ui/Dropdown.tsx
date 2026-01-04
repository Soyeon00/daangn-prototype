'use client';

import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DropdownProps<T extends string> {
  value: T;
  options: readonly T[] | { name: T; icon?: string }[];
  onChange: (value: T) => void;
  className?: string;
  buttonClassName?: string;
}

export function Dropdown<T extends string>({
  value,
  options,
  onChange,
  className,
  buttonClassName,
}: DropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getOptionLabel = (option: T | { name: T; icon?: string }): string => {
    return typeof option === 'string' ? option : option.name;
  };

  return (
    <div ref={dropdownRef} className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'flex items-center gap-1 text-sm font-medium',
          buttonClassName
        )}
      >
        {value} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg py-1 z-20 min-w-[100px]">
          {options.map((option) => {
            const label = getOptionLabel(option);
            return (
              <button
                key={label}
                onClick={() => {
                  onChange(label as T);
                  setIsOpen(false);
                }}
                className="w-full text-left px-3 py-1.5 text-sm hover:bg-gray-50"
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
