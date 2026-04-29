import { Component, inject, OnInit, Signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { decrement, increment, reset } from '../../ngrx/counter.actions';

@Component({
  selector: 'app-ngrx-counter',
  standalone: false,
  templateUrl: './ngrx-counter.html',
  styleUrl: './ngrx-counter.scss',
})
export class NgrxCounter implements OnInit {

  private readonly store : Store<{count: number}> = inject(Store);
  count: Signal<number> = this.store.selectSignal((state) => state.count);

  constructor() {}

  ngOnInit(): void {

  }

  public increment(): void  {
    this.store.dispatch(increment());
  }

  public decrement(): void {
    this.store.dispatch(decrement());
  }

  public reset(): void {
    this.store.dispatch(reset())
  }

}
