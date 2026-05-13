import { Component } from '@angular/core';
import { GalleryInterface } from './gallery-interface';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  images:GalleryInterface[] = [
    {name: "random image", img: "https://picsum.photos/id/16/200/400"},
    {name: "random image", img: "https://picsum.photos/id/19/200"},
    {name: "random image", img: "https://picsum.photos/id/39/200"},
    {name: "random image", img: "https://picsum.photos/id/40/200"},
    {name: "random image", img: "https://picsum.photos/id/57/200"},
    {name: "random image", img: "https://picsum.photos/id/63/200"},
    {name: "random image", img: "https://picsum.photos/id/88/200"},
    {name: "random image", img: "https://picsum.photos/id/103/200"}
  ]
}
