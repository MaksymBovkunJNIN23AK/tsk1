import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Note } from '../models/note';

const STORAGE_KEY = 'keep_notes_v1';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private notesSubject = new BehaviorSubject<Note[]>(this.load());
  notes$ = this.notesSubject.asObservable();

  getSnapshot(): Note[] {
    return this.notesSubject.value;
  }

  add(title: string, text: string) {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: title.trim(),
      text: text.trim(),
      createdAt: Date.now()
    };

    const updated = [newNote, ...this.getSnapshot()];
    this.persist(updated);
  }

  delete(id: string) {
    const updated = this.getSnapshot().filter(n => n.id !== id);
    this.persist(updated);
  }

  private persist(notes: Note[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    this.notesSubject.next(notes);
  }

  private load(): Note[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as Note[];
      if (!Array.isArray(parsed)) return [];
      return parsed;
    } catch {
      return [];
    }
  }
}
