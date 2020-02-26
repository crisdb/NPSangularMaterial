import { Component, OnInit } from '@angular/core';

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
  headertext: string;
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
    {text: 'One', cols: 4, rows: 1, color: 'lightblue', headertext: 'Header1'},
    {text: 'Two', cols: 4, rows: 1, color: 'lightgreen', headertext: 'Header2'},
    {text: 'Three', cols: 4, rows: 1, color: 'lightpink', headertext: 'Header3'},
    {text: 'Four', cols: 4, rows: 1, color: '#DDBDF1', headertext: 'Header4'},
  ];

}
