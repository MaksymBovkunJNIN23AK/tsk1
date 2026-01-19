import { Injectable } from '@angular/core';
import { Database, ref, push, set, update, remove, onValue } from '@angular/fire/database';
import { Observable } from 'rxjs';
import { Note } from '../models/note';

@Injectable({ providedIn: 'root' })
export class NotesService {
  constructor(private db: Database) {}

  getNotes(): Observable<Note[]> {
    return new Observable<Note[]>((subscriber) => {
      const notesRef = ref(this.db, 'notes');

      const unsub = onValue(notesRef, (snapshot) => {
        const data = snapshot.val() || {};
        const notes: Note[] = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));

        notes.sort((a, b) => b.createdAt - a.createdAt);
        subscriber.next(notes);
      });

      return () => unsub();
    });
  }

  async add(title: string, text: string) {
    const notesRef = ref(this.db, 'notes');
    const newNote = push(notesRef);

    await set(newNote, {
      title: title.trim(),
      text: text.trim(),
      createdAt: Date.now(),
    });
  }

  async edit(id: string, title: string, text: string) {
    await update(ref(this.db, `notes/${id}`), {
      title: title.trim(),
      text: text.trim(),
    });
  }

  async delete(id: string) {
    await remove(ref(this.db, `notes/${id}`));
  }
}
