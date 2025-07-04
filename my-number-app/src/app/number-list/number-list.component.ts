import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-number-list',
  templateUrl: './number-list.component.html',
  styleUrls: ['./number-list.component.css']
})
export class NumberListComponent implements OnInit
{
  @Input() numbers: number[] = [];
  @Input() title: string = '';

  constructor() { }

  ngOnInit(): void
  {}
}
