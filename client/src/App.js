import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit3, Trash2, Save, X } from 'lucide-react';
import { Toaster, toast } from 'react-hot-toast';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [loading, setLoading] = useState(true);

  // Fetch notes from API
  const fetchNotes = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes`);
      if (!response.ok) throw new Error('Failed to fetch notes');
      const data = await response.json();
      setNotes(data);
    } catch (error) {
      console.error('Error fetching notes:', error);
      toast.error('Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  // Create new note
  const createNote = async () => {
    if (!newNote.title.trim()) {
      toast.error('Title is required');
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newNote),
      });

      if (!response.ok) throw new Error('Failed to create note');
      
      const createdNote = await response.json();
      setNotes([createdNote, ...notes]);
      setNewNote({ title: '', content: '' });
      setIsCreating(false);
      toast.success('Note created successfully');
    } catch (error) {
      console.error('Error creating note:', error);
      toast.error('Failed to create note');
    }
  };

  // Update note
  const updateNote = async (id, updatedData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedData),
      });

      if (!response.ok) throw new Error('Failed to update note');
      
      const updatedNote = await response.json();
      setNotes(notes.map(note => note.id === id ? updatedNote : note));
      setEditingNote(null);
      toast.success('Note updated successfully');
    } catch (error) {
      console.error('Error updating note:', error);
      toast.error('Failed to update note');
    }
  };

  // Delete note
  const deleteNote = async (id) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      const response = await fetch(`${API_BASE_URL}/notes/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete note');
      
      setNotes(notes.filter(note => note.id !== id));
      toast.success('Note deleted successfully');
    } catch (error) {
      console.error('Error deleting note:', error);
      toast.error('Failed to delete note');
    }
  };

  // Filter notes based on search term
  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchNotes();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading your notes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Toaster position="top-right" />
      
      <header className="header">
        <div className="container">
          <h1 className="title">
            📝 Note It
          </h1>
          <p className="subtitle">Your digital notebook</p>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="toolbar">
            <div className="search-container">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>
            
            <button
              onClick={() => setIsCreating(true)}
              className="btn btn-primary"
            >
              <Plus size={20} />
              New Note
            </button>
          </div>

          {isCreating && (
            <div className="note-editor">
              <div className="editor-header">
                <h3>Create New Note</h3>
                <div className="editor-actions">
                  <button
                    onClick={createNote}
                    className="btn btn-success"
                  >
                    <Save size={16} />
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setIsCreating(false);
                      setNewNote({ title: '', content: '' });
                    }}
                    className="btn btn-secondary"
                  >
                    <X size={16} />
                    Cancel
                  </button>
                </div>
              </div>
              
              <input
                type="text"
                placeholder="Note title..."
                value={newNote.title}
                onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                className="note-title-input"
              />
              
              <textarea
                placeholder="Start writing your note..."
                value={newNote.content}
                onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                className="note-content-textarea"
                rows="10"
              />
            </div>
          )}

          <div className="notes-grid">
            {filteredNotes.length === 0 ? (
              <div className="empty-state">
                <p>{searchTerm ? 'No notes found matching your search.' : 'No notes yet. Create your first note!'}</p>
              </div>
            ) : (
              filteredNotes.map(note => (
                <div key={note.id} className="note-card">
                  {editingNote === note.id ? (
                    <div className="note-editor">
                      <div className="editor-header">
                        <h3>Edit Note</h3>
                        <div className="editor-actions">
                          <button
                            onClick={() => updateNote(note.id, {
                              title: note.title,
                              content: note.content
                            })}
                            className="btn btn-success"
                          >
                            <Save size={16} />
                            Save
                          </button>
                          <button
                            onClick={() => setEditingNote(null)}
                            className="btn btn-secondary"
                          >
                            <X size={16} />
                            Cancel
                          </button>
                        </div>
                      </div>
                      
                      <input
                        type="text"
                        value={note.title}
                        onChange={(e) => setNotes(notes.map(n => 
                          n.id === note.id ? { ...n, title: e.target.value } : n
                        ))}
                        className="note-title-input"
                      />
                      
                      <textarea
                        value={note.content}
                        onChange={(e) => setNotes(notes.map(n => 
                          n.id === note.id ? { ...n, content: e.target.value } : n
                        ))}
                        className="note-content-textarea"
                        rows="8"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="note-header">
                        <h3 className="note-title">{note.title}</h3>
                        <div className="note-actions">
                          <button
                            onClick={() => setEditingNote(note.id)}
                            className="btn-icon"
                            title="Edit note"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => deleteNote(note.id)}
                            className="btn-icon btn-danger"
                            title="Delete note"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                      
                      <div className="note-content">
                        {note.content || <em className="text-muted">No content</em>}
                      </div>
                      
                      <div className="note-footer">
                        <small className="note-date">
                          {new Date(note.updated_at).toLocaleDateString()} at{' '}
                          {new Date(note.updated_at).toLocaleTimeString()}
                        </small>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
