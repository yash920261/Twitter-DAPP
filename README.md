# Twitter Dapp

A decentralized Twitter-like application built on the Ethereum blockchain. Users can connect their wallets, create tweets, and like posts in a fully decentralized manner.

## 🚀 Features

- **Wallet Connection**: Connect with MetaMask or other Ethereum wallets
- **Tweet Creation**: Create and share tweets on the blockchain
- **Like System**: Like tweets from other users
- **Real-time Updates**: View all tweets sorted by newest first
- **Decentralized Storage**: All data stored on the Ethereum blockchain

## 🛠️ Technologies Used

- **Frontend**: HTML, CSS, JavaScript
- **Blockchain**: Ethereum
- **Smart Contracts**: Solidity
- **Web3 Integration**: web3.js
- **Wallet Integration**: MetaMask SDK

## 📁 Project Structure

```
Twiiter Dapp/
├── index.html          # Main HTML file
├── styles/
│   └── style.css       # CSS styling
├── src/
│   ├── twitter.js      # Main JavaScript logic
│   └── abi.js          # Smart contract ABI
├── images/             # Image assets
│   ├── download.png    # Profile picture
│   └── like-btn.svg    # Like button icon
├── contract.sol        # Smart contract source
├── .gitignore          # Git ignore file
└── README.md          # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm installed
- MetaMask browser extension
- Ethereum wallet with some test ETH (for testing)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "Twiiter Dapp"
```

2. Install dependencies:
```bash
npm install
```

3. Compile the smart contract:
```bash
# Using Hardhat or Truffle
npx hardhat compile
# or
truffle compile
```

4. Deploy the smart contract:
```bash
# Update contract address in src/twitter.js
# Deploy to your preferred network (local, testnet, mainnet)
```

### Running the Application

1. Open `index.html` in your browser
2. Connect your MetaMask wallet
3. Start creating and liking tweets!

## 📜 Smart Contract

The application uses a Solidity smart contract deployed on Ethereum. The contract handles:

- Tweet creation and storage
- Like functionality
- Tweet retrieval
- Timestamp management

**Contract Address**: `0xD26B865413F8A316890A2c7A19b515F0bD4c9E25`

## 🔧 Configuration

Update the following in `src/twitter.js`:

```javascript
const contractAddress = 'YOUR_CONTRACT_ADDRESS';
```

## 🎯 Usage

1. **Connect Wallet**: Click "Connect Wallet" button to connect your Ethereum wallet
2. **Create Tweet**: Type your message in the text area and click "Tweet"
3. **Like Tweets**: Click the like button on any tweet to like it
4. **View Tweets**: All tweets are displayed in real-time, sorted by newest first

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Ethereum blockchain for decentralized storage
- MetaMask for wallet integration
- web3.js for Ethereum JavaScript API

## 📞 Support

For support, email [your-email] or open an issue in the repository.

---
**Note**: This is a demonstration project for educational purposes. Always test thoroughly before deploying to mainnet.