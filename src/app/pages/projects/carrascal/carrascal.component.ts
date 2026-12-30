import { Component } from '@angular/core';

@Component({
  selector: 'app-carrascal',
  templateUrl: './carrascal.component.html',
  styleUrls: ['./carrascal.component.css']
})
export class CarrascalComponent {

  numberOfPhotos = 26;

  get photos(): string[] {
  const photos = Array.from(
    { length: this.numberOfPhotos },
    (_, i) => `assets/img/projects/accomodation/house${i + 1}.jpg`
  );

  /**
  for (let i = photos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [photos[i], photos[j]] = [photos[j], photos[i]];
  }
    */

  return photos;
}

}
