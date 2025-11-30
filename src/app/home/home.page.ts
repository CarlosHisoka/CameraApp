import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { IonicModule } from '@ionic/angular'; // <--- NOVO
import { CommonModule } from '@angular/common'; // <--- NOVO

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true, // <--- GERALMENTE JÁ ESTÁ AQUI
  imports: [IonicModule, CommonModule] // <--- NOVO: Adiciona as dependências
})
export class HomePage {
  // Variável para armazenar o URL seguro da imagem capturada.
  imageSource: SafeResourceUrl | undefined;

  constructor(private sanitizer: DomSanitizer) {}

  /**
   * Função para acionar a câmera e capturar a foto.
   */
  async takePicture() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false, 
        resultType: CameraResultType.Uri, 
        source: CameraSource.Camera, 
      });

      // Converte o caminho da web em um URL seguro para que o Angular possa exibi-lo
      if (image && image.webPath) {
        this.imageSource = this.sanitizer.bypassSecurityTrustResourceUrl(image.webPath);
        console.log('Caminho da imagem:', image.webPath);
      }
    } catch (e) {
      console.error('Erro ao acessar a câmera:', e);
    }
  }
}