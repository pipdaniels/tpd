import { Component } from '@angular/core';
import { ButtonComponent } from '../../libs/ui/src/lib/button/button.component';

@Component({
  selector: 'tpd-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [ButtonComponent]
})
export class AppComponent {}
