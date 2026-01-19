import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NotesService } from '../../services/notes.service';
import { Note } from '../../models/note';

@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css']
})
export class NotesComponent {
  title = '';
  text = '';
  notes: Note[] = [];

  constructor(private notesService: NotesService) {
    this.notesService.notes$.subscribe(n => (this.notes = n));
  }

  addNote() {
    if (!this.title.trim() && !this.text.trim()) return;
    this.notesService.add(this.title, this.text);
    this.title = '';
    this.text = '';
  }

  deleteNote(id: string) {
    this.notesService.delete(id);
  }

  trackById(_: number, note: Note) {
    return note.id;
  }
}
