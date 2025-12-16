import { Injectable } from '@angular/core';
import { Usuario } from '../interfaces/usuario';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {

   private listaSource = new BehaviorSubject<Usuario[]>([]);
  lista$ = this.listaSource.asObservable();
  constructor() {}

  cadastrarUsuarios(novoUsuario: Usuario) {
    let usuarios = this.buscarUsuarios();
    if (usuarios) {
      usuarios.push(novoUsuario);
      const jsonString = JSON.stringify(usuarios);
      localStorage.setItem('usuarios', jsonString);
      this.atualizarLista(usuarios);
    } else {
      let usuarios = [];
      usuarios.push(novoUsuario);
      const jsonString = JSON.stringify(usuarios);
      localStorage.setItem('usuarios', jsonString);
      this.atualizarLista(usuarios);
    }

  }

  buscarUsuarios() {
    let usuariosString = localStorage.getItem('usuarios');
    if (usuariosString) {
      const usuarios = JSON.parse(usuariosString);
      return usuarios;
    }else{
      return [];
    }
  }



  atualizarLista(novaLista: Usuario[]) {
    this.listaSource.next(novaLista);
  }
}
