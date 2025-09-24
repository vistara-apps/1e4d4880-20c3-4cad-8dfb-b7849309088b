'use client';

import { Pool, PoolCardVariant } from '@/lib/types';
import { formatTokenAmount, formatTimeAgo } from '@/lib/utils';
import { Clock, Users, TrendingUp, CheckCircle } from 'lucide-react';

interface PoolCardProps {
  pool: Pool;
  variant?: PoolCardVariant;
  onClick?: () => void;
}

export function PoolCard({ pool, variant = 'active', onClick }: PoolCardProps) {
  const isActive = variant === 'active';
  const participationRate = (pool.currentTotalStake / (pool.capacity * pool.maxStake)) * 100;
  
  return (
    <div
      className="bg-surface rounded-lg p-4 shadow-card cursor-pointer hover:bg-surface/80 transition-colors duration-200 animate-fade-in"
      onClick={onClick}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-base font-semibold text-textPrimary mb-1 line-clamp-2">
            {pool.betDescription}
          </h3>
          <div className="flex items-center space-x-2 text-sm text-textSecondary">
            <Users className="w-4 h-4" />
            <span>{pool.capacity} max participants</span>
          </div>
        </div>
        <div className={`px-2 py-1 rounded-md text-xs font-medium ${
          isActive 
            ? 'bg-accent/20 text-accent' 
            : 'bg-green-500/20 text-green-400'
        }`}>
          {isActive ? 'Active' : 'Completed'}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="bg-bg/50 rounded-md p-3">
          <div className="flex items-center space-x-2 mb-1">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span className="text-xs text-textSecondary">Total Stake</span>
          </div>
          <p className="text-lg font-semibold text-textPrimary">
            {formatTokenAmount(pool.currentTotalStake)} SBC
          </p>
        </div>
        
        <div className="bg-bg/50 rounded-md p-3">
          <div className="flex items-center space-x-2 mb-1">
            {isActive ? (
              <Clock className="w-4 h-4 text-secondary" />
            ) : (
              <CheckCircle className="w-4 h-4 text-green-400" />
            )}
            <span className="text-xs text-textSecondary">
              {isActive ? 'Ends' : 'Result'}
            </span>
          </div>
          <p className="text-sm font-medium text-textPrimary">
            {isActive 
              ? pool.drawTimestamp 
                ? formatTimeAgo(pool.drawTimestamp)
                : 'TBD'
              : pool.drawResult || 'Pending'
            }
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {isActive && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-textSecondary mb-1">
            <span>Participation</span>
            <span>{Math.round(participationRate)}%</span>
          </div>
          <div className="w-full bg-bg/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(participationRate, 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Stake Range */}
      <div className="flex justify-between text-xs text-textSecondary">
        <span>Min: {formatTokenAmount(pool.minStake)} SBC</span>
        <span>Max: {formatTokenAmount(pool.maxStake)} SBC</span>
      </div>
    </div>
  );
}
