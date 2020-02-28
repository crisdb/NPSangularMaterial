import { Component, OnInit } from '@angular/core';

export interface Tile {
  text: string;
  cols: number;
  rows: number;
  color: string;
  headertext: string;


  componentName: string;
  componentTwo: string;
  componentThree: string;
  componentFour: string;
  componentFive: string;
  componentSix: string;
  componentSeven: string;
  componentEight: string;
  componentNine: string;
}

@Component({
  selector: 'app-forms',
  templateUrl: 'forms.component.html',
  styleUrls: ['forms.component.scss']
})
export class FormsComponent implements OnInit {
  // @ts-ignore
  // @ts-ignore
  tiles: Tile[] = [
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Auto Complete', componentName: 'autocomplete'},
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Checkbox', componentTwo: 'checkbox'},
    {text: 'Example',cols : 4,rows: 1, color: '#ccc', headertext: 'Date Picker', componentThree: 'datepicker'},
    {text: 'Example',cols : 4,rows: 1, color: '#ccc', headertext: 'Form Field', componentFour: 'formfield'},
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Input', componentFive: 'input'},
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Radio Button', componentSix: 'radiobutton'},
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Select', componentSeven: 'select'},
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Slider', componentEight: 'slider'},
    {text: 'Example', cols: 4, rows: 1, color: '#ccc', headertext: 'Slide Toggle', componentNine: 'slidetoggle'}
];

  ngOnInit(): void {
  }

}
