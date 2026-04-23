import { Component, inject, Input } from '@angular/core';
import { DependencyInjection } from '../dependency-injection/dependency-injection';


@Component({
  selector: 'app-dependency-injection-child',
  imports: [],
  templateUrl: './dependency-injection-child.html',
  styleUrl: './dependency-injection-child.scss',
})
export class DependencyInjectionChild {
  parent = inject(DependencyInjection)
  @Input() title = ''

}
