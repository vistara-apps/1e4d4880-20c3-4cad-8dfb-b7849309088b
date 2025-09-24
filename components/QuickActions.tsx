'use client';

import { Plus, Users, MessageCircle, TrendingUp } from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
}

interface QuickActionsProps {
  onCreatePool: () => void;
  onJoinSyndicate: () => void;
  onOpenChat: () => void;
  onViewStats: () => void;
}

export function QuickActions({
  onCreatePool,
  onJoinSyndicate,
  onOpenChat,
  onViewStats,
}: QuickActionsProps) {
  const actions: QuickAction[] = [
    {
      id: 'create',
      label: 'Create Pool',
      icon: <Plus className="w-5 h-5" />,
      color: 'bg-primary',
      onClick: onCreatePool,
    },
    {
      id: 'syndicate',
      label: 'Join Syndicate',
      icon: <Users className="w-5 h-5" />,
      color: 'bg-accent',
      onClick: onJoinSyndicate,
    },
    {
      id: 'chat',
      label: 'Community Chat',
      icon: <MessageCircle className="w-5 h-5" />,
      color: 'bg-secondary',
      onClick: onOpenChat,
    },
    {
      id: 'stats',
      label: 'View Stats',
      icon: <TrendingUp className="w-5 h-5" />,
      color: 'bg-orange-500',
      onClick: onViewStats,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={action.onClick}
          className="flex flex-col items-center justify-center p-4 bg-surface rounded-lg shadow-card hover:bg-surface/80 transition-colors duration-200 animate-slide-up"
        >
          <div className={`${action.color} text-white p-3 rounded-lg mb-2`}>
            {action.icon}
          </div>
          <span className="text-sm font-medium text-textPrimary">
            {action.label}
          </span>
        </button>
      ))}
    </div>
  );
}
