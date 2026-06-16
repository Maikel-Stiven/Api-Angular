import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Data } from '../../../../core/services/data';

@Component({
  selector: 'app-user-list',
  standalone: false,
  templateUrl: 'user-list.html',
  styleUrl: 'user-list.scss',
})

export class UserList implements OnInit {
  users: any[] = [];
  loading: boolean = true;

  constructor(private data: Data, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    console.log('¡El componente UserList cargó correctamente!');

    this.data.getUsers().subscribe({
      next: (respuesta) => {
        console.log('La API respondió con éxito:', respuesta);
        this.users = respuesta;
        this.loading = false;
     
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        console.error('Error al conectar con la API:', err);
        this.loading = false;
        this.cdr.detectChanges(); 
      }
    });
  }
}
