import { Component, OnInit } from '@angular/core';

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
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

  ngOnInit(): void {
  }
  // @ts-ignore
  // @ts-ignore
  tiles: Tile[] = [
    {text: 'One',  cols: 4, rows: 1, color: '#ccc', headertext: 'Auto Complete', componentName: 'autocomplete'},
    {text: 'Two',  cols: 4, rows: 1, color: '#ccc', headertext: 'Checkbox', componentTwo: 'checkbox'},
    {text: 'Three',cols : 4,rows: 1, color: '#ccc', headertext: 'Date Picker', componentThree: 'datepicker'},
    {text: '4',cols : 4,rows: 1, color: '#ccc', headertext: 'Form Field', componentFour: 'formfield'},
    {text: '5', cols: 4, rows: 1, color: '#ccc', headertext: 'Input', componentFive: 'input'},
    {text: '6', cols: 4, rows: 1, color: '#ccc', headertext: 'Radio Button', componentSix: 'radiobutton'},
    {text: '7', cols: 4, rows: 1, color: '#ccc', headertext: 'Select', componentSeven: 'select'},
    {text: '8', cols: 4, rows: 1, color: '#ccc', headertext: 'Slider', componentEight: 'slider'},
    {text: '9', cols: 4, rows: 1, color: '#ccc', headertext: 'Slide Toggle', componentNine: 'slidetoggle'}
];

}
