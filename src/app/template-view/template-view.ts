import { Component, viewChild, ViewChild } from '@angular/core';
import { ElementRef } from '@angular/core';

@Component({
  selector: 'app-template-view',
  imports: [],
  templateUrl: './template-view.html',
  styleUrl: './template-view.scss',
})
export class TemplateView {
  log(data: any) {
    console.log(data)
  }

  //viewchild
  @ViewChild('inputRef') input!: ElementRef;

  focus() {
  this.input.nativeElement.focus();
  }

  sayhello() {
    console.log("HFJEIEJ")
  }

}
