'use client';

import { JobItem } from '@/types';
import { JobCard } from './JobCard';
import { Sidebar, SidebarSection, SidebarItem, SidebarCheckbox } from '@/components/ui';
import { jobIndustries, payTypes } from '@/data';

interface JobListProps {
  items: JobItem[];
  onItemClick: (item: JobItem) => void;
  selectedIndustry?: string;
  onIndustryChange?: (industry: string) => void;
}

export function JobList({
  items,
  onItemClick,
  selectedIndustry = '전체',
  onIndustryChange,
}: JobListProps) {
  return (
    <div className="flex">
      <Sidebar>
        <SidebarSection title="업종">
          {jobIndustries.map((industry) => (
            <SidebarItem
              key={industry}
              label={industry}
              isActive={selectedIndustry === industry}
              onClick={() => onIndustryChange?.(industry)}
            />
          ))}
        </SidebarSection>
        <SidebarSection title="급여" className="mt-4">
          {payTypes.map((payType) => (
            <SidebarCheckbox key={payType} label={payType} />
          ))}
        </SidebarSection>
      </Sidebar>

      <div className="flex-1 p-3 space-y-3">
        {items.map((item) => (
          <JobCard key={item.id} item={item} onClick={onItemClick} />
        ))}
      </div>
    </div>
  );
}
