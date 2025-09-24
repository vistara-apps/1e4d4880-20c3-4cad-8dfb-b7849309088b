export interface User {
  walletAddress: string;
  username: string;
  profilePic?: string;
  reputationScore: number;
  tokenBalance: number;
}

export interface Bet {
  betId: string;
  poolId: string;
  participantWallet: string;
  stakeAmount: number;
  outcome?: string;
  drawTimestamp?: number;
}

export interface Pool {
  poolId: string;
  creatorWallet: string;
  betDescription: string;
  capacity: number;
  currentTotalStake: number;
  status: 'active' | 'completed' | 'pending';
  drawResult?: string;
  winningParticipants?: string[];
  drawTimestamp?: number;
  minStake: number;
  maxStake: number;
}

export interface Syndicate {
  syndicateId: string;
  leaderWallet: string;
  name: string;
  description: string;
  memberWallets: string[];
  rules: string;
  totalPools: number;
  successRate: number;
}

export interface Chat {
  chatId: string;
  type: '1:1' | 'group';
  participantWallets: string[];
  encryptedMessages: EncryptedMessage[];
  poolId?: string;
  syndicateId?: string;
}

export interface EncryptedMessage {
  messageId: string;
  senderWallet: string;
  encryptedContent: string;
  timestamp: number;
  messageType: 'text' | 'image' | 'system';
}

export interface DrawStatus {
  status: 'pending' | 'completed' | 'failed';
  transactionHash?: string;
  randomSeed?: string;
  timestamp?: number;
}

export type PoolCardVariant = 'active' | 'completed';
export type OnChainDrawStatusVariant = 'pending' | 'completed' | 'failed';
