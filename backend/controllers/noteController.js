const NoteModel = require('../models/noteModel');

exports.getAllNotes = async (req, res) => {
    try {
        const notes = await NoteModel.getAll();
        res.json(notes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getNoteById = async (req, res) => {
    try {
        const note = await NoteModel.getById(req.params.id);
        if (!note) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
        res.json(note);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.createNote = async (req, res) => {
    const { judul, isi } = req.body;
    if (!judul || !isi) return res.status(400).json({ message: 'Judul dan isi harus diisi' });
    try {
        const id = await NoteModel.create(judul, isi);
        res.status(201).json({ id, judul, isi, tanggal_dibuat: new Date() });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.updateNote = async (req, res) => {
    const { judul, isi } = req.body;
    if (!judul || !isi) return res.status(400).json({ message: 'Judul dan isi harus diisi' });
    try {
        const affected = await NoteModel.update(req.params.id, judul, isi);
        if (affected === 0) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
        res.json({ message: 'Catatan berhasil diupdate' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.deleteNote = async (req, res) => {
    try {
        const affected = await NoteModel.delete(req.params.id);
        if (affected === 0) return res.status(404).json({ message: 'Catatan tidak ditemukan' });
        res.json({ message: 'Catatan berhasil dihapus' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};