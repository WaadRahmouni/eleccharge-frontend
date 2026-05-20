import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Component
import { EmptyDemoComponent } from './emptydemo.component';

// PrimeNG Modules
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';

// Services
import { MessageService } from 'primeng/api';
import { EmptyDemoRoutingModule } from './emptydemo-routing.module';

@NgModule({
  declarations: [EmptyDemoComponent],
  imports: [
    CommonModule,
    FormsModule,
EmptyDemoRoutingModule,
    
    ToastModule,
    ToolbarModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    DialogModule,
    DropdownModule
  ],
  providers: [MessageService],
  exports: [EmptyDemoComponent]
})
export class EmptyDemoModule {}