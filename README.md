# SecureBet Connect

A Base MiniApp for crypto-native bettors and communities to engage in provably fair, on-chain draws and coordinated, encrypted betting.

## Features

- **On-Chain Verifiable Draws**: Utilizes smart contracts and Chainlink VRF for transparent, provably fair outcomes
- **Encrypted Community Chat**: End-to-end encrypted messaging for betting coordination
- **Pooled Bets & Syndicates**: Create and join collective betting pools
- **Tokenized Rewards & Reputation**: Platform-specific tokens and reputation system

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base Network
- **Wallet Integration**: MiniKit + OnchainKit
- **Styling**: Tailwind CSS
- **TypeScript**: Full type safety

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.local.example .env.local
   ```
   Add your MiniKit and OnchainKit API keys.

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in Base App**:
   Navigate to `http://localhost:3000` in your Base App or compatible Farcaster client.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Home page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles
├── components/            # Reusable UI components
│   ├── AppShell.tsx       # Main app container
│   ├── PoolCard.tsx       # Betting pool display
│   ├── SyndicateCard.tsx  # Syndicate display
│   └── ...
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript interfaces
│   └── utils.ts           # Helper functions
└── public/                # Static assets
```

## Core Components

### Data Models

- **User**: Wallet address, username, reputation score, token balance
- **Pool**: Betting pools with capacity, stakes, and draw results
- **Syndicate**: Group betting organizations with leaders and members
- **Chat**: Encrypted messaging for coordination

### Key Features

1. **Pool Management**: Create and join betting pools with configurable parameters
2. **Syndicate System**: Form and manage betting groups with shared strategies
3. **Encrypted Chat**: Secure communication for betting coordination
4. **On-Chain Draws**: Verifiable random outcomes using Chainlink VRF
5. **Token Economy**: SBC tokens for participation and rewards

## Development

### Adding New Features

1. Define types in `lib/types.ts`
2. Create components in `components/`
3. Add pages in `app/`
4. Update mock data in `lib/utils.ts`

### Styling Guidelines

- Use Tailwind CSS with custom design tokens
- Follow mobile-first responsive design
- Maintain dark theme consistency
- Use animation classes for smooth transitions

## Deployment

The app is designed to run as a Base MiniApp within the Base ecosystem. Ensure proper configuration of:

- MiniKit provider with Base chain
- OnchainKit integration for wallet functionality
- Proper manifest configuration for Base App discovery

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
