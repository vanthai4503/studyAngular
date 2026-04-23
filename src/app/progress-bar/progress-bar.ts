import { Component, EventEmitter, output, Output } from '@angular/core';
import { Input } from '@angular/core';
@Component({
  selector: 'app-progress-bar',
  imports: [],
  templateUrl: './progress-bar.html',
  styleUrl: './progress-bar.scss',
})
export class ProgressBar {
  @Input() desc: string = ''

//Bài tập
//Thành phần: Component Cha (AppComponent): Chứa một mảng các Object sinh viên.
//            Component Con (StudentCardComponent): Hiển thị thông tin của một sinh viên duy nhất.
// Yêu cầu cụ thể: Thằng Con có một @Input nhận vào một Object tên là data.
// Thằng Con có một @Input nhận vào một String tên là rankColor (để tô màu cho danh hiệu).
// Thằng Cha dùng vòng lặp để hiển thị danh sách 3 sinh viên từ mảng.
   @Input() data : any = {}

   //output
  //  @Output() sendata = new EventEmitter<number>()
  sendata = output<number>()

   send() {
    this.sendata.emit(222)
   }

//bài tập
// Yêu cầu chi tiết :
// 1. Tạo 2 component
// Component cha (App): Có 1 biến để lưu số đếm (count) / Hiển thị giá trị count ra màn hình
// Component con (Button) : Hiển thị 1 nút bấm (button)
// 2. Hành vi
// 👉 Khi người dùng: Click vào button (ở component con)
// 👉 Thì: Component con phải gửi 1 event lên component cha
// 👉 Sau đó: Component cha nhận event -> tăng giá trị count lên 1 -> UI cập nhật theo
// 3. Hiển thị
// Màn hình phải có: Một số (count) Một button
// ⚠️ Điều kiện bắt buộc
// Phải dùng Output để giao tiếp (không được gọi trực tiếp)
// Component con KHÔNG được tự thay đổi count
// Logic tăng count phải nằm ở component cha

   coutData = output<any>()

   cout () {
    this.coutData.emit("Gửi rồi đó")
   }


}
