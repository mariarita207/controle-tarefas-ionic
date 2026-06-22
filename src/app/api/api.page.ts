import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-api',
  templateUrl: './api.page.html',
  standalone: true,
  imports: [
  CommonModule,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonButtons,
  IonBackButton
]
})
export class ApiPage {

  dados: any[] = [];

  constructor(private http: HttpClient) {
    this.carregar();
  }

  carregar() {
    this.http.get('https://jsonplaceholder.typicode.com/todos')
      .subscribe((res: any) => {
        this.dados = res.slice(0, 10);
      });
  }
}