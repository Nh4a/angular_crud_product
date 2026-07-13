import { Injectable } from '@angular/core';
import { product_type } from '../models/product';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  public index : number = -1;
  // form
  public product: product_type = {
    id: 0,
    name: '',
    category: '',
    sell_price: 0,
    cost_price: 0,
    img_url: '',
  };

  private key: string = 'product_list';
  private product_list: product_type[] = [];

  constructor() {
    this.get_local_storage();
  }

  public set_product() {
    if (
      this.product.name.trim() === '' ||
      this.product.category.trim() === '' ||
      this.product.cost_price <= 0 ||
      this.product.sell_price <= 0 ||
      this.product.img_url.trim() == ''
    ) {
      return alert('Please enter all fields');
    }
    this.product_list.push(this.product);
    this.save_local_storage();
    this.clear_form();
  }

  public delete_by_index(i: number): void {
    if(!confirm('Are you sure you want to delete this product?'))
    {
      this.clear_form();
      return
    }
    this.product_list.splice(i, 1);
    this.save_local_storage();
  }

  public get_product(): product_type[] {
    return this.product_list;
  }

  public update(){


    this.product_list[this.index] = {...this.product};

    this.save_local_storage();
    this.clear_form();
  }

  public set_to_form(i: number) {
    this.product = {...this.product_list[i]};
    this.index=i;
  }
  private get_local_storage() {
    this.product_list = JSON.parse(localStorage.getItem(this.key) || '[]');
  }
  private save_local_storage() {
    localStorage.setItem(this.key, JSON.stringify(this.product_list));
  }
  public clear_form() {
    this.product = {
      id: 0,
      name: '',
      category: '',
      sell_price: 0,
      cost_price: 0,
      img_url: '',
    };
    this.index = -1;
  }
}
