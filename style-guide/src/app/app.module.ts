import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { FlexLayoutModule } from '@angular/flex-layout';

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
  MatNativeDateModule,
  MatRadioModule,
  MatSliderModule,
  MatSlideToggleModule,
  MatTableModule,
  MatMenuModule,
  MatCardModule,
  MatStepperModule, MatTabsModule, MatChipsModule, MatProgressSpinnerModule, MatDialogModule, MatPaginatorModule, MatSortModule,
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
import { FormsModule} from '@angular/forms';
import { ButtonsComponent } from './buttons-interactions/buttons/buttons.component';
import { ButtonsInteractionsComponent } from './buttons-interactions/buttons-interactions.component';
import { DatatablesComponent } from './datatables/datatables.component';
import { LayoutComponent } from './layout/layout.component';
import { NavigationComponent } from './navigation/navigation.component';
import { StyleGuideComponent } from './style-guide/style-guide.component';
import { PopupsComponent } from './popups/popups.component';
import { MenuComponent } from './navigation/menu/menu.component';
import { SidenavComponent } from './navigation/sidenav/sidenav.component';
import { ToolbarComponent } from './navigation/toolbar/toolbar.component';
import { CardComponent } from './layout/card/card.component';
import { DividerComponent } from './layout/divider/divider.component';
import { ExpansionPanelComponent } from './layout/expansion-panel/expansion-panel.component';
import { StepperComponent } from './layout/stepper/stepper.component';
import { TabsComponent } from './layout/tabs/tabs.component';
import { ChipsComponent } from './buttons-interactions/chips/chips.component';
import { ProgressSpinnerComponent } from './buttons-interactions/progress-spinner/progress-spinner.component';
import { SnackbarComponent } from './popups/snackbar/snackbar.component';
import { PaginatorComponent, } from './datatables/paginator/paginator.component';
import { SortHeaderComponent } from './datatables/sort-header/sort-header.component';
import { TableComponent } from './datatables/table/table.component';
import { DialogComponent } from './popups/dialog/dialog.component';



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
    PopupsComponent,
    MenuComponent,
    SidenavComponent,
    ToolbarComponent,
    CardComponent,
    DividerComponent,
    ExpansionPanelComponent,
    StepperComponent,
    TabsComponent,
    ChipsComponent,
    ProgressSpinnerComponent,
    SnackbarComponent,
    PaginatorComponent,
    SortHeaderComponent,
    TableComponent,
    DialogComponent,
    TableComponent,

  ],
  entryComponents: [
    DialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FontAwesomeModule,
    FormsModule,
    FlexLayoutModule,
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
    MatTableModule,
    MatMenuModule,
    MatCardModule,
    MatStepperModule,
    MatTabsModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatPaginatorModule,
    MatSortModule
  ],
  providers: [
    { provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, useValue: { appearance: 'fill' } },
  ],
  bootstrap: [AppComponent],
})
export class AppModule { }
