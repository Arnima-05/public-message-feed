const { pool } = require('../config/db');
const Blockchain = require('../blockchain/blockchain');

// Shared blockchain instance
const blockchain = new Blockchain();

// Helper to format JS Date to MySQL DATETIME string
function toMySQLDatetime(date) {
  const d = new Date(date);
  return d.toISOString().slice(0, 19).replace('T', ' ');
}

class Message {
  static async create(messageData) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      console.log('🗄️ Starting database operations...');
      const { user_id, content } = messageData;
      
      // Insert message into database
      console.log('📥 Inserting message into database...');
      const [result] = await connection.execute(
        'INSERT INTO messages (user_id, content) VALUES (?, ?)',
        [user_id, content]
      );
      
      const messageId = result.insertId;
      console.log('✅ Message inserted with ID:', messageId);
      
      // Add to blockchain
      const now = new Date();
      console.log('⛏️ Adding to blockchain...');
      const block = blockchain.addBlock({
        message_id: messageId,
        content: content,
        user_id: user_id,
        timestamp: toMySQLDatetime(now)
      });
      console.log('✅ Block created:', { 
        hash: block.hash?.substring(0, 20) + '...', 
        nonce: block.nonce,
        previousHash: block.previousHash,
        fullBlock: JSON.stringify(block, null, 2)
      });
      
      // Update message with blockchain hash
      console.log('🔄 Updating message with blockchain hash...');
      await connection.execute(
        'UPDATE messages SET blockchain_hash = ? WHERE id = ?',
        [block.hash, messageId]
      );
      
      // Store blockchain data
      console.log('💾 Storing blockchain data...');
      try {
        await connection.execute(
          'INSERT INTO blockchain (message_id, hash, previous_hash, timestamp, nonce) VALUES (?, ?, ?, ?, ?)',
          [messageId, block.hash, block.previousHash, block.timestamp, block.nonce]
        );
        console.log('✅ Blockchain data stored successfully');
      } catch (dbError) {
        console.error('❌ Error storing blockchain data:', dbError);
        await connection.rollback();
        throw dbError;
      }
      
      await connection.commit();
      console.log('✅ All database operations completed');
      
      // Get the complete message with proper timestamps
      const [messageRows] = await pool.execute(
        'SELECT * FROM messages WHERE id = ?',
        [messageId]
      );
      const message = messageRows[0];
      return {
        id: message.id,
        user_id: message.user_id,
        content: message.content,
        blockchain_hash: message.blockchain_hash,
        created_at: message.created_at
      };
    } catch (error) {
      await connection.rollback();
      console.error('❌ Database operation failed:', error);
      throw error;
    } finally {
      connection.release();
    }
  }

  static async findById(id) {
    try {
      const [rows] = await pool.execute(`
        SELECT m.*, u.name as user_name, b.hash, b.previous_hash, b.timestamp as block_timestamp
        FROM messages m
        LEFT JOIN users u ON m.user_id = u.id
        LEFT JOIN blockchain b ON m.id = b.message_id
        WHERE m.id = ?
      `, [id]);
      
      return rows[0] || null;
    } catch (error) {
      throw error;
    }
  }

  static async findByUserId(userId) {
    try {
      const [rows] = await pool.execute(`
        SELECT m.*, u.name as user_name, b.hash, b.previous_hash, b.timestamp as block_timestamp
        FROM messages m
        LEFT JOIN users u ON m.user_id = u.id
        LEFT JOIN blockchain b ON m.id = b.message_id
        WHERE m.user_id = ?
        ORDER BY m.created_at DESC
      `, [userId]);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getAllMessages() {
    try {
      const [rows] = await pool.execute(`
        SELECT m.*, u.name as user_name, b.hash, b.previous_hash, b.timestamp as block_timestamp
        FROM messages m
        LEFT JOIN users u ON m.user_id = u.id
        LEFT JOIN blockchain b ON m.id = b.message_id
        ORDER BY m.created_at DESC
      `);
      
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async updateMessage(id, content, userId) {
    try {
      // Check if user owns the message
      const [rows] = await pool.execute(
        'SELECT * FROM messages WHERE id = ? AND user_id = ?',
        [id, userId]
      );
      
      if (rows.length === 0) {
        throw new Error('Message not found or unauthorized');
      }
      
      // Update message
      const [result] = await pool.execute(
        'UPDATE messages SET content = ? WHERE id = ?',
        [content, id]
      );
      
      if (result.affectedRows > 0) {
        // Create new blockchain entry for updated message
        const block = blockchain.addBlock({
          message_id: id,
          content: content,
          user_id: userId,
          timestamp: toMySQLDatetime(new Date()),
          action: 'update'
        });
        
        // Update blockchain hash
        await pool.execute(
          'UPDATE messages SET blockchain_hash = ? WHERE id = ?',
          [block.hash, id]
        );
        
        // Store new blockchain entry
        await pool.execute(
          'INSERT INTO blockchain (message_id, hash, previous_hash, timestamp, nonce) VALUES (?, ?, ?, ?, ?)',
          [id, block.hash, block.previousHash, block.timestamp, block.nonce]
        );
      }
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async deleteMessage(id, userId) {
    try {
      // Check if user owns the message
      const [rows] = await pool.execute(
        'SELECT * FROM messages WHERE id = ? AND user_id = ?',
        [id, userId]
      );
      
      if (rows.length === 0) {
        throw new Error('Message not found or unauthorized');
      }
      
      // Delete message (cascade will handle blockchain entries)
      const [result] = await pool.execute(
        'DELETE FROM messages WHERE id = ?',
        [id]
      );
      
      return result.affectedRows > 0;
    } catch (error) {
      throw error;
    }
  }

  static async verifyBlockchainIntegrity() {
    try {
      const [rows] = await pool.execute(`
        SELECT b.*, m.content, m.user_id
        FROM blockchain b
        LEFT JOIN messages m ON b.message_id = m.id
        ORDER BY b.timestamp ASC
      `);
      
      let isValid = true;
      let errors = [];
      
      for (let i = 0; i < rows.length; i++) {
        const block = rows[i];
        const blockData = {
          message_id: block.message_id,
          content: block.content,
          user_id: block.user_id,
          timestamp: block.timestamp,
          previousHash: block.previous_hash,
          nonce: block.nonce
        };
        
        const calculatedHash = blockchain.calculateHash(blockData);
        
        if (calculatedHash !== block.hash) {
          isValid = false;
          errors.push(`Block ${block.id}: Hash mismatch`);
        }
        
        if (i > 0 && block.previous_hash !== rows[i-1].hash) {
          isValid = false;
          errors.push(`Block ${block.id}: Previous hash mismatch`);
        }
      }
      
      return { isValid, errors };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Message;
