import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Pool, Syndicate } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatAddress(address: string): string {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function formatTokenAmount(amount: number): string {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M`;
  }
  if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K`;
  }
  return amount.toString();
}

export function formatTimeAgo(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return 'Just now';
}

export function generateMockData() {
  const mockPools: Pool[] = [
    {
      poolId: '1',
      creatorWallet: '0x1234...5678',
      betDescription: 'ETH Price Above $4000 by Friday',
      capacity: 10,
      currentTotalStake: 2500,
      status: 'active',
      minStake: 100,
      maxStake: 1000,
      drawTimestamp: Date.now() + 86400000 * 2,
    },
    {
      poolId: '2',
      creatorWallet: '0x9876...5432',
      betDescription: 'Base Network TVL Reaches $2B',
      capacity: 20,
      currentTotalStake: 5000,
      status: 'active',
      minStake: 50,
      maxStake: 500,
      drawTimestamp: Date.now() + 86400000 * 7,
    },
    {
      poolId: '3',
      creatorWallet: '0xabcd...efgh',
      betDescription: 'Bitcoin Dominance Below 50%',
      capacity: 15,
      currentTotalStake: 3750,
      status: 'completed',
      drawResult: 'Won',
      winningParticipants: ['0x1111...2222', '0x3333...4444'],
      minStake: 200,
      maxStake: 800,
    },
  ];

  const mockSyndicates: Syndicate[] = [
    {
      syndicateId: '1',
      leaderWallet: '0x1234...5678',
      name: 'DeFi Bulls',
      description: 'Focused on DeFi protocol bets',
      memberWallets: ['0x1111...2222', '0x3333...4444', '0x5555...6666'],
      rules: 'Minimum 500 tokens to join',
      totalPools: 12,
      successRate: 75,
    },
    {
      syndicateId: '2',
      leaderWallet: '0x9876...5432',
      name: 'Base Builders',
      description: 'Base ecosystem growth bets',
      memberWallets: ['0x7777...8888', '0x9999...aaaa'],
      rules: 'Focus on Base network metrics',
      totalPools: 8,
      successRate: 62,
    },
  ];

  return { mockPools, mockSyndicates };
}
