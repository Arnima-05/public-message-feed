const Message = require('../models/Message');
const { validationResult } = require('express-validator');
const Blockchain = require('../blockchain/blockchain');

// Global blockchain instance
const blockchain = new Blockchain();

// In-memory blockchain
const inMemoryBlockchain = [];

const getBlockchainExplorer = (req, res) => {
  res.json({ success: true, data: { blockchain: blockchain.getAllBlocks() } });
};

// Create a new message
const createMessage = async (req, res) => {
  try {
    console.log('🚀 Starting message creation process...');
    
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation failed:', errors.array());
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { content } = req.body;
    const userId = req.user.id;
    console.log('📝 Attempting to create message:', { userId, content: content.substring(0, 50) + '...' });

    // Create message with blockchain integration (handled in Message model)
    console.log('💾 Creating message in database...');
    const message = await Message.create({
      user_id: userId,
      content: content
    });
    console.log('✅ Message created successfully:', { id: message.id, hash: message.blockchain_hash?.substring(0, 20) + '...' });

    res.status(201).json({
      success: true,
      message: 'Message created successfully',
      data: {
        message: {
          id: message.id,
          content: message.content,
          blockchain_hash: message.blockchain_hash,
          created_at: message.created_at
        }
      }
    });
  } catch (error) {
    console.error('❌ Create message error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get all messages
const getAllMessages = async (req, res) => {
  try {
    const messages = await Message.getAllMessages();
    
    res.json({
      success: true,
      data: {
        messages,
        count: messages.length
      }
    });
  } catch (error) {
    console.error('Get all messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get message by ID
const getMessageById = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await Message.findById(id);
    
    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      data: {
        message
      }
    });
  } catch (error) {
    console.error('Get message by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get messages by user ID
const getMessagesByUserId = async (req, res) => {
  try {
    const { userId } = req.params;
    const messages = await Message.findByUserId(userId);
    
    res.json({
      success: true,
      data: {
        messages,
        count: messages.length
      }
    });
  } catch (error) {
    console.error('Get messages by user ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get current user's messages
const getMyMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const messages = await Message.findByUserId(userId);
    
    res.json({
      success: true,
      data: {
        messages,
        count: messages.length
      }
    });
  } catch (error) {
    console.error('Get my messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Update message
const updateMessage = async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { content } = req.body;
    const userId = req.user.id;

    // Update message
    const updated = await Message.updateMessage(id, content, userId);
    
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Message not found or unauthorized'
      });
    }

    // Get updated message
    const message = await Message.findById(id);

    res.json({
      success: true,
      message: 'Message updated successfully',
      data: {
        message
      }
    });
  } catch (error) {
    console.error('Update message error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Delete message
const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Delete message
    const deleted = await Message.deleteMessage(id, userId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Message not found or unauthorized'
      });
    }

    res.json({
      success: true,
      message: 'Message deleted successfully'
    });
  } catch (error) {
    console.error('Delete message error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Verify blockchain integrity
const verifyBlockchain = async (req, res) => {
  try {
    const result = await Message.verifyBlockchainIntegrity();
    
    res.json({
      success: true,
      data: {
        isValid: result.isValid,
        errors: result.errors,
        message: result.isValid ? 'Blockchain integrity verified' : 'Blockchain integrity check failed'
      }
    });
  } catch (error) {
    console.error('Verify blockchain error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Get blockchain statistics
const getBlockchainStats = async (req, res) => {
  try {
    const { pool } = require('../config/db');
    
    // Get total blocks
    const [blockCount] = await pool.execute('SELECT COUNT(*) as count FROM blockchain');
    
    // Get total messages
    const [messageCount] = await pool.execute('SELECT COUNT(*) as count FROM messages');
    
    // Get latest block
    const [latestBlock] = await pool.execute(`
      SELECT * FROM blockchain 
      ORDER BY timestamp DESC 
      LIMIT 1
    `);
    
    // Get blockchain integrity status
    const integrityResult = await Message.verifyBlockchainIntegrity();

    res.json({
      success: true,
      data: {
        totalBlocks: blockCount[0].count,
        totalMessages: messageCount[0].count,
        latestBlock: latestBlock[0] || null,
        integrity: {
          isValid: integrityResult.isValid,
          errors: integrityResult.errors
        }
      }
    });
  } catch (error) {
    console.error('Get blockchain stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Public feed: get all messages with user info
const getPublicMessages = async (req, res) => {
  try {
    const messages = await Message.getAllMessages();
    // Map user info into a nested object for frontend compatibility
    const formatted = messages.map(msg => ({
      id: msg.id,
      content: msg.content,
      blockchain_hash: msg.blockchain_hash,
      created_at: msg.created_at,
      user: { name: msg.user_name || 'Unknown' }
    }));
    res.json({
      success: true,
      data: { messages: formatted }
    });
  } catch (error) {
    console.error('Get public messages error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
};

// Add this function to export the in-memory blockchain
const getInMemoryBlockchain = (req, res) => {
  res.json({ success: true, blockchain: inMemoryBlockchain });
};

module.exports = {
  createMessage,
  getAllMessages,
  getMessageById,
  getMessagesByUserId,
  getMyMessages,
  updateMessage,
  deleteMessage,
  verifyBlockchain,
  getBlockchainStats,
  getPublicMessages,
  getBlockchainExplorer, // export new controller
  getInMemoryBlockchain
};
