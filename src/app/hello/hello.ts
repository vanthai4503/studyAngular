import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-hello',
  imports: [],
  templateUrl: './hello.html',
  styleUrl: './hello.scss',
})
export class Hello {
  // Bài 1: Sử dụng [class] để thay đổi class dựa trên trạng thái
  // Tạo một button với class "btn" tĩnh.
  // Bind [class]="{'btn-primary': isPrimary, 'btn-secondary': !isPrimary}" dựa trên biến isPrimary (boolean).
  // Thêm logic để toggle isPrimary khi click button.
  // Kết quả: Button thay đổi màu khi click.

  isPrimary = false
  togglePrimary() {
    console.log('đc chưa')
    this.isPrimary = !this.isPrimary
  }


  // Bài 2: Sử dụng ngClass để thêm class có điều kiện mà không thay thế class tĩnh
  // Tạo một div với class tĩnh "card".
  // Sử dụng [ngClass]="{'highlight': isHighlighted, 'shadow': hasShadow}" với 2 biến boolean.
  // Thêm button để toggle các biến này.
  // Kết quả: Div giữ "card" và thêm "highlight" hoặc "shadow" khi cần.

  isHighlighted = false
  hasShadow = false

  toggelChange() {
    this.isHighlighted = !this.isHighlighted
    this.hasShadow = !this.hasShadow
  }



  //style binding
  myStyles = {
  'color': 'white',
  'background-color': 'orange',
  'font-weight': 'bold',
  'border-radius': '8px'
};

  canItalic = true
//bài tập
// Tạo Một thanh Progress Bar (dùng thẻ div bọc ngoài, div con chạy bên trong).Một nút bấm "Tăng tiến độ" (+10%). Một nút bấm "Reset".
// Logic Style Binding:Dùng [style.width.%] để thay đổi chiều dài của thanh nội dung dựa trên biến percent.
// Nâng cao: Nếu percent < 30, thanh màu đỏ. Từ 30 - 70 thanh màu vàng. Trên 70 thanh màu xanh lá. (Dùng [style.backgroundColor]).
// Logic Class Binding:Khi percent === 100, hãy thêm một class tên là is-finished vào cái thẻ bao ngoài để nó tự rung rinh hoặc hiện viền vàng (Gợi ý: dùng [class.is-finished])

  percent = 0

  inrcrease() {
    this.percent = this.percent + 10
    console.log(this.percent)
  }
  resetPercent() {
    this.percent = 0
  }

  error = {
      backgroundColor: "red"
  }

  safe = {
      backgroundColor: "green"
  }

  warning = {
    backgroundColor: "yellow"
  }


}
