import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importante para o *ngIf funcionar
import { QrService } from './qr.service';

@Component({
  selector: 'app-root',
  standalone: true, // Garante que o componente funciona sozinho
  imports: [CommonModule], // Adicionamos o CommonModule aqui
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  qrImage: string | null = null;

  constructor(
    private qrService: QrService, 
    private cdr: ChangeDetectorRef) {}

  gerar(link: string) {
    if (!link) return;
    
    this.qrService.enviarLink(link).subscribe({
      next: (blob) => {
        const objectURL = URL.createObjectURL(blob);
        this.qrImage = objectURL;

        this.cdr.detectChanges();
      },
      error: (err) => console.error('Erro ao gerar QR Code:', err)
    });
  }
}