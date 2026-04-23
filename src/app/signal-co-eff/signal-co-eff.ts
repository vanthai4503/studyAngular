import { Component, computed, signal } from '@angular/core';
import { effect } from '@angular/core';

@Component({
  selector: 'app-signal-co-eff',
  imports: [],
  templateUrl: './signal-co-eff.html',
  styleUrl: './signal-co-eff.scss',
})
export class SignalCoEff {
  count = signal(3)

  double = computed(() => this.count() *2)
  set() {
    this.count.set(5)
  }

//Bài tập:
// Yêu cầu
// Tạo 2 signal: price và quantity
// Tạo 1 computed:total = price * quantity
// Hành vi Có 2 button: tăng price và tăng quantity
// UI hiển thị:
// Price: 100
// Quantity: 2
// Total: 200

  price = signal(100)
  quantity = signal(2)

  total = computed(() => this.price() * this.quantity())
  constructor() {
    effect(() => {
    console.log(this.price());
  });
  }




}
