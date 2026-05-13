import { Component } from '@angular/core';
import { GalleryInterface } from './gallery-interface';
import { ImageItem } from '../image-item/image-item';

@Component({
  selector: 'app-gallery',
  imports: [ImageItem],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  images:GalleryInterface[] = [
    {name: "random image", img: "https://picsum.photos/id/16/300/200"},
    {name: "random image", img: "https://picsum.photos/id/19/300/200"},
    {name: "random image", img: "https://picsum.photos/id/39/300/200"},
    {name: "random image", img: "https://picsum.photos/id/40/300/200"},
    {name: "random image", img: "https://picsum.photos/id/57/300/200"},
    {name: "random image", img: "https://picsum.photos/id/63/300/200"},
    {name: "random image", img: "https://picsum.photos/id/88/300/200"},
    {name: "random image", img: "https://picsum.photos/id/103/300/200"}
  ]
}
