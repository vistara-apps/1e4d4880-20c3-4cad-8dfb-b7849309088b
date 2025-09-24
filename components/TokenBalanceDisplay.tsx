'use client';

import { formatTokenAmount } from '@/lib/utils';
import { Coins, TrendingUp } from 'lucide-react';

interface TokenBalanceDisplayProps {
  balance: number;
  reputationScore?: number;
  className?: string;
}

export function TokenBalanceDisplay({ 
  balance, 
  reputationScore = 0, 
  className = '' 
}: TokenBalanceDisplayProps) {
  return (
    <div className={`bg-surface rounded-lg p-4 shadow-card ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-textSecondary">Your Balance</h3>
        <Coins className="w-5 h-5 text-accent" />
      </div>
      
      <div className="space-y-3">
        {/* Token Balance */}
        <div>
          <p className="text-2xl font-bold text-textPrimary">
            {formatTokenAmount(balance)}
          </p>
          <p className="text-sm text-textSecondary">SBC Tokens</p>
        </div>
        
        {/* Reputation Score */}
        {reputationScore > 0 && (
          <div className="flex items-center justify-between pt-3 border-t border-border">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              <span className="text-sm text-textSecondary">Reputation</span>
            </div>
            <span className="text-sm font-semibold text-primary">
              {reputationScore}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
