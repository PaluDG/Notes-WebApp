import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NotesService, Note } from '../../services/notes.service';

@Component({
  selector: 'app-note-editor',
  templateUrl: './note-editor.component.html',
  styleUrls: ['./note-editor.component.css']
})
export class NoteEditorComponent implements OnInit {
  id?: number;
  title = '';
  content = '';
  loading = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private notesService: NotesService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.loading = true;
      this.notesService.get(this.id).subscribe({
        next: (n: Note) => {
          this.title = n.title;
          this.content = n.content;
          this.loading = false;
        },
        error: () => { this.loading = false; }
      });
    }
  }

  save(): void {
    if (!this.title.trim()) { alert('Title required'); return; }
    if (this.id) {
      this.notesService.update(this.id, { title: this.title, content: this.content })
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.notesService.create({ title: this.title, content: this.content })
        .subscribe(() => this.router.navigate(['/']));
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}



