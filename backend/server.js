import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ethers } from 'ethers';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(express.json());

// Initialize Web3 provider
let provider;
let contract;
let contractAddress = process.env.CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000';

// Initialize provider (use localhost for development, or configure for mainnet/testnet)
try {
  if (process.env.RPC_URL) {
    provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
  } else {
    // Default to localhost for development
    provider = new ethers.JsonRpcProvider('http://localhost:8545');
  }
} catch (error) {
  console.warn('Could not connect to blockchain provider. Running in simulation mode.');
  provider = null;
}

// Load contract ABI
let contractABI = [];
try {
  // Try to load from Hardhat artifacts first
  const artifactPath = path.join(__dirname, 'artifacts', 'contracts', 'RentalAgreement.sol', 'RentalAgreement.json');
  if (fs.existsSync(artifactPath)) {
    const artifact = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));
    contractABI = artifact.abi;
    console.log('✅ Loaded contract ABI from artifacts');
  } else {
    // Fallback to manual ABI if artifacts don't exist
    console.log('⚠️  Artifacts not found, using manual ABI');
    contractABI = [
      "function createAgreement(address _student, address _landlord, uint256 _monthlyRent, uint256 _deposit, uint256 _startDate, uint256 _duration, string memory _propertyAddress, string memory _terms) external returns (uint256)",
      "function payDeposit(uint256 _agreementId) external payable",
      "function activateAgreement(uint256 _agreementId) external",
      "function payRent(uint256 _agreementId) external payable",
      "function returnDeposit(uint256 _agreementId) external",
      "function cancelAgreement(uint256 _agreementId) external",
      "function completeAgreement(uint256 _agreementId) external",
      "function getAgreement(uint256 _agreementId) external view returns (uint256, address, address, uint256, uint256, uint256, uint256, uint256, uint8, bool, bool, string memory, string memory, uint256, uint256)",
      "function getPayments(uint256 _agreementId) external view returns (tuple(uint256 agreementId, uint256 amount, uint256 timestamp, bool paid)[])",
      "function getStudentAgreements(address _student) external view returns (uint256[])",
      "function getLandlordAgreements(address _landlord) external view returns (uint256[])",
      "function getContractBalance() external view returns (uint256)",
      "event AgreementCreated(uint256 indexed agreementId, address indexed student, address indexed landlord, uint256 monthlyRent, uint256 deposit)",
      "event DepositPaid(uint256 indexed agreementId, address indexed payer, uint256 amount)",
      "event RentPaid(uint256 indexed agreementId, uint256 paymentIndex, uint256 amount, uint256 timestamp)",
      "event AgreementStatusChanged(uint256 indexed agreementId, uint8 oldStatus, uint8 newStatus)"
    ];
  }
} catch (error) {
  console.warn('Could not load contract ABI. Running in simulation mode.');
  console.warn('Error:', error.message);
}

// Initialize contract if provider is available
if (provider && contractAddress !== '0x0000000000000000000000000000000000000000') {
  try {
    contract = new ethers.Contract(contractAddress, contractABI, provider);
    console.log('Smart contract initialized at:', contractAddress);
  } catch (error) {
    console.warn('Could not initialize contract. Running in simulation mode.');
    contract = null;
  }
}

// In-memory storage for simulation mode
let agreements = [];
let payments = [];
let agreementCounter = 0;

// Helper function to convert wei to USDC (6 decimals)
function weiToUSDC(wei) {
  return ethers.formatUnits(wei, 6);
}

// Helper function to convert USDC to wei (6 decimals)
function usdcToWei(usdc) {
  return ethers.parseUnits(usdc.toString(), 6);
}

// Helper function to get agreement status name
function getStatusName(status) {
  const statuses = ['Pending', 'Active', 'Completed', 'Cancelled', 'Disputed'];
  return statuses[status] || 'Unknown';
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    contractConnected: contract !== null,
    contractAddress: contractAddress 
  });
});

