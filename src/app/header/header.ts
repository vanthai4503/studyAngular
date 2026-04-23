import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  isLogin = true
  clickIf() {
    this.isLogin = !this.isLogin
  }

  //@for
  list = [1,2,3,4]

}
