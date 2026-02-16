import { Component, OnInit } from '@angular/core';
import { CursoService } from '../../services/curso';
@Component({
  selector: 'app-curso',
  imports: [],
  templateUrl: './curso.html',
  styleUrl: './curso.css',
})
export class Curso implements OnInit {
  constructor(private cursoService: CursoService) {}
  
  ngOnInit(): void {
    this.cursoService.getCursos().subscribe({
      next: (res: any) => console.log(res),
      error: (err: any) => console.log(err)
    });
  }
}