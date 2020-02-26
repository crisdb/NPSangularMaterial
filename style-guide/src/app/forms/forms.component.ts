import { Component, OnInit } from '@angular/core';

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
  headertext: string;
  componentName: string;
  componentTwo: string;
  // componentThree: string;
  // componentFour: string;
  // componentFive: string;
  // componentSix: string;
  // componentSeven: string;
  // componentEight: string;
  // componentNine: string;
}

@Component({
  selector: 'app-forms',
  templateUrl: 'forms.component.html',
  styleUrls: ['forms.component.scss']
})
export class FormsComponent implements OnInit {

  ngOnInit(): void {
  }
  tiles: Tile[] = [
    {text: 'One', cols: 4, rows: 1, color: 'lightblue', headertext: 'Header1', componentName: 'autocomplete', componentTwo: 'checkbox'},
    {text: 'Two', cols: 4, rows: 1, color: 'lightgreen', headertext: 'Header2', componentName: 'datepicker', componentTwo: 'formfield'},
    {text: 'Three', cols: 4, rows: 1, color: 'lightpink', headertext: 'Header3', componentName: 'input', componentTwo: 'radiobutton'},

    {text: 'Four', cols: 4, rows: 1, color: 'lightpink', headertext: 'Header4', componentName: 'select', componentTwo: 'slider'},
    {text: 'Four', cols: 4, rows: 1, color: 'lightpink', headertext: 'Header5', componentName: 'sidetoggle', componentTwo: 'slider'}
];

}
