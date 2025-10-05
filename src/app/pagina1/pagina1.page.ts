import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-pagina1',
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterModule],
  template: `
    

    <ion-content class="ion-padding">
      <div class="container">
        <ion-card class="input-card">
          <ion-card-content>

            <!-- Input do CEP -->
            <ion-item>
              <ion-label position="floating">Digite o CEP</ion-label>
              <ion-input [(ngModel)]="cep" type="text" maxlength="8"></ion-input>
            </ion-item>

            <!-- Botão Buscar CEP -->
            <button class="botao" (click)="buscarCEP()">
              <ion-icon name="search-outline"></ion-icon>
              Buscar CEP
            </button>

            <!-- Resultado -->
            <ion-card *ngIf="resultado" class="resultado-card">
              <ion-card-header>
                <ion-card-title>Resultado do CEP</ion-card-title>
              </ion-card-header>
              <ion-card-content>
                <p><strong>Logradouro:</strong> {{resultado.logradouro}}</p>
                <p><strong>Bairro:</strong> {{resultado.bairro}}</p>
                <p><strong>Cidade:</strong> {{resultado.localidade}}</p>
                <p><strong>UF:</strong> {{resultado.uf}}</p>
              </ion-card-content>
            </ion-card>

            <!-- Botões de Navegação -->
            <div class="botoes">
              <button class="botao" routerLink="/apresentacao">
                <ion-icon name="home-outline"></ion-icon>
                Anterior
              </button>

              <button class="botao" routerLink="/pagina2">
                <ion-icon name="person-circle-outline"></ion-icon>
                Próxima
              </button>
            </div>

          </ion-card-content>
        </ion-card>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }

    .input-card {
      width: 90%;
      max-width: 400px;
      border-radius: 20px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.15);
      padding: 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    /* Botões padronizados */
    .botao {
      width: 100%;
      padding: 12px 0;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: bold;
      letter-spacing: 0.5px;
      color: white;
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 8px;
      transition: all 0.25s ease;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
      background: linear-gradient(45deg, #dc1076ff, #dc1076ff);
    }

    .botao:hover {
      transform: scale(1.04);
      box-shadow: 0 6px 18px rgba(0,0,0,0.25);
      filter: brightness(1.05);
    }

    .botao:active {
      transform: scale(0.98);
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }

    .resultado-card {
      margin-top: 15px;
      border-radius: 15px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      text-align: left;
    }

    .resultado-card p {
      margin: 5px 0;
      font-size: 0.95rem;
      color: #333;
    }

    .botoes {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 15px;
      width: 100%;
    }
  `]
})
export class Pagina1Page {
  cep: string = '';
  resultado: any;

  async buscarCEP() {
    if (!this.cep) return;
    try {
      const response = await fetch(`https://viacep.com.br/ws/${this.cep}/json/`);
      this.resultado = await response.json();
    } catch (error) {
      console.error('Erro ao buscar CEP:', error);
      this.resultado = null;
    }
  }
}










