import { Component } from '@angular/core';

type User = {
  name: string,
  job ?:string
}

interface User1 {

}

@Component({
  selector: 'app-typescript',
  imports: [],
  templateUrl: './typescript.html',
  styleUrl: './typescript.scss',
})
export class Typescript {
  public currentUser: User = {
       name: 'Emu'
   }

   private hello = "a" //nếu dùng private chỉ dùng đc ts

   protected nam = 'hello' // cũng gần giống thg private html ko dùng đc nhưng có thể
   // dùng cho thg con đc nhưng chỉ ở ts thôi html cũng cút :)

}
