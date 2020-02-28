import {Component, OnInit} from '@angular/core';

export interface ITile {
  color: string;
  cols: number;
  headerText: string;
  rows: number;
  text: string;
  componentName: string;
}

@Component({
  selector: 'app-forms',
  templateUrl: 'forms.component.html',
  styleUrls: ['forms.component.scss']
})
export class FormsComponent implements OnInit {
  tiles: Array<ITile>;

// add the names to the array to loop through
  setComponents() {
    this.tiles = new Array<ITile>();
    let components = [];
    components.push('autocomplete');
    components.push('checkbox');
    components.push('datepicker');
    components.push('formfield');
    components.push('input');
    components.push('radiobutton');
    components.push('select');
    components.push('slider');
    components.push('slidetoggle');
    console.log (components);

    components.forEach(component => {
      if (component === 'autocomplete') {
        const headerText = 'Auto Complete';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'checkbox') {
        const headerText = 'Checkbox';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'datepicker') {
        const headerText = 'Date Picker';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'datepicker') {
        const headerText = 'Form Field';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'input') {
        const headerText = 'Input';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'radiobutton') {
        const headerText = 'Radio Button';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'select') {
        const headerText = 'Select';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'slider') {
        const headerText = 'Slider';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
      if (component === 'slidetoggle') {
        const headerText = 'Slide Toggle';
        this.setTile('#ccc', 4, headerText, 'example', 1, component);
      }
    });
  }

  // tslint:disable-next-line:max-line-length
  setTile(color: string, cols: number, headerText: string, text: string, rows: number, componentName: string) {
    const tile = {
      color,
      cols,
      headerText,
      text,
      rows,
      componentName
    };
    // bind this to your html *ngFor
    // @ts-ignore
    this.tiles.push(tile);
    console.log(JSON.stringify(this.tiles));
  }

  ngOnInit(): void {
this.setComponents();
  }
}
