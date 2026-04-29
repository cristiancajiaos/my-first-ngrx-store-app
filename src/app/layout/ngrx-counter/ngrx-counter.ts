import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-ngrx-counter',
  standalone: false,
  templateUrl: './ngrx-counter.html',
  styleUrl: './ngrx-counter.scss',
})
export class NgrxCounter implements OnInit {

  count$: Observable<number>;

  constructor() {}

  ngOnInit(): void {

  }

  public increment(): void  {

  }

  public decrement(): void {

  }

  public reset(): void {
    
  }

}
