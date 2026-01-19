import { Component } from '@angular/core';
import { NotesComponent } from './components/notes/notes.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NotesComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {}
