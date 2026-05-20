import { Component, OnInit } from '@angular/core';
import { MessageService, PrimeIcons } from 'primeng/api';
import { PlugType } from 'src/app/models/plug-type.model';
import { PlugTypeService } from 'src/app/services/plug-type.service';

@Component({
    templateUrl: './timelinedemo.component.html',
    styleUrls: ['./timelinedemo.scss']
})
export class TimelineDemoComponent implements OnInit {

    plugTypeDialog = false;
  deleteDialog = false;
  deleteManyDialog = false;

  plugTypes: PlugType[] = [];
  plugType: PlugType = {} as PlugType;

  selected: PlugType[] = [];
  submitted = false;

  constructor(
    private service: PlugTypeService,
    private messageService: MessageService
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(res => this.plugTypes = res);
  }

  openNew() {
    this.plugType = {} as PlugType;
    this.submitted = false;
    this.plugTypeDialog = true;
  }

  edit(p: PlugType) {
    this.plugType = { ...p };
    this.plugTypeDialog = true;
  }

  save() {
    this.submitted = true;
    if (!this.plugType.name?.trim()) return;

    if (this.plugType.id) {
      this.service.update(this.plugType.id, this.plugType)
        .subscribe(() => {
          this.messageService.add({ severity: 'success', summary: 'Updated' });
          this.load();
        });
    } else {
      this.service.create(this.plugType)
        .subscribe(() => {
          this.messageService.add({ severity: 'success', summary: 'Created' });
          this.load();
        });
    }

    this.plugTypeDialog = false;
  }

  delete(p: PlugType) {
    this.service.delete(p.id!).subscribe(() => {
      this.messageService.add({ severity: 'success', summary: 'Deleted' });
      this.load();
    });
  }

  deleteSelected() {
    this.selected.forEach(p => {
      if (p.id) this.service.delete(p.id).subscribe();
    });

    this.messageService.add({ severity: 'success', summary: 'Deleted' });
    this.selected = [];
    this.load();
  }

  hideDialog() {
    this.plugTypeDialog = false;
  }
}