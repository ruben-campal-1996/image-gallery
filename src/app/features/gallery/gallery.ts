import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  images = [
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"},
    {name: "random image", img: "https://picsum.photos/200"}
  ]
}
