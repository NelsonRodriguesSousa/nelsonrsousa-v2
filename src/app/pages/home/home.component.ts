import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  projects: any[] = [
    {
      name: "Soajo Outdoor Fest",
      link: "soajo-outdoor-fest-2026",
      img: "/assets/img/projects/soajo-outdoor-fest/thumb.jpg",
    },
    {
      name: "Lavrada e Semeada do Trigo e do Centeio",
      link: "lavrada-semeada-trigo-centeio",
      img: "/assets/img/projects/lavrada/thumb.jpg",
    },
    {
      name: "Gravel Birds",
      link: "gravel-birds",
      img: "/assets/img/projects/gravel-birds/thumb.jpg",
    },
    {
      name: "Projeto Serra",
      link: "projetoserra",
      img: "/assets/img/projects/projeto-serra/thumb.jpg",
    },
    {
      name: "Lapland",
      link: "lapland",
      img: "/assets/img/projects/lapland/thumb.jpg",
    },
    {
      name: "Projeto Serra",
      link: "projetoserra-collection-2026",
      img: "/assets/img/projects/projeto-serra-2/thumb.jpg",
    },
    {
      name: "Soajo Outdoor Fest - Autumn Edition",
      link: "soajo-outdoor-fest-autumn-2026",
      img: "/assets/img/projects/sof-autumn-2026/thumb.jpg",
    },
     {
      name: "Ala Planalto",
      link: "ala-planalto",
      img: "/assets/img/projects/ala-planalto/thumb.jpg",
    },
    {
      name: "Heading Soutwhest",
      link: "heading-southwest",
      img: "/assets/img/projects/hsw/thumb.jpg",
    },

    {
      name: "Café central",
      link: "cafe-central",
      img: "/assets/img/projects/cafe-central/thumb.jpg",
    },
    {
      name: "Refúgio do Carrascal",
      link: "refugio-carrascal",
      img: "/assets/img/projects/carrascal/thumb.jpg",
    },
    {
      name: "Weddings",
      link: "weddings",
      img: "/assets/img/projects/weddings/thumb.jpg",
    }
  ]

}
