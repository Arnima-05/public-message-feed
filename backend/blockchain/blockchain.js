const crypto = require('crypto');

class Blockchain {
  constructor() {
    this.chain = [];
    this.difficulty = 1; // Number of leading zeros required (reduced for faster mining)
    this.pendingTransactions = [];
  }

  // Calculate hash for a block
  calculateHash(blockData) {
    const dataString = JSON.stringify(blockData);
    return crypto.createHash('sha256').update(dataString).toString('hex');
  }

  // Get the latest block
  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  // Mine a new block
  mineBlock(blockData) {
    let nonce = 0;
    let hash = '';
    const target = '0'.repeat(this.difficulty);

    // For development, limit mining attempts to prevent long delays
    const maxAttempts = 1000;
    
    do {
      nonce++;
      const dataToHash = {
        ...blockData,
        nonce: nonce,
        previousHash: this.getLatestBlock() ? this.getLatestBlock().hash : '0'
      };
      hash = this.calculateHash(dataToHash);
      
      // Break if we've tried too many times (for development)
      if (nonce > maxAttempts) {
        console.warn('Mining timeout reached, using current hash');
        break;
      }
    } while (hash.substring(0, this.difficulty) !== target);

    return {
      ...blockData,
      nonce: nonce,
      previousHash: this.getLatestBlock() ? this.getLatestBlock().hash : '0',
      hash: hash,
      timestamp: blockData.timestamp || new Date().toISOString()
    };
  }

  // Add a new block to the chain
  addBlock(blockData) {
    const block = this.mineBlock(blockData);
    this.chain.push(block);
    return block;
  }

  // Verify the blockchain integrity
  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      // Verify current block's hash
      const calculatedHash = this.calculateHash({
        ...currentBlock,
        hash: undefined
      });

      if (currentBlock.hash !== calculatedHash) {
        return false;
      }

      // Verify previous hash reference
      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    return true;
  }

  // Get blockchain statistics
  getStats() {
    return {
      totalBlocks: this.chain.length,
      difficulty: this.difficulty,
      isValid: this.isChainValid(),
      lastBlockHash: this.getLatestBlock() ? this.getLatestBlock().hash : null
    };
  }

  // Get all blocks
  getAllBlocks() {
    return this.chain;
  }

  // Get block by hash
  getBlockByHash(hash) {
    return this.chain.find(block => block.hash === hash);
  }

  // Get blocks by user ID
  getBlocksByUserId(userId) {
    return this.chain.filter(block => block.user_id === userId);
  }

  // Get recent blocks (last N blocks)
  getRecentBlocks(count = 10) {
    return this.chain.slice(-count);
  }

  // Calculate total transactions
  getTotalTransactions() {
    return this.chain.length;
  }

  // Get blockchain as JSON
  toJSON() {
    return {
      chain: this.chain,
      difficulty: this.difficulty,
      stats: this.getStats()
    };
  }

  // Load blockchain from JSON
  fromJSON(data) {
    this.chain = data.chain || [];
    this.difficulty = data.difficulty || 1;
  }

  // Create genesis block
  createGenesisBlock() {
    const genesisBlock = {
      message_id: 0,
      content: 'Genesis Block',
      user_id: 0,
      timestamp: new Date().toISOString(),
      previousHash: '0',
      nonce: 0,
      hash: this.calculateHash({
        message_id: 0,
        content: 'Genesis Block',
        user_id: 0,
        timestamp: new Date().toISOString(),
        previousHash: '0',
        nonce: 0
      })
    };

    this.chain = [genesisBlock];
    return genesisBlock;
  }

  // Reset blockchain
  reset() {
    this.chain = [];
    this.pendingTransactions = [];
    this.createGenesisBlock();
  }
}

module.exports = Blockchain;
