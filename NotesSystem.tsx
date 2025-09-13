import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  Image, 
  Mic, 
  Tag,
  Share2,
  Star,
  Folder,
  Grid3X3,
  List,
  Edit3,
  Trash2,
  Save,
  X,
  BookOpen
} from 'lucide-react';

export const NotesSystem: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showCreateNote, setShowCreateNote] = useState(false);
  const [editingNote, setEditingNote] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    subject: '',
    tags: '',
    type: 'text'
  });

  // Initialize with sample data
  const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'Data Structures - Linked Lists',
      content: 'Comprehensive notes on linked list implementation and algorithms. Linked lists are linear data structures where elements are stored in nodes, and each node contains data and a reference to the next node.',
      subject: 'Computer Science',
      tags: ['algorithms', 'data-structures', 'programming'],
      type: 'text',
      createdAt: '2025-01-10',
      updatedAt: '2025-01-10',
      starred: true,
      shared: false
    },
    {
      id: 2,
      title: 'Machine Learning Algorithms',
      content: 'Overview of supervised and unsupervised learning techniques. Supervised learning uses labeled data to train models, while unsupervised learning finds patterns in unlabeled data.',
      subject: 'AI/ML',
      tags: ['ml', 'algorithms', 'supervised-learning'],
      type: 'text',
      createdAt: '2025-01-09',
      updatedAt: '2025-01-09',
      starred: false,
      shared: true
    },
    {
      id: 3,
      title: 'Database Schema Design',
      content: 'Principles of good database design and normalization. First normal form eliminates duplicate columns, second normal form eliminates redundant data, third normal form eliminates columns not dependent on primary key.',
      subject: 'Database Systems',
      tags: ['database', 'design', 'normalization'],
      type: 'image',
      createdAt: '2025-01-08',
      updatedAt: '2025-01-08',
      starred: true,
      shared: false
    },
  ]);

  const subjects = ['All', 'Computer Science', 'AI/ML', 'Database Systems', 'Mathematics'];
  const [activeSubject, setActiveSubject] = useState('All');

  // Load notes from memory on component mount
  useEffect(() => {
    // In a real app, this would load from localStorage or API
    console.log('Notes loaded:', notes.length);
  }, []);

  // Save notes to memory whenever notes change
  useEffect(() => {
    // In a real app, this would save to localStorage or API
    console.log('Notes saved to memory');
  }, [notes]);

  const handleCreateNote = () => {
    if (newNote.title.trim() === '' || newNote.content.trim() === '') return;
    
    const note = {
      id: Date.now(),
      title: newNote.title,
      content: newNote.content,
      subject: newNote.subject || 'General',
      tags: newNote.tags.split(',').map(tag => tag.trim()).filter(tag => tag !== ''),
      type: newNote.type,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      starred: false,
      shared: false
    };
    
    setNotes([note, ...notes]);
    setNewNote({
      title: '',
      content: '',
      subject: '',
      tags: '',
      type: 'text'
    });
    setShowCreateNote(false);
  };

  const handleEditNote = (note: any) => {
    setEditingNote({
      ...note,
      tags: note.tags.join(', ')
    });
  };

  const handleSaveEdit = () => {
    if (!editingNote || editingNote.title.trim() === '' || editingNote.content.trim() === '') return;

    const updatedNote = {
      ...editingNote,
      tags: editingNote.tags.split(',').map((tag: string) => tag.trim()).filter((tag: string) => tag !== ''),
      updatedAt: new Date().toISOString().split('T')[0]
    };

    setNotes(notes.map(note => 
      note.id === editingNote.id ? updatedNote : note
    ));
    setEditingNote(null);
  };

  const handleDeleteNote = (id: number) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  const handleStarNote = (id: number) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, starred: !note.starred } : note
    ));
  };

  const handleShareNote = (id: number) => {
    setNotes(notes.map(note => 
      note.id === id ? { ...note, shared: !note.shared } : note
    ));
  };

  // Filter notes based on search and subject
  const filteredNotes = notes.filter(note => {
    const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSubject = activeSubject === 'All' || note.subject === activeSubject;
    return matchesSearch && matchesSubject;
  });

  const resetForm = () => {
    setNewNote({
      title: '',
      content: '',
      subject: '',
      tags: '',
      type: 'text'
    });
    setShowCreateNote(false);
  };

  const resetEditForm = () => {
    setEditingNote(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notes & Resources</h1>
          <p className="text-gray-600 mt-1">Organize and access your study materials ({filteredNotes.length} notes)</p>
        </div>
        <button
          onClick={() => setShowCreateNote(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:shadow-lg transition-all duration-200"
        >
          <Plus className="h-4 w-4" />
          New Note
        </button>
      </div>

      {/* Filters and Search */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <div className="flex bg-white/60 backdrop-blur-sm rounded-xl p-1 border border-white/20">
            {subjects.map((subject) => (
              <button
                key={subject}
                onClick={() => setActiveSubject(subject)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 text-sm ${
                  activeSubject === subject
                    ? 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-md'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-green-500/50"
            />
          </div>
          <button className="p-2 bg-white/60 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-white/80 transition-all">
            <Filter className="h-4 w-4 text-gray-600" />
          </button>
          <div className="flex bg-white/60 backdrop-blur-sm rounded-xl p-1 border border-white/20">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'grid' ? 'bg-gray-200' : 'hover:bg-gray-100'
              }`}
            >
              <Grid3X3 className="h-4 w-4 text-gray-600" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${
                viewMode === 'list' ? 'bg-gray-200' : 'hover:bg-gray-100'
              }`}
            >
              <List className="h-4 w-4 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Notes Grid/List */}
      <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
        {filteredNotes.map((note) => (
          <div
            key={note.id}
            className={`bg-white/60 backdrop-blur-sm rounded-2xl border border-white/20 hover:shadow-lg transition-all duration-300 ${
              viewMode === 'list' ? 'p-4' : 'p-6'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-lg ${
                  note.type === 'text' ? 'bg-blue-100 text-blue-600' :
                  note.type === 'image' ? 'bg-purple-100 text-purple-600' :
                  'bg-green-100 text-green-600'
                }`}>
                  {note.type === 'text' ? <FileText className="h-4 w-4" /> :
                   note.type === 'image' ? <Image className="h-4 w-4" /> :
                   <Mic className="h-4 w-4" />}
                </div>
                <button 
                  onClick={() => handleStarNote(note.id)}
                  className="hover:scale-110 transition-transform"
                >
                  <Star className={`h-4 w-4 ${note.starred ? 'text-yellow-500 fill-current' : 'text-gray-400'}`} />
                </button>
                <button 
                  onClick={() => handleShareNote(note.id)}
                  className="hover:scale-110 transition-transform"
                >
                  <Share2 className={`h-4 w-4 ${note.shared ? 'text-green-500' : 'text-gray-400'}`} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500">
                  {note.updatedAt !== note.createdAt ? `Updated: ${note.updatedAt}` : note.createdAt}
                </span>
                <button
                  onClick={() => handleEditNote(note)}
                  className="p-1 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <Edit3 className="h-3 w-3 text-gray-500" />
                </button>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="p-1 hover:bg-red-100 rounded-lg transition-colors"
                >
                  <Trash2 className="h-3 w-3 text-red-500" />
                </button>
              </div>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 mb-2">{note.title}</h3>
            <p className="text-gray-600 text-sm mb-3 line-clamp-3">{note.content}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1">
                {note.tags.slice(0, 2).map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs"
                  >
                    <Tag className="h-3 w-3" />
                    {tag}
                  </span>
                ))}
                {note.tags.length > 2 && (
                  <span className="text-xs text-gray-500">+{note.tags.length - 2} more</span>
                )}
              </div>
              <span className="text-xs text-gray-500 font-medium">{note.subject}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredNotes.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No notes found. Try adjusting your search or create a new note.</p>
        </div>
      )}

      {/* Resource Library Section */}
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Folder className="h-6 w-6" />
            <h2 className="text-xl font-bold">Resource Library</h2>
          </div>
          <button className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-xl hover:bg-white/30 transition-all">
            Browse All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Shared Notes</h3>
            <p className="text-sm opacity-90">Access notes shared by your study group and classmates.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Study Materials</h3>
            <p className="text-sm opacity-90">Download textbooks, papers, and reference materials.</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4">
            <h3 className="font-semibold mb-2">Practice Sets</h3>
            <p className="text-sm opacity-90">Access practice problems and sample exam papers.</p>
          </div>
        </div>
      </div>

      {/* Create Note Modal */}
      {showCreateNote && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Create New Note</h3>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Note title..."
                value={newNote.title}
                onChange={(e) => setNewNote({...newNote, title: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
              />
              <select 
                value={newNote.subject}
                onChange={(e) => setNewNote({...newNote, subject: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
              >
                <option value="">Select Subject</option>
                <option value="Computer Science">Computer Science</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Database Systems">Database Systems</option>
                <option value="Mathematics">Mathematics</option>
              </select>
              <textarea
                placeholder="Start writing your notes..."
                rows={8}
                value={newNote.content}
                onChange={(e) => setNewNote({...newNote, content: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
              />
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                  <Image className="h-4 w-4" />
                  Add Image
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                  <Mic className="h-4 w-4" />
                  Voice Note
                </button>
                <input
                  type="text"
                  placeholder="Add tags (comma separated)..."
                  value={newNote.tags}
                  onChange={(e) => setNewNote({...newNote, tags: e.target.value})}
                  className="flex-1 p-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={resetForm}
                className="flex-1 px-4 py-2 text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateNote}
                disabled={!newNote.title.trim() || !newNote.content.trim()}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-4 w-4 inline mr-2" />
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Note Modal */}
      {editingNote && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Edit Note</h3>
              <button
                onClick={resetEditForm}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Note title..."
                value={editingNote.title}
                onChange={(e) => setEditingNote({...editingNote, title: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
              />
              <select 
                value={editingNote.subject}
                onChange={(e) => setEditingNote({...editingNote, subject: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
              >
                <option value="">Select Subject</option>
                <option value="Computer Science">Computer Science</option>
                <option value="AI/ML">AI/ML</option>
                <option value="Database Systems">Database Systems</option>
                <option value="Mathematics">Mathematics</option>
              </select>
              <textarea
                placeholder="Start writing your notes..."
                rows={8}
                value={editingNote.content}
                onChange={(e) => setEditingNote({...editingNote, content: e.target.value})}
                className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
              />
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                  <Image className="h-4 w-4" />
                  Add Image
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">
                  <Mic className="h-4 w-4" />
                  Voice Note
                </button>
                <input
                  type="text"
                  placeholder="Add tags (comma separated)..."
                  value={editingNote.tags}
                  onChange={(e) => setEditingNote({...editingNote, tags: e.target.value})}
                  className="flex-1 p-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/50"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={resetEditForm}
                className="flex-1 px-4 py-2 text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                disabled={!editingNote.title.trim() || !editingNote.content.trim()}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="h-4 w-4 inline mr-2" />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};