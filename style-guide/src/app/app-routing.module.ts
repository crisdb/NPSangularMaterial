import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { FormsComponent} from './forms/forms.component';
import { SchematicNavComponent} from './schematic-nav/schematic-nav.component';


const routes: Routes = [
  {
    path: '#/schematicNav',
    component: SchematicNavComponent
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
