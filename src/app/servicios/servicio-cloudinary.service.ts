import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ServicioCloudinary {
  private readonly base = 'https://res.cloudinary.com/dkicolzh4/image/upload/';

  generarUrl(publicIdOrUrl: string): string {
    if (!publicIdOrUrl) return '';
    if (publicIdOrUrl.startsWith('http://') || publicIdOrUrl.startsWith('https://')) {
      return publicIdOrUrl;
    }
    const id = publicIdOrUrl.endsWith('.jpg') || publicIdOrUrl.endsWith('.png')
      ? publicIdOrUrl
      : `${publicIdOrUrl}.jpg`;
    return `${this.base}${id}`;
  }
}