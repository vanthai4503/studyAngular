import { Component, inject } from '@angular/core';
import { ReactiveFormsModule ,FormControl,FormGroup, Validators} from '@angular/forms';
import { FormBuilder } from '@angular/forms';
import { email } from '@angular/forms/signals';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.scss',
})
export class ReactiveForms {
  // userForm = new FormGroup({
  //   userName: new FormControl<string>('', {
  //     nonNullable:true,
  //     validators: [Validators.required,Validators.minLength(3),Validators.maxLength(8)]
  //   }),
  //   email: new FormControl<string>('', [Validators.required,Validators.email])
  // })

  // name = 'hello'
  // userForm = this.fb.group({
  //   userName: ['', [Validators.required, Validators.maxLength(9)]],
  //   email: ['', [Validators.required, Validators.email]],
  //   itemForm: this.fb.group({
  //     radioItem: ['', Validators.required]
  //   }),
  //   area :['siêu dài',[Validators.required,Validators.maxLength(12)]]
  // })

  // onSubmit() {
  //   if(this.userForm.valid) {
  //     console.log(this.userForm.value)
  //      this.userForm.patchValue({
  //       userName:'test',

  //     })
  //   }
  // }
  private fb = inject(FormBuilder)

//Bạn hãy tạo một Form đăng ký đơn giản với các trường thông tin sau:
// 1. Các trường dữ liệu (Fields)
// Họ tên (Input Text): Bắt buộc nhập.
// Email (Input Email): Bắt buộc nhập và phải đúng định dạng email.
// Khóa học (Select): Cho chọn giữa: Angular, React, Vue. (Mặc định chọn Angular).
// Trình độ (Radio): Có 2 lựa chọn: Người mới (Beginner) và Đã có nền tảng (Advanced).
// Kỹ năng bổ trợ (Checkbox): Cho người dùng tích chọn: HTML/CSS và JavaScript.
// Cam kết (Single Checkbox): "Tôi đồng ý với điều khoản".
// 2. Các yêu cầu bắt buộc (Validation & UI)
// Màu sắc cảnh báo (Đỏ/Xanh):
// Nếu ô Họ tên bị trống hoặc nhập dưới 5 ký tự: Hiện viền đỏ hoặc dòng chữ báo lỗi màu đỏ phía dưới.
// Nếu nhập đúng và hợp lệ: Hiện viền xanh cho ô input đó.
// Trạng thái Nút bấm (Submit):
// Nút "Đăng ký" phải bị Disabled (không cho bấm) nếu Form chưa hợp lệ hoặc chưa tích chọn ô "Cam kết".
// Logic Reset:
// Sau khi bấm "Đăng ký", hiển thị một thông báo alert giá trị đã nhập và dùng reset()
// để đưa form về trạng thái ban đầu (Khóa học vẫn phải là 'Angular', Trình độ về 'Beginner').


  signForm = this.fb.nonNullable.group({
    name: ['',[Validators.required,Validators.minLength(5)]],
    email: ['',[Validators.required,Validators.email]],
    course:['Angular'],
    level:['Beginner'],
    skill: [''],
    commit: ['']
  })

  btnPost() {
    if(this.signForm.valid){
      alert(JSON.stringify( this.signForm.value,null,4))
      console.log(this.signForm.value)
      this.signForm.reset()
    }
  }

  //array

  taskForm = this.fb.nonNullable.group({
    title: [''],
    // Khai báo mảng subTasks, ban đầu để trống [] hoặc có sẵn 1 cái
    subTasks: this.fb.array([
      this.fb.control('') // Công việc con đầu tiên
    ])
  });

  // Dùng Getter (cái 'get' nãy mình nói) để lấy mảng ra dùng ở HTML
  get subTasks() {
    return this.taskForm.controls.subTasks;
  }

  // Hàm để thêm một ô nhập mới
  addSubTask() {
    this.subTasks.push(this.fb.control(''));
  }

  // Hàm để xóa một ô nhập tại vị trí bất kỳ
  removeSubTask(index: number) {
    this.subTasks.removeAt(index);
  }
}

