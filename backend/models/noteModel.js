const db = require('../config/db');

class NoteModel {
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM notes ORDER BY tanggal_dibuat DESC');
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.query('SELECT * FROM notes WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(judul, isi) {
        const [result] = await db.query('INSERT INTO notes (judul, isi) VALUES (?, ?)', [judul, isi]);
        return result.insertId;
    }

    static async update(id, judul, isi) {
        const [result] = await db.query('UPDATE notes SET judul = ?, isi = ? WHERE id = ?', [judul, isi, id]);
        return result.affectedRows;
    }

    static async delete(id) {
        const [result] = await db.query('DELETE FROM notes WHERE id = ?', [id]);
        return result.affectedRows;
    }
}

module.exports = NoteModel;