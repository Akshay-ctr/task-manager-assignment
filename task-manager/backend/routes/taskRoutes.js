const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const authMiddleware = require('../middleware/auth');
const { taskValidation } = require('../middleware/validation');

// All task routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /api/tasks
 * @desc    Get all tasks (with optional status filter)
 * @query   status - Filter by task status (pending, in-progress, completed)
 * @access  Private
 */
router.get('/', taskValidation.filter, taskController.getAllTasks);

/**
 * @route   GET /api/tasks/stats
 * @desc    Get task statistics
 * @access  Private
 */
router.get('/stats', taskController.getTaskStats);

/**
 * @route   GET /api/tasks/:id
 * @desc    Get single task by ID
 * @access  Private
 */
router.get('/:id', taskValidation.getId, taskController.getTaskById);

/**
 * @route   POST /api/tasks
 * @desc    Create new task
 * @access  Private
 */
router.post('/', taskValidation.create, taskController.createTask);

/**
 * @route   PUT /api/tasks/:id
 * @desc    Update task
 * @access  Private
 */
router.put('/:id', taskValidation.update, taskController.updateTask);

/**
 * @route   DELETE /api/tasks/:id
 * @desc    Delete task
 * @access  Private
 */
router.delete('/:id', taskValidation.getId, taskController.deleteTask);

module.exports = router;
