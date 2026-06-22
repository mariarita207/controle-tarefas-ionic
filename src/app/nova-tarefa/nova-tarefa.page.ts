import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  Firestore,
  collection,
  addDoc
} from '@angular/fire/firestore';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonInput,
  IonButton,
  IonButtons,
  IonBackButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-nova-tarefa',
  templateUrl: './nova-tarefa.page.html',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonInput,
    IonButton,
    IonButtons,
    IonBackButton
  ],
})
export class NovaTarefaPage {

  titulo = '';
  descricao = '';

  constructor(
    private firestore: Firestore,
    private router: Router
  ) {}

  async salvar() {

    if (!this.titulo.trim() || !this.descricao.trim()) {
      alert('Preencha tudo!');
      return;
    }

    const ref = collection(this.firestore, 'tarefas');

    await addDoc(ref, {
      titulo: this.titulo,
      descricao: this.descricao,
      concluida: false,
      criadoEm: new Date()
    });

    this.router.navigate(['/home']);
  }
}