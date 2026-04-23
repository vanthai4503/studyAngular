import { Component, signal } from '@angular/core';
import { RouterOutlet ,RouterLink} from '@angular/router';
import { Hello } from './hello/hello';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { Content } from './content/content';
import { ProgressBar } from './progress-bar/progress-bar';
import { TemplateView } from './template-view/template-view';
import { SignalCoEff } from './signal-co-eff/signal-co-eff';
import { ViewChild } from '@angular/core';
import { Typescript } from './typescript/typescript';
import { ApiComponent } from './api-component/api-component';
import { ContentProjection } from './content-projection/content-projection';
import { DependencyInjection } from './dependency-injection/dependency-injection';
import { ContentChildContentChildren } from './content-child-content-children/content-child-content-children';
import { ReactiveForms } from './reactive-forms/reactive-forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveForms,ApiComponent,ContentChildContentChildren,DependencyInjection,ContentProjection,Typescript,RouterOutlet, Hello, Header, Sidebar,ProgressBar,Content,SignalCoEff,TemplateView,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  content =
    { slug: "Nội-dung-1", title: "Bài 1" }

  protected readonly title = signal('day2');
  name = "Đang muốn rider kick"
  questions = { question1: false,  question2: true }
  students =[
    {
      name : 'Enma',
      rankColor: 'red'
    },

    {
      name : 'Alex',
      rankColor: 'green'
    },

    {
      name : 'Lily',
      rankColor: 'yellow'
    },

    {
      name : 'Sharke',
      rankColor: 'blue'
    },
  ]

  //output
  getData (data: any) {
    console.log(data)
  }

  //bt
  count = 0
  countNumber(data: any) {
    console.log(data)
    this.count++
  }


  //viewchild-component
  @ViewChild ('childCom') childCom !: TemplateView
  callChild() {
    this.childCom.sayhello()
  }

  //viewchilder
  // @ViewChildren('child') children!: QueryList<ChildComponent>;
  // <!-- @for (item of students; track item){
  //      <app-template-view [desc]="name"
  //     [data]="item"
  // ></app-template-view>
  // } -->


  user = [
    { name: 'Emnu', rider: 'Exiad', job: 'Doctor' },
    { name: 'Touma', rider: 'Saber', job: 'Writer' },
    { name: 'Sento', rider: 'Build', job: 'Physicist' }
  ]

}
