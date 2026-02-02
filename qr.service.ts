import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class QrService {
  private apiUrl = 'http://localhost:8080/generate'; // URL do seu backend Go

  constructor(private http: HttpClient) { }

  enviarLink(link: string) {
    
    // Enviamos o link e esperamos que o Go nos devolva a imagem ou a URL dela
    return this.http.post(this.apiUrl, { url: link }, { responseType: 'blob' });
  }
}