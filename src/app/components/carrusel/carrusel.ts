import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

interface Banner {
  id: number;
  url: string;
  alt: string;
}

@Component({
  selector: 'app-carrusel',
  imports: [NgOptimizedImage],
  templateUrl: './carrusel.html',
  styleUrl: './carrusel.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Carrusel {
  protected readonly banners: Banner[] = [
    { id: 1, url: 'https://picsum.photos/1200/400?random=1', alt: 'Banner promocional 1' },
    { id: 2, url: 'https://picsum.photos/1200/400?random=2', alt: 'Banner promocional 2' },
    { id: 3, url: 'https://picsum.photos/1200/400?random=3', alt: 'Banner promocional 3' }
  ];
}
