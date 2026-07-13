import { Component } from '@angular/core';
import { product_type } from '../../models/product';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../service/product-service';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  constructor(public productService: ProductService) {}

  on_save() {
    this.productService.set_product();
  }

}
