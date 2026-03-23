const db = require('../database/connection');

// We use plain understandable SQL commands here!

exports.getAll = async () => {
    // This looks array destructuring -> [results, fields] = await ...
    const [results] = await db.query('SELECT * FROM tasks');
    return results; // Return the entire list
};

exports.getById = async (id) => {
    const [results] = await db.query('SELECT * FROM tasks WHERE id = ?', [id]);
    return results[0]; // Just return the first matched item
};

exports.create = async (title, description) => {
    // The question marks (?) prevent SQL injection hacks safely!
    const sql = 'INSERT INTO tasks (title, description) VALUES (?, ?)';
    const [results] = await db.query(sql, [title, description]);
    return results.insertId; // returns new ID created
};

exports.update = async (id, title, status) => {
    const sql = 'UPDATE tasks SET title = ?, status = ? WHERE id = ?';
    await db.query(sql, [title, status, id]);
};

exports.delete = async (id) => {
    const sql = 'DELETE FROM tasks WHERE id = ?';
    await db.query(sql, [id]);
};
