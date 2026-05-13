import { Component, input } from '@angular/core';
import { GalleryInterface } from '../gallery/gallery-interface';

@Component({
  selector: 'app-image-item',
  imports: [],
  templateUrl: './image-item.html',
  styleUrl: './image-item.css',
})
export class ImageItem {
  image=input.required<GalleryInterface>()
}
