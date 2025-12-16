import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { UsuariosService } from '../../services/usuarios.service';
import { Usuario } from '../../interfaces/usuario';

@Component({
  selector: 'app-usuarios',
  standalone: false,
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.scss',
})
export class UsuariosComponent implements OnInit {
  formulario: FormGroup;
  usuarios: Usuario[] = [];

  constructor(
    private fb: FormBuilder,
    private usuariosService: UsuariosService
  ) {
    this.formulario = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
    });
  }
  ngOnInit(): void {
    this.usuariosService.lista$.subscribe((lista) => {
      this.usuarios = lista;
    });
    this.usuarios = this.buscarUsuarios();
  }

  cadastrarUsuario() {
    if (this.formulario.valid) {
      this.usuariosService.cadastrarUsuarios(this.formulario.value);
      this.formulario.reset();
    }
  }

  buscarUsuarios() {
    return this.usuariosService.buscarUsuarios();
  }

  get f() {
    return this.formulario.controls;
  }
}
