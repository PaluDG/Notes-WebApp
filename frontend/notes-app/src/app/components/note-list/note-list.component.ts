import { Component, OnInit } from '@angular/core';
import { NotesService, Note } from '../../services/notes.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-note-list',
  templateUrl: './note-list.component.html',
  styleUrls: ['./note-list.component.css']
})
export class NoteListComponent implements OnInit {
  notes: Note[] = [];
  loading = false;

  constructor(private notesService: NotesService, private router: Router) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.loading = true;
    this.notesService.list().subscribe({
      next: (data) => { this.notes = data; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  create(): void {
    this.router.navigate(['/new']);
  }

  edit(note: Note): void {
    this.router.navigate(['/edit', note.id]);
  }

  delete(note: Note): void {
    if (!confirm('Delete this note?')) return;
    this.notesService.delete(note.id).subscribe(() => this.refresh());
  }
}



