const API_URL = 'http://localhost:5000/api/notes';

const notesList = document.getElementById('notes-list');
const judulInput = document.getElementById('judul');
const isiInput = document.getElementById('isi');
const simpanBtn = document.getElementById('simpanBtn');
const batalBtn = document.getElementById('batalBtn');
const editIdInput = document.getElementById('editId');

document.addEventListener('DOMContentLoaded', loadNotes);

simpanBtn.addEventListener('click', () => {
    const judul = judulInput.value.trim();
    const isi = isiInput.value.trim();
    const editId = editIdInput.value;

    if (!judul || !isi) {
        alert('Judul dan isi tidak boleh kosong, isi dulu yuk!');
        return;
    }

    if (editId) {
        updateNote(editId, judul, isi);
    } else {
        createNote(judul, isi);
    }
});

batalBtn.addEventListener('click', resetForm);

async function loadNotes() {
    try {
        const response = await fetch(API_URL);
        const notes = await response.json();
        displayNotes(notes);
    } catch (error) {
        console.error('Error loading notes:', error);
        alert('Gagal memuat catatan');
    }
}

function displayNotes(notes) {
    notesList.innerHTML = '';
    if (notes.length === 0) {
        notesList.innerHTML = '<p class="empty-msg">Belum ada catatan. buat catatan baru, yuk! (★ ω ★)</p>';
        return;
    }

    notes.forEach(note => {
        const noteDiv = document.createElement('div');
        noteDiv.className = 'note-item';
        noteDiv.innerHTML = `
            <div class="note-title">${escapeHtml(note.judul)}</div>
            <div class="note-content">${escapeHtml(note.isi)}</div>
            <div class="note-date">${new Date(note.tanggal_dibuat).toLocaleString()}</div>
            <div class="note-actions">
                <button class="edit-btn" data-id="${note.id}"><i class="fas fa-edit"></i> Edit</button>
                <button class="delete-btn" data-id="${note.id}"><i class="fas fa-trash-alt"></i> Hapus</button>
            </div>
        `;
        notesList.appendChild(noteDiv);
    });

    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => editNote(btn.dataset.id));
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteNote(btn.dataset.id));
    });
}

async function createNote(judul, isi) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul, isi })
        });
        if (response.ok) {
            resetForm();
            loadNotes();
        } else {
            const error = await response.json();
            alert('Gagal menyimpan: ' + error.message);
        }
    } catch (error) {
        console.error(error);
        alert('Terjadi kesalahan');
    }
}

async function updateNote(id, judul, isi) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ judul, isi })
        });
        if (response.ok) {
            resetForm();
            loadNotes();
        } else {
            const error = await response.json();
            alert('Gagal update: ' + error.message);
        }
    } catch (error) {
        console.error(error);
        alert('Terjadi kesalahan');
    }
}

async function deleteNote(id) {
    if (confirm('Apakah kamu ingin menghapus catatan ini?')) {
        try {
            const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            if (response.ok) {
                loadNotes();
            } else {
                const error = await response.json();
                alert('Gagal hapus: ' + error.message);
            }
        } catch (error) {
            console.error(error);
            alert('Terjadi kesalahan');
        }
    }
}

async function editNote(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const note = await response.json();
        judulInput.value = note.judul;
        isiInput.value = note.isi;
        editIdInput.value = note.id;
        simpanBtn.innerHTML = '<i class="fas fa-save"></i> Update Catatan';
        batalBtn.style.display = 'inline-flex';
    } catch (error) {
        console.error(error);
        alert('Gagal mengambil data catatan');
    }
}

function resetForm() {
    judulInput.value = '';
    isiInput.value = '';
    editIdInput.value = '';
    simpanBtn.innerHTML = '<i class="fas fa-save"></i> Simpan Catatan';
    batalBtn.style.display = 'none';
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };
    return text.replace(/[&<>"']/g, function(m) { return map[m]; });
}