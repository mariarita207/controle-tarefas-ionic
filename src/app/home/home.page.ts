import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import {
  Firestore,
  collection,
  collectionData,
  doc,
  updateDoc,
  deleteDoc
} from '@angular/fire/firestore';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton
  ],
})
export class HomePage {

  tarefas: any[] = [];
  apitarefas: any[] = [];

  constructor(
    private firestore: Firestore,
    private router: Router,
    private http: HttpClient
  ) {
    this.carregar();
    this.carregarApi();
  }

  carregar() {
    const ref = collection(this.firestore, 'tarefas');

    collectionData(ref, { idField: 'id' }).subscribe(data => {
      this.tarefas = data;
    });
  }

  carregarApi() {
    this.http
    .get('https://jsonplaceholder.typicode.com/todos')
    .subscribe((data: any) => {
      this.apitarefas = data.slice(0, 5);
    });
  }

  abrirNovaTarefa() {
    this.router.navigate(['/nova-tarefa']);
  }

  abrirApi() {
  this.router.navigate(['/api']);
}

  async concluir(tarefa: any) {
    const ref = doc(this.firestore, 'tarefas', tarefa.id);

    await updateDoc(ref, {
      concluida: true
    });
  }

  async excluir(id: string) {
    const ref = doc(this.firestore, 'tarefas', id);

    await deleteDoc(ref);
  }
}