import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagina2',
  standalone: true,
  imports: [IonicModule, RouterModule, CommonModule],
  template: `
    

    <ion-content class="ion-padding">
      <div class="container">
        <ion-card class="input-card">
          <ion-card-content>

            <h2 class="titulo">Fim</h2>

            <div class="botoes">
              <button class="botao" routerLink="/apresentacao">
                Inicial
              </button>

              <button class="botao" routerLink="/pagina1">
                Anterior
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

    .titulo {
      text-align: center;
      font-size: 2rem;
      font-weight: bold;
      color: #dc1076ff;
      margin-bottom: 20px;
    }

    .botoes {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }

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
  `]
})
export class Pagina2Page {}






