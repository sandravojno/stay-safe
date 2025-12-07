# Paycek Integracija

Trenutno aplikacija koristi mock implementaciju Paycek walleta. Za produkcijsku integraciju:

## Koraci za integraciju

1. **Dobivanje Paycek SDK-a**
   - Kontaktirajte Paycek tim za pristup SDK-u
   - Instalirajte Paycek SDK: `npm install @paycek/sdk` (ili prema njihovim uputama)

2. **Ažuriranje WalletContext.jsx**
   - Zamijenite mock funkcije stvarnim Paycek API pozivima
   - Implementirajte povezivanje walleta preko Paycek SDK-a
   - Dodajte autentifikaciju i autorizaciju

3. **USDC Stablecoin**
   - Paycek podržava USDC stablecoin
   - Sve transakcije se izvršavaju u USDC-u
   - Konverzija u EUR se može izvršiti preko Paycek API-ja ili vanjskog servisa

## Mock implementacija

Trenutna mock implementacija omogućava:
- Povezivanje walleta (simulirano)
- Prikaz balansa (USDC i EUR)
- Konverziju između USDC i EUR (tečaj: 1 USDC ≈ 0.92 EUR)

## Produkcijska implementacija

Za produkciju, ažurirajte `src/context/WalletContext.jsx`:

```javascript
import { PaycekSDK } from '@paycek/sdk' // ili prema Paycek dokumentaciji

const connectWallet = async () => {
  const paycek = new PaycekSDK({
    apiKey: process.env.REACT_APP_PAYCEK_API_KEY,
    network: 'mainnet' // ili 'testnet'
  })
  
  await paycek.connect()
  setIsConnected(true)
  return true
}

const getBalance = async () => {
  const balance = await paycek.getBalance('USDC')
  const eurBalance = await paycek.convertToEUR(balance)
  return { usdc: balance, eur: eurBalance }
}
```

## Besplatni programi za blockchain

Za blockchain integraciju recenzija, možete koristiti:

1. **Polygon** - Besplatna mreža za testiranje
2. **Sepolia Testnet** - Ethereum testnet
3. **Hardhat** - Lokalni blockchain za razvoj
4. **Alchemy** - Besplatni tier za blockchain API

## Smart Contract za recenzije

Preporučujemo kreiranje smart contracta za pohranu recenzija na blockchainu. Primjer strukture:

```solidity
contract StaySafeReviews {
    struct Review {
        uint256 userId;
        uint256 reviewerId;
        uint8 rating;
        string comment;
        uint256 timestamp;
    }
    
    mapping(uint256 => Review[]) public userReviews;
    
    function addReview(uint256 userId, uint8 rating, string memory comment) public {
        // Implementacija
    }
}
```

