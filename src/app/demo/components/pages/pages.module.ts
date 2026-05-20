import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// PrimeNG
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ToolbarModule } from 'primeng/toolbar';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { ToastModule } from 'primeng/toast';

import { EmptyDemoComponent } from './empty/emptydemo.component';
import { PagesRoutingModule } from './pages-routing.module';

@NgModule({
  declarations: [
    
  ],
  imports: [
    CommonModule,
    FormsModule,
PagesRoutingModule,
    TableModule,
    DialogModule,
    ToolbarModule,
    DropdownModule,
    InputTextModule,
    ButtonModule,
    ToastModule
  ]
})
export class PagesModule { }