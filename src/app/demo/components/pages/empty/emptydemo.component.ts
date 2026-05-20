import { Component } from '@angular/core';

@Component({
  selector: 'app-emptydemo',
  templateUrl: './emptydemo.component.html'
})
export class EmptyDemoComponent {

  // DATA
  users: any[] = [];
  user: any = {};
  selectedUsers: any[] = [];
  roles: any[] = [];

  // UI STATE
  userDialog: boolean = false;

  constructor() {
    // fake data (évite erreur vide)
    this.roles = [
      { label: 'Admin', value: 'ADMIN' },
      { label: 'User', value: 'USER' }
    ];

    this.users = [
      { id: 1, firstName: 'Ali', lastName: 'Ben', email: 'ali@test.com', phoneNumber: '123', role: 'ADMIN' }
    ];
  }

  // OPEN CREATE
  openNew() {
    this.user = {};
    this.userDialog = true;
  }

  // SAVE (create or update)
  saveUser() {
    if (this.user.id) {
      const index = this.users.findIndex(u => u.id === this.user.id);
      this.users[index] = this.user;
    } else {
      this.user.id = Date.now();
      this.users.push(this.user);
    }

    this.userDialog = false;
    this.user = {};
  }

  // DELETE SELECTED
  deleteSelectedUsers() {
    this.users = this.users.filter(u => !this.selectedUsers.includes(u));
    this.selectedUsers = [];
  }

  // DELETE ONE
  deleteUser(user: any) {
    this.users = this.users.filter(u => u.id !== user.id);
  }

  // FILTER GLOBAL
  onGlobalFilter(table: any, event: Event) {
    const input = event.target as HTMLInputElement;
    table.filterGlobal(input.value, 'contains');
  }
}