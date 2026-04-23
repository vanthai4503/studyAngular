import { Component, inject } from '@angular/core';
import { CardSerive } from '../card-serive';
import { DependencyInjectionChild } from '../dependency-injection-child/dependency-injection-child';

@Component({
  selector: 'app-dependency-injection',
  // providers: [CardSerive], // nếu muốn tạo cái riêng kiểu ghi đè thì dùng cái này
  imports: [DependencyInjectionChild],
  templateUrl: './dependency-injection.html',
  styleUrl: './dependency-injection.scss',
})
export class DependencyInjection {
  //bị động
  protected cardSerive = inject(CardSerive)

  addDep() {
    this.cardSerive.addItem('test')
  }

  //chủ động à thg ko có singal nhé hàm luôn cái này t làm vd thôi
  // get() {
  //   this.cardSerive.getCard()
  // }


  //tương tác giữa 2 component: coi thg này là cha

  title = 'Hello từ cha';

  sayHello() {
    console.log('Cha nói hello');
  }
}
