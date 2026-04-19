import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { TasksSummaryModule } from './components/tasks-summary/tasks-summary.module';
import { TasksModule } from './components/tasks/tasks.module';
import { TaskFlowComponent } from './task-flow.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { UserNameLoadingComponent } from './components/navbar/components/user-name-loading/user-name-loading.component';
import { NgxSpinnerModule } from 'ngx-spinner';

@NgModule({
  declarations: [TaskFlowComponent, NavbarComponent, UserNameLoadingComponent],
  imports: [
    CommonModule,
    TasksModule,
    TasksSummaryModule,
    SharedModule,
    NgxSpinnerModule,
  ],
})
export class TaskFlowModule {}
