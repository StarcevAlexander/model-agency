import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly year = new Date().getFullYear();
  readonly tickerItems = [
    'MOSCOW', 'ST. PETERSBURG', 'NOVOSIBIRSK', 'KAZAN', 'EKATERINBURG',
    'BEIJING', 'FASHION', 'LUMINA AGENCY', 'ВЫСОКАЯ МОДА', 'МОДЕЛИ МОСКВЫ',
  ];
}
