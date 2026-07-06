import { Component, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
counter:WritableSignal<number>=signal(0)

increment(){
  this.counter.update((value)=>value+1)
}

decrement(){
  if (this.counter()>0) {
    this.counter.update((value)=>value-1)
  }
}
reset(){
  this.counter.set(0)
}
}
