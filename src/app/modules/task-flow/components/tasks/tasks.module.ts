import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { TaskComponent } from './components/task/task.component';
import { TasksComponent } from './tasks.component';
import { CommonModule } from '@angular/common';
import { EmptyContentComponent } from './components/empty-content/empty-content.component';
import { TaskLoadingComponent } from './components/task-loading/task-loading.component';

@NgModule({
  declarations: [TasksComponent, TaskComponent, EmptyContentComponent, TaskLoadingComponent],
  imports: [CommonModule, SharedModule],
  exports: [TasksComponent],
})
export class TasksModule {}
