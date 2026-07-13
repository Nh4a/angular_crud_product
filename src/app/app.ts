import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductForm } from './components/product-form/product-form';
import { ListTable } from './components/list-table/list-table';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductForm, ListTable],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('pos_system');
}
