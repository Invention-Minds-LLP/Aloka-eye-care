import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideActions } from './shared/side-actions';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideActions],
  template: '<router-outlet /><app-side-actions />',
})
export class App {}
