import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { signal } from '@angular/core';

@Component({
  selector: 'app-content',
  imports: [FormsModule],
  templateUrl: './content.html',
  styleUrl: './content.scss',
})
export class Content {


  // / Tên 'slug' phải khớp với path: 'article/:slug' trong app.routes.ts
  @Input() slug!: string;

  // Sử dụng Signal (đặc sản Angular 19) để lưu trữ slug
  contentSlug = signal<string>('');

  ngOnInit() {
    console.log('Slug nhận được từ URL:', this.slug);
  }


  obj = {
    name :"Emu",
    age: 24,
    job: "doctor"
  }

  // đổi ảnh khi click
  anh = "/asset/img/tieuvu.jpg"
  changeImg() {
    this.anh =  this.anh === "/asset/img/quy.png" ? "/asset/img/tieuvu.jpg" : "/asset/img/quy.png"
  }

  // đếm số: có 2 nút + - khi bấm text thay đổi theo số ko đc nhỏ hơn 0
  number = 0
  increase () {
    this.number++
  }

  reduce() {
    this.number--
  }

  //thay đổi text khi click
  text = "hello"
  changetext () {
    this.text = "sao lại đổi r"
  }

  //Gõ gì trong input → hiển thị ngay bên dưới
  typeTS = "text" //proprety
  inputText = "Nhập đi"
  realtimeInput(event : Event) {
    const element = event.target as HTMLInputElement // cái as này là ép kiểu vì value ko có trong event.target
    console.log(event.target)
    this.inputText = element.value
  }


  //ẩn hiện text khi click
  textToggle = "Ẩn hiện"
  toggleCLick() {
    this.textToggle =  this.textToggle === "" ? "Ẩn hiện" : ""
  }
  isHiden = true
  styletoggle() {
    this.isHiden = !this.isHiden
  }

  //two binding
  //c1: ngmodule
  ngText = ''

  //bài tập two way binding
  //1 Có input có text Gõ chữ thường → hiển thị CHỮ HOA
  textExe1 = ""

  //2 Có 2 input tên tuổi khi gõ hiển thị và 1 button khi nhấn sẽ reset lại cả input và text bên dưới
  exe2Name= ""
  exe2Age = ""

  resetBtn() {
    this.exe2Name= ""
    this.exe2Age = ""
  }

}
