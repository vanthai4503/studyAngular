import { Component, Input, output, Output } from '@angular/core';

@Component({
  selector: 'app-content-projection',
  imports: [],
  templateUrl: './content-projection.html',
  styleUrl: './content-projection.scss',
})
export class ContentProjection {


  @Input() checked : boolean = false

  checkedChange = output<boolean>()

  toggle() {
    this.checked = !this.checked
    this.checkedChange.emit(this.checked)
  }
}
