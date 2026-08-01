import React from 'react';
import { LayoutGrid, Users, Presentation, ShieldAlert, Monitor, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export const CATEGORIES = [
  { value: 'OPEN_DESK', label: 'Open Desks', icon: LayoutGrid, desc: 'Hotdesks in communal areas' },
  { value: 'PRIVATE_CABIN', label: 'Private Cabins', icon: Users, desc: 'Enclosed spaces for teams' },
  { value: 'CONFERENCE_HALL', label: 'Conference Halls', icon: Presentation, desc: 'Meeting rooms with screen setups' },
  { value: 'MEETING_ROOM', label: 'Meeting Rooms', icon: ShieldAlert, desc: 'Small rooms for quick calls' },
  { value: 'EVENT_SPACE', label: 'Event Spaces', icon: Monitor, desc: 'Large custom halls' },
  { value: 'PREMIUM_LOUNGE', label: 'Premium Lounges', icon: Sparkles, desc: 'VIP spaces with custom perks' }
];

export default function WorkspaceCategories({ selectedCategory, onSelect }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none">
      {CATEGORIES.map((cat) => {
        const Icon = cat.icon;
        const isSelected = selectedCategory === cat.value;

        return (
          <button
            key={cat.value}
            onClick={() => onSelect(isSelected ? null : cat.value)}
            className={`flex flex-col items-center gap-3 p-4 min-w-[140px] rounded-2xl border transition-all select-none ${
              isSelected
                ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/20'
                : 'bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-gray-200 dark:hover:border-gray-700'
            }`}
          >
            <Icon size={24} />
            <span className="text-xs font-bold whitespace-nowrap">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
