import { Component, input } from '@angular/core';

@Component({
  selector: 'app-service-icon',
  templateUrl: './service-icon.html',
  styleUrl: './service-icon.css'
})
export class ServiceIcon {
  readonly name = input<string | null>(null);
}