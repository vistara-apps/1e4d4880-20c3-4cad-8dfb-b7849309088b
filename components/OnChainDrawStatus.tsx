'use client';

import { DrawStatus, OnChainDrawStatusVariant } from '@/lib/types';
import { Clock, CheckCircle, XCircle, ExternalLink } from 'lucide-react';

interface OnChainDrawStatusProps {
  status: DrawStatus;
  variant?: OnChainDrawStatusVariant;
  className?: string;
}

export function OnChainDrawStatus({ 
  status, 
  variant = 'pending', 
  className = '' 
}: OnChainDrawStatusProps) {
  const getStatusIcon = () => {
    switch (variant) {
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'failed':
        return <XCircle className="w-5 h-5 text-red-400" />;
      default:
        return <Clock className="w-5 h-5 text-secondary animate-pulse" />;
    }
  };

  const getStatusColor = () => {
    switch (variant) {
      case 'completed':
        return 'text-green-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-secondary';
    }
  };

  const getStatusText = () => {
    switch (variant) {
      case 'completed':
        return 'Draw Completed';
      case 'failed':
        return 'Draw Failed';
      default:
        return 'Draw Pending';
    }
  };

  return (
    <div className={`bg-surface rounded-lg p-4 shadow-card ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <h3 className={`text-sm font-medium ${getStatusColor()}`}>
            {getStatusText()}
          </h3>
        </div>
        {status.transactionHash && (
          <button className="text-primary hover:text-primary/80 transition-colors duration-200">
            <ExternalLink className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Details */}
      <div className="space-y-2 text-sm">
        {status.randomSeed && (
          <div className="flex justify-between">
            <span className="text-textSecondary">Random Seed:</span>
            <span className="font-mono text-textPrimary text-xs">
              {status.randomSeed.slice(0, 10)}...
            </span>
          </div>
        )}
        
        {status.timestamp && (
          <div className="flex justify-between">
            <span className="text-textSecondary">Timestamp:</span>
            <span className="text-textPrimary">
              {new Date(status.timestamp).toLocaleTimeString()}
            </span>
          </div>
        )}
        
        {status.transactionHash && (
          <div className="flex justify-between">
            <span className="text-textSecondary">Tx Hash:</span>
            <span className="font-mono text-primary text-xs">
              {status.transactionHash.slice(0, 10)}...
            </span>
          </div>
        )}
      </div>

      {/* Progress indicator for pending */}
      {variant === 'pending' && (
        <div className="mt-3">
          <div className="w-full bg-bg/50 rounded-full h-1">
            <div className="bg-secondary h-1 rounded-full animate-pulse w-2/3" />
          </div>
        </div>
      )}
    </div>
  );
}
