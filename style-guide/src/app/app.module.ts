import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

import {
    MatButtonModule,
    MatButtonToggleModule,
    MatIconModule,
    MatListModule,
    MatSidenavModule,
    MatFormFieldModule,
    MatSelectModule,
    MatToolbarModule,
    MatExpansionModule,
    MatAutocompleteModule,
    MAT_FORM_FIELD_DEFAULT_OPTIONS,
    MatInputModule,
    MatGridListModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule, MatRadioModule, MatSliderModule, MatSlideToggleModule, MatTableModule,
} from '@angular/material';

import { MatBadgeModule} from '@angular/material/badge';
import { ReactiveFormsModule} from '@angular/forms';
import { AutocompleteComponent } from './forms/autocomplete/autocomplete.component';
import { CheckboxComponent } from './forms/checkbox/checkbox.component';
import { DatepickerComponent } from './forms/datepicker/datepicker.component';
import { FormfieldComponent } from './forms/formfield/formfield.component';
import { InputComponent } from './forms/input/input.component';
import { RadiobuttonComponent } from './forms/radiobutton/radiobutton.component';
import { SelectComponent } from './forms/select/select.component';
import { SliderComponent } from './forms/slider/slider.component';
import { SidetoggleComponent } from './forms/sidetoggle/sidetoggle.component';
import { FormsComponent } from './forms/forms.component';
import { SchematicNavComponent } from './schematic-nav/schematic-nav.component';
import { LayoutModule } from '@angular/cdk/layout';
import {FormsModule} from '@angular/forms';
import { ButtonsComponent } from './buttons/buttons.component';
import { ButtonsInteractionsComponent } from './buttons-interactions/buttons-interactions.component';
import { DatatablesComponent } from './datatables/datatables.component';
import { LayoutComponent } from './layout/layout.component';
import { NavigationComponent } from './navigation/navigation.component';
import { StyleGuideComponent } from './style-guide/style-guide.component';
import { PopupsComponent } from './popups/popups.component';


@NgModule({
  declarations: [
    AppComponent,
    AutocompleteComponent,
    CheckboxComponent,
    DatepickerComponent,
    FormfieldComponent,
    InputComponent,
    RadiobuttonComponent,
    SelectComponent,
    SliderComponent,
    SidetoggleComponent,
    FormsComponent,
    SchematicNavComponent,
    ButtonsComponent,
    ButtonsInteractionsComponent,
    DatatablesComponent,
    LayoutComponent,
    NavigationComponent,
    StyleGuideComponent,
    PopupsComponent
  ],
    imports: [
        BrowserModule,
        AppRoutingModule,
        BrowserAnimationsModule,
        FontAwesomeModule,
        FormsModule,

        MatBadgeModule,
        MatButtonModule,
        MatButtonToggleModule,
        MatIconModule,
        MatListModule,
        MatSidenavModule,
        MatFormFieldModule,
        MatSelectModule,
        MatSidenavModule,
        MatToolbarModule,
        MatExpansionModule,
        MatAutocompleteModule,
        ReactiveFormsModule,
        MatInputModule,
        MatGridListModule,
        LayoutModule,
        MatCheckboxModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatRadioModule,
        MatSliderModule,
        MatSlideToggleModule,
        MatTableModule
    ],
  providers: [
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'fill' } },
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
