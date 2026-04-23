import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CardSerive {
  // cardUser = signal({name: 'pokemon', id:1,color:'red',backgroundColor:'green'})
  cardUser = signal(['pokemon','zelda'])

  // getCard() {
  //   console.log(this.cardUser().name)
  // }

  addItem (item: string) {
    this.cardUser.update(current=> [...current,item])
  }
}