// Get contract info
app.get('/api/contract/info', async (req, res) => {
  try {
    if (contract) {
      const balance = await contract.getContractBalance();
      res.json({
        address: contractAddress,
        balance: weiToUSDC(balance),
        connected: true
      });
    } else {
      res.json({
        address: contractAddress,
        balance: '0',
        connected: false,
        mode: 'simulation'
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create agreement
app.post('/api/agreements', async (req, res) => {
  try {
    const { student, landlord, monthlyRent, deposit, startDate, duration, propertyAddress, terms, userAddress, privateKey } = req.body;

    if (!student || !landlord || !monthlyRent || !startDate || !duration || !propertyAddress) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    if (contract && userAddress && privateKey) {
      // Real blockchain transaction
      const wallet = new ethers.Wallet(privateKey, provider);
      const contractWithSigner = contract.connect(wallet);
      
      const startTimestamp = Math.floor(new Date(startDate).getTime() / 1000);
      const monthlyRentWei = usdcToWei(monthlyRent);
      const depositWei = usdcToWei(deposit || 0);

      const tx = await contractWithSigner.createAgreement(
        student,
        landlord,
        monthlyRentWei,
        depositWei,
        startTimestamp,
        duration,
        propertyAddress,
        terms || ''
      );

      const receipt = await tx.wait();
      const agreementId = receipt.logs[0].args[0].toString();

      res.json({
        success: true,
        agreementId,
        transactionHash: receipt.hash
      });
    } else {
      // Simulation mode
      agreementCounter++;
      const startTimestamp = Math.floor(new Date(startDate).getTime() / 1000);
      const endTimestamp = startTimestamp + (duration * 30 * 24 * 60 * 60);

      const agreement = {
        id: agreementCounter,
        student,
        landlord,
        monthlyRent: parseFloat(monthlyRent),
        deposit: parseFloat(deposit || 0),
        startDate: startTimestamp,
        endDate: endTimestamp,
        duration,
        status: 'Pending',
        depositPaid: false,
        depositReturned: false,
        propertyAddress,
        terms: terms || '',
        createdAt: Math.floor(Date.now() / 1000),
        lastPaymentDate: 0
      };

      agreements.push(agreement);

      res.json({
        success: true,
        agreementId: agreementCounter,
        agreement,
        mode: 'simulation'
      });
    }
  } catch (error) {
    console.error('Error creating agreement:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get agreement by ID
app.get('/api/agreements/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (contract) {
      const agreementData = await contract.getAgreement(id);
      const agreement = {
        id: agreementData[0].toString(),
        student: agreementData[1],
        landlord: agreementData[2],
        monthlyRent: weiToUSDC(agreementData[3]),
        deposit: weiToUSDC(agreementData[4]),
        startDate: agreementData[5].toString(),
        endDate: agreementData[6].toString(),
        duration: agreementData[7].toString(),
        status: getStatusName(agreementData[8]),
        depositPaid: agreementData[9],
        depositReturned: agreementData[10],
        propertyAddress: agreementData[11],
        terms: agreementData[12],
        createdAt: agreementData[13].toString(),
        lastPaymentDate: agreementData[14].toString()
      };
      res.json(agreement);
    } else {
      const agreement = agreements.find(a => a.id === id);
      if (!agreement) {
        return res.status(404).json({ error: 'Agreement not found' });
      }
      res.json(agreement);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get agreements for user
app.get('/api/agreements/user/:address', async (req, res) => {
  try {
    const address = req.params.address.toLowerCase();

    if (contract) {
      const studentIds = await contract.getStudentAgreements(address);
      const landlordIds = await contract.getLandlordAgreements(address);
      const allIds = [...new Set([...studentIds, ...landlordIds])];

      const agreementPromises = allIds.map(id => contract.getAgreement(id));
      const agreementDataArray = await Promise.all(agreementPromises);

      const agreementsList = agreementDataArray.map((data, index) => ({
        id: data[0].toString(),
        student: data[1],
        landlord: data[2],
        monthlyRent: weiToUSDC(data[3]),
        deposit: weiToUSDC(data[4]),
        startDate: data[5].toString(),
        endDate: data[6].toString(),
        duration: data[7].toString(),
        status: getStatusName(data[8]),
        depositPaid: data[9],
        depositReturned: data[10],
        propertyAddress: data[11],
        terms: data[12],
        createdAt: data[13].toString(),
        lastPaymentDate: data[14].toString()
      }));

      res.json(agreementsList);
    } else {
      const userAgreements = agreements.filter(
        a => a.student.toLowerCase() === address || a.landlord.toLowerCase() === address
      );
      res.json(userAgreements);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Pay deposit
app.post('/api/agreements/:id/deposit', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { userAddress, privateKey } = req.body;

    if (!userAddress || !privateKey) {
      return res.status(400).json({ error: 'User address and private key required' });
    }

    if (contract) {
      const wallet = new ethers.Wallet(privateKey, provider);
      const contractWithSigner = contract.connect(wallet);
      const agreement = await contract.getAgreement(id);
      const depositWei = agreement[4]; // deposit amount

      const tx = await contractWithSigner.payDeposit(id, { value: depositWei });
      const receipt = await tx.wait();

      res.json({
        success: true,
        transactionHash: receipt.hash
      });
    } else {
      const agreement = agreements.find(a => a.id === id);
      if (!agreement) {
        return res.status(404).json({ error: 'Agreement not found' });
      }
      if (agreement.student.toLowerCase() !== userAddress.toLowerCase()) {
        return res.status(403).json({ error: 'Only student can pay deposit' });
      }
      agreement.depositPaid = true;
      res.json({ success: true, mode: 'simulation' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Activate agreement
app.post('/api/agreements/:id/activate', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { userAddress, privateKey } = req.body;

    if (contract && userAddress && privateKey) {
      const wallet = new ethers.Wallet(privateKey, provider);
      const contractWithSigner = contract.connect(wallet);
      const tx = await contractWithSigner.activateAgreement(id);
      const receipt = await tx.wait();

      res.json({
        success: true,
        transactionHash: receipt.hash
      });
    } else {
      const agreement = agreements.find(a => a.id === id);
      if (!agreement) {
        return res.status(404).json({ error: 'Agreement not found' });
      }
      agreement.status = 'Active';
      res.json({ success: true, mode: 'simulation' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Pay rent
app.post('/api/agreements/:id/rent', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { userAddress, privateKey } = req.body;

    if (!userAddress || !privateKey) {
      return res.status(400).json({ error: 'User address and private key required' });
    }

    if (contract) {
      const wallet = new ethers.Wallet(privateKey, provider);
      const contractWithSigner = contract.connect(wallet);
      const agreement = await contract.getAgreement(id);
      const rentWei = agreement[3]; // monthlyRent

      const tx = await contractWithSigner.payRent(id, { value: rentWei });
      const receipt = await tx.wait();

      res.json({
        success: true,
        transactionHash: receipt.hash
      });
    } else {
      const agreement = agreements.find(a => a.id === id);
      if (!agreement) {
        return res.status(404).json({ error: 'Agreement not found' });
      }
      if (agreement.student.toLowerCase() !== userAddress.toLowerCase()) {
        return res.status(403).json({ error: 'Only student can pay rent' });
      }
      
      payments.push({
        agreementId: id,
        amount: agreement.monthlyRent,
        timestamp: Math.floor(Date.now() / 1000),
        paid: true
      });
      agreement.lastPaymentDate = Math.floor(Date.now() / 1000);
      
      res.json({ success: true, mode: 'simulation' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get payments for agreement
app.get('/api/agreements/:id/payments', async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    if (contract) {
      const paymentData = await contract.getPayments(id);
      const paymentsList = paymentData.map(p => ({
        agreementId: p.agreementId.toString(),
        amount: weiToUSDC(p.amount),
        timestamp: p.timestamp.toString(),
        paid: p.paid
      }));
      res.json(paymentsList);
    } else {
      const agreementPayments = payments.filter(p => p.agreementId === id);
      res.json(agreementPayments);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Cancel agreement
app.post('/api/agreements/:id/cancel', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { userAddress, privateKey } = req.body;

    if (contract && userAddress && privateKey) {
      const wallet = new ethers.Wallet(privateKey, provider);
      const contractWithSigner = contract.connect(wallet);
      const tx = await contractWithSigner.cancelAgreement(id);
      const receipt = await tx.wait();

      res.json({
        success: true,
        transactionHash: receipt.hash
      });
    } else {
      const agreement = agreements.find(a => a.id === id);
      if (!agreement) {
        return res.status(404).json({ error: 'Agreement not found' });
      }
      agreement.status = 'Cancelled';
      res.json({ success: true, mode: 'simulation' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete agreement
app.post('/api/agreements/:id/complete', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { userAddress, privateKey } = req.body;

    if (contract && userAddress && privateKey) {
      const wallet = new ethers.Wallet(privateKey, provider);
      const contractWithSigner = contract.connect(wallet);
      const tx = await contractWithSigner.completeAgreement(id);
      const receipt = await tx.wait();

      res.json({
        success: true,
        transactionHash: receipt.hash
      });
    } else {
      const agreement = agreements.find(a => a.id === id);
      if (!agreement) {
        return res.status(404).json({ error: 'Agreement not found' });
      }
      agreement.status = 'Completed';
      res.json({ success: true, mode: 'simulation' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 StaySafe Backend API running on port ${PORT}`);
  console.log(`📝 Contract address: ${contractAddress}`);
  console.log(`🔗 Contract connected: ${contract !== null}`);
  if (!contract) {
    console.log('⚠️  Running in simulation mode');
  }
});

