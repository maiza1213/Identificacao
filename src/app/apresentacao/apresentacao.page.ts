import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-apresentacao',
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule],
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          <ion-menu-button></ion-menu-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>

    <ion-content class="ion-padding">
      <div class="container">
        <ion-card class="perfil-card">
          <img src="assets/img/minha_foto.jpg.jpeg" alt="Foto do aluno" class="perfil-foto">

          <ion-card-header>
            <ion-card-title class="nome">Maíza Evelyn Oliveira Moreira</ion-card-title>
          </ion-card-header>

          <ion-card-content>
            <p><strong>Código da Turma:</strong> 24101630</p>
            <p><strong>Unidade:</strong> UNISUAM</p>
            <p><strong>Horário:</strong> Manhã</p>
          </ion-card-content>
        </ion-card>

        <div class="botoes">
          <button class="botao" routerLink="/pagina1">
            <ion-icon name="navigate-outline"></ion-icon>
            Próxima
          </button>

          <button class="botao" routerLink="/pagina2">
            <ion-icon name="person-circle-outline"></ion-icon>
            Final
          </button>
        </div>
      </div>
    </ion-content>
  `,
  styles: [`
    .container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100%;
      text-align: center;
    }

    .perfil-card {
      width: 90%;
      max-width: 350px;
      border-radius: 20px;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .perfil-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
    }

    .perfil-foto {
      width: 130px;
      height: 130px;
      border-radius: 50%;
      margin: 20px auto;
      display: block;
      border: 3px solid #dc1076ff;
      box-shadow: 0 0 10px rgba(220,16,118,0.5);
    }

    .nome {
      font-size: 1.3rem;
      font-weight: bold;
      color: #1a1a1a;
    }

    ion-card-content p {
      font-size: 0.95rem;
      color: #333;
      margin: 6px 0;
    }

    .botoes {
      margin-top: 25px;
      width: 90%;
      max-width: 350px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .botao {
      width: 100%;
      padding: 12px 0;
      border: none;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: bold;
      color: white;
      letter-spacing: 0.5px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.25s ease;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
      background: linear-gradient(45deg, #dc1076ff, #dc1076ff);
    }

    .botao:hover {
      transform: scale(1.04);
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
      filter: brightness(1.05);
    }

    .botao:active {
      transform: scale(0.98);
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
  `]
})
export class ApresentacaoPage {}


