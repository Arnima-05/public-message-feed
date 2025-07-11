const express = require('express');
const { body } = require('express-validator');
const { authenticateToken } = require('../middleware/authMiddleware');
const {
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
  getBlockchainExplorer,
  getInMemoryBlockchain
} = require('../controllers/messageController');

const router = express.Router();

// Validation middleware
const messageValidation = [
  body('content')
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage('Message content must be between 1 and 1000 characters')
];

// Public feed route (no authentication)
router.get('/public', getPublicMessages);

// All other routes require authentication
router.use(authenticateToken);

// Message CRUD operations
router.post('/', messageValidation, createMessage);
router.get('/', getAllMessages);
router.get('/my', getMyMessages);
router.get('/user/:userId', getMessagesByUserId);
router.get('/:id', getMessageById);
router.put('/:id', messageValidation, updateMessage);
router.delete('/:id', deleteMessage);

// Blockchain routes
router.get('/blockchain/verify', verifyBlockchain);
router.get('/blockchain/stats', getBlockchainStats);

// Blockchain explorer route
router.get('/blockchain/explorer', getBlockchainExplorer);
// In-memory blockchain explorer route
router.get('/blockchain/in-memory', getInMemoryBlockchain);

module.exports = router;
