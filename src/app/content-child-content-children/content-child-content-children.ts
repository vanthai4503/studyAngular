import { Component } from '@angular/core';
import { ContentChild } from '@angular/core';
import { ElementRef } from '@angular/core';
import { Input } from '@angular/core';
import { TemplateRef } from '@angular/core';
import { ContentChildren } from '@angular/core';
import { QueryList } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-content-child-content-children',
  imports: [CommonModule],
  templateUrl: './content-child-content-children.html',
  styleUrl: './content-child-content-children.scss',
})
export class ContentChildContentChildren {



  @ContentChild('header') headerElement!: ElementRef;

  // ngAfterContentInit() {
  //   if (this.headerElement) {
  //     this.headerElement.nativeElement.style.color = 'blue';
  //     this.headerElement.nativeElement.style.borderBottom = '1px solid black';
  //   }

  // }

  @ContentChild('myInput') inputControl!: ElementRef;

  clearInput() {
    this.inputControl.nativeElement.value = '';
    this.inputControl.nativeElement.focus();
  }

  @Input() title: string = '';

  // Dùng ContentChild để lấy ng-template có nhãn là #tabContent
  // @ContentChild('tabContent') externalTemplate!: QueryList<TemplateRef<any>>;
  @ContentChildren('tabContent') externalTemplate!: QueryList<TemplateRef<any>>;

  isExpaned = false
  display() {
    this.isExpaned = !this.isExpaned
  }
  @ContentChildren('tablist') templates!: QueryList<TemplateRef<any>>;
  ngAfterContentInit() {
      console.log('Số lượng template nhận được:', this.templates.length);
      console.log("Những cái nhận đc", this.templates)
      console.log(this.data)
  }


  @Input() data: any[] = []
}
