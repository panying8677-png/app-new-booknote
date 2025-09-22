import type { Note } from '@/types/note';

const STORAGE_KEY = 'ai-native-notes';

export const getNotesFromStorage = (): Note[] => {
  try {
    const storedNotes = localStorage.getItem(STORAGE_KEY);
    return storedNotes ? JSON.parse(storedNotes) : [];
  } catch (error) {
    console.error('Error loading notes from localStorage:', error);
    return [];
  }
};

export const saveNotesToStorage = (notes: Note[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving notes to localStorage:', error);
  }
};

export const createNote = (): Note => {
  const newNote: Note = {
    id: crypto.randomUUID(),
    title: 'Untitled Note',
    content: '',
    tags: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  return newNote;
};

export const updateNote = (notes: Note[], noteId: string, updates: Partial<Note>): Note[] => {
  return notes.map(note => 
    note.id === noteId 
      ? { ...note, ...updates, updatedAt: new Date().toISOString() }
      : note
  );
};

export const deleteNote = (notes: Note[], noteId: string): Note[] => {
  return notes.filter(note => note.id !== noteId);
};