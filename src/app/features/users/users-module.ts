import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UsersRoutingModule } from './users-routing-module';
import { UserList } from './components/user-list/user-list';

@NgModule({
  declarations: [UserList],
  imports: [CommonModule, UsersRoutingModule],
})
export class UsersModule {}
