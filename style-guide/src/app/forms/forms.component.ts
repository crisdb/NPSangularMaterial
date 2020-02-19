import { Component, OnInit } from '@angular/core';
import { AutocompleteComponent } from './autocomplete/autocomplete.component';
import { CheckboxComponent} from './checkbox/checkbox.component';

@Component({
  selector: 'app-forms',
  templateUrl: 'forms.component.html',
  styleUrls: ['forms.component.scss']
})
export class FormsComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
