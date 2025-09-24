'use client';

import { Syndicate } from '@/lib/types';
import { formatAddress } from '@/lib/utils';
import { Users, Trophy, Target } from 'lucide-react';

interface SyndicateCardProps {
  syndicate: Syndicate;
  onClick?: () => void;
}

export function SyndicateCard({ syndicate, onClick }: SyndicateCardProps) {
  return (
    <div
      className="bg-surface rounded-lg p-4 shadow-card cursor-pointer hover:bg-surface/80 transition-colors duration-200 animate-fade-in"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-textPrimary mb-1">
            {syndicate.name}
          </h3>
          <p className="text-sm text-textSecondary line-clamp-2">
            {syndicate.description}
          </p>
        </div>
        <div className="px-2 py-1 bg-secondary/20 text-secondary rounded-md text-xs font-medium">
          {syndicate.successRate}% Win Rate
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-3">
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Users className="w-4 h-4 text-accent" />
          </div>
          <p className="text-sm font-semibold text-textPrimary">
            {syndicate.memberWallets.length}
          </p>
          <p className="text-xs text-textSecondary">Members</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Target className="w-4 h-4 text-primary" />
          </div>
          <p className="text-sm font-semibold text-textPrimary">
            {syndicate.totalPools}
          </p>
          <p className="text-xs text-textSecondary">Pools</p>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-1">
            <Trophy className="w-4 h-4 text-secondary" />
          </div>
          <p className="text-sm font-semibold text-textPrimary">
            {Math.round(syndicate.totalPools * (syndicate.successRate / 100))}
          </p>
          <p className="text-xs text-textSecondary">Wins</p>
        </div>
      </div>

      {/* Leader */}
      <div className="flex items-center justify-between text-xs text-textSecondary border-t border-border pt-3">
        <span>Leader:</span>
        <span className="font-mono">{formatAddress(syndicate.leaderWallet)}</span>
      </div>
    </div>
  );
}
