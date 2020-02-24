import { Component, OnInit } from '@angular/core';
interface Food {
  value: string;
  viewValue: string;
}
@Component({
  selector: 'app-select',
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.scss']
})
export class SelectComponent implements OnInit {
 // @ts-ignore
  parks: Park[] = [
    {value: 'tetons-0', viewValue: 'Tetons'},
    {value: 'sequoia', viewValue: 'Sequoia'},
    {value: 'everglades', viewValue: 'Everglades'}
  ];
  constructor() { }

  ngOnInit() {
  }

}
