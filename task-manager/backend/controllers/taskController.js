const pool = require('../config/database');

const taskController = {
  // Get all tasks (with optional filtering)
  getAllTasks: async (req, res, next) => {
    try {
      const { status } = req.query;
      const userId = req.user.userId;

      let query = 'SELECT * FROM tasks WHERE user_id = $1';
      const params = [userId];

      if (status) {
        query += ' AND status = $2';
        params.push(status);
      }

      query += ' ORDER BY created_at DESC';

      const result = await pool.query(query, params);

      res.json({
        success: true,
        count: result.rows.length,
        data: result.rows
      });
    } catch (error) {
      next(error);
    }
  },

  // Get single task by ID
  getTaskById: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.userId;

      const result = await pool.query(
        'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
        [id, userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Task not found'
        });
      }

      res.json({
        success: true,
        data: result.rows[0]
      });
    } catch (error) {
      next(error);
    }
  },

  // Create new task
  createTask: async (req, res, next) => {
    try {
      const { title, description, status = 'pending' } = req.body;
      const userId = req.user.userId;

      const result = await pool.query(
        `INSERT INTO tasks (title, description, status, user_id) 
         VALUES ($1, $2, $3, $4) 
         RETURNING *`,
        [title, description, status, userId]
      );

      res.status(201).json({
        success: true,
        message: 'Task created successfully',
        data: result.rows[0]
      });
    } catch (error) {
      next(error);
    }
  },

  // Update task
  updateTask: async (req, res, next) => {
    try {
      const { id } = req.params;
      const { title, description, status } = req.body;
      const userId = req.user.userId;

      // Check if task exists and belongs to user
      const checkResult = await pool.query(
        'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
        [id, userId]
      );

      if (checkResult.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Task not found'
        });
      }

      // Build dynamic update query
      const updates = [];
      const values = [];
      let paramCount = 1;

      if (title !== undefined) {
        updates.push(`title = $${paramCount}`);
        values.push(title);
        paramCount++;
      }

      if (description !== undefined) {
        updates.push(`description = $${paramCount}`);
        values.push(description);
        paramCount++;
      }

      if (status !== undefined) {
        updates.push(`status = $${paramCount}`);
        values.push(status);
        paramCount++;
      }

      updates.push(`updated_at = CURRENT_TIMESTAMP`);
      values.push(id, userId);

      const query = `
        UPDATE tasks 
        SET ${updates.join(', ')} 
        WHERE id = $${paramCount} AND user_id = $${paramCount + 1}
        RETURNING *
      `;

      const result = await pool.query(query, values);

      res.json({
        success: true,
        message: 'Task updated successfully',
        data: result.rows[0]
      });
    } catch (error) {
      next(error);
    }
  },

  // Delete task
  deleteTask: async (req, res, next) => {
    try {
      const { id } = req.params;
      const userId = req.user.userId;

      const result = await pool.query(
        'DELETE FROM tasks WHERE id = $1 AND user_id = $2 RETURNING *',
        [id, userId]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: 'Task not found'
        });
      }

      res.json({
        success: true,
        message: 'Task deleted successfully',
        data: result.rows[0]
      });
    } catch (error) {
      next(error);
    }
  },

  // Get task statistics
  getTaskStats: async (req, res, next) => {
    try {
      const userId = req.user.userId;

      const result = await pool.query(
        `SELECT 
          COUNT(*) as total,
          COUNT(*) FILTER (WHERE status = 'pending') as pending,
          COUNT(*) FILTER (WHERE status = 'in-progress') as in_progress,
          COUNT(*) FILTER (WHERE status = 'completed') as completed
         FROM tasks 
         WHERE user_id = $1`,
        [userId]
      );

      res.json({
        success: true,
        data: result.rows[0]
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = taskController;
