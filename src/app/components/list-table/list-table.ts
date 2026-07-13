import { Component } from '@angular/core';
import { ProductService } from '../../service/product-service';
import { product_type } from '../../models/product';

@Component({
  selector: 'app-list-table',
  imports: [],
  templateUrl: './list-table.html',
  styleUrl: './list-table.css',
})
export class ListTable {
  product_list: product_type[]= []
  constructor(protected productService: ProductService) {
    this.product_list = productService.get_product();
  }

}
