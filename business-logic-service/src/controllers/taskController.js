const Task = require('../models/taskModel');

// GET /tasks
exports.getTasks = async (req, res) => {
    try {
        const data = await Task.getAll();
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Something went wrong in the DB" });
    }
};

// GET /tasks/:id
exports.getTaskById = async (req, res) => {
    try {
        const id = req.params.id; // GET the ID from the URL
        const data = await Task.getById(id);
        
        if (!data) {
            return res.status(404).json({ error: "No task found with that ID" });
        }
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
};

// POST /tasks
exports.createTask = async (req, res) => {
    try {
        const title = req.body.title;
        const description = req.body.description;
        
        const newId = await Task.create(title, description);
        res.status(201).json({ id: newId, title: title, description: description });
        
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
};

// PUT /tasks/:id
exports.updateTask = async (req, res) => {
    try {
        const id = req.params.id;
        const title = req.body.title;
        const status = req.body.status;
        
        await Task.update(id, title, status);
        res.json({ message: "Task updated!" });
        
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
};

// DELETE /tasks/:id
exports.deleteTask = async (req, res) => {
    try {
        const id = req.params.id;
        await Task.delete(id);
        res.json({ message: "Task removed!" });
        
    } catch (err) {
        res.status(500).json({ error: "Database error" });
    }
};
