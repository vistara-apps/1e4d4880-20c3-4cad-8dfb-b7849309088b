'use client';

import { useState, useEffect } from 'react';
import { useOnchainKit } from '@coinbase/onchainkit';
import { AppShell } from '@/components/AppShell';
import { PoolCard } from '@/components/PoolCard';
import { SyndicateCard } from '@/components/SyndicateCard';
import { TokenBalanceDisplay } from '@/components/TokenBalanceDisplay';
import { QuickActions } from '@/components/QuickActions';
import { generateMockData } from '@/lib/utils';
import { Pool, Syndicate } from '@/lib/types';

export default function HomePage() {
  // const { context } = useMiniKit(); // TODO: Fix MiniKit context access
  const [pools, setPools] = useState<Pool[]>([]);
  const [syndicates, setSyndicates] = useState<Syndicate[]>([]);
  const [userBalance] = useState(12500);
  const [userReputation] = useState(850);

  useEffect(() => {
    const { mockPools, mockSyndicates } = generateMockData();
    setPools(mockPools);
    setSyndicates(mockSyndicates);
  }, []);

  const handleCreatePool = () => {
    // TODO: Implement pool creation
    console.log('Create pool clicked');
  };

  const handleJoinSyndicate = () => {
    // TODO: Implement syndicate joining
    console.log('Join syndicate clicked');
  };

  const handleOpenChat = () => {
    // TODO: Implement chat opening
    console.log('Open chat clicked');
  };

  const handleViewStats = () => {
    // TODO: Implement stats viewing
    console.log('View stats clicked');
  };

  const handlePoolClick = (pool: Pool) => {
    // TODO: Navigate to pool details
    console.log('Pool clicked:', pool.poolId);
  };

  const handleSyndicateClick = (syndicate: Syndicate) => {
    // TODO: Navigate to syndicate details
    console.log('Syndicate clicked:', syndicate.syndicateId);
  };

  return (
    <AppShell>
      <div className="px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-textPrimary">
            Welcome to SecureBet Connect
          </h2>
          <p className="text-textSecondary">
            Fair Draws, Private Bets. Connect your community on-chain.
          </p>
          {/* TODO: Add user greeting when MiniKit context is available */}
          {/* {context?.user?.displayName && (
            <p className="text-sm text-accent">
              Hello, {context.user.displayName}!
            </p>
          )} */}
        </div>

        {/* Token Balance */}
        <TokenBalanceDisplay 
          balance={userBalance} 
          reputationScore={userReputation}
        />

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-textPrimary">Quick Actions</h3>
          <QuickActions
            onCreatePool={handleCreatePool}
            onJoinSyndicate={handleJoinSyndicate}
            onOpenChat={handleOpenChat}
            onViewStats={handleViewStats}
          />
        </div>

        {/* Active Pools */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-textPrimary">Active Pools</h3>
            <span className="text-sm text-textSecondary">
              {pools.filter(p => p.status === 'active').length} active
            </span>
          </div>
          <div className="space-y-3">
            {pools
              .filter(pool => pool.status === 'active')
              .map((pool) => (
                <PoolCard
                  key={pool.poolId}
                  pool={pool}
                  variant="active"
                  onClick={() => handlePoolClick(pool)}
                />
              ))}
          </div>
        </div>

        {/* Top Syndicates */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-textPrimary">Top Syndicates</h3>
            <span className="text-sm text-textSecondary">
              {syndicates.length} available
            </span>
          </div>
          <div className="space-y-3">
            {syndicates.map((syndicate) => (
              <SyndicateCard
                key={syndicate.syndicateId}
                syndicate={syndicate}
                onClick={() => handleSyndicateClick(syndicate)}
              />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-textPrimary">Recent Activity</h3>
          <div className="space-y-3">
            {pools
              .filter(pool => pool.status === 'completed')
              .slice(0, 2)
              .map((pool) => (
                <PoolCard
                  key={pool.poolId}
                  pool={pool}
                  variant="completed"
                  onClick={() => handlePoolClick(pool)}
                />
              ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
