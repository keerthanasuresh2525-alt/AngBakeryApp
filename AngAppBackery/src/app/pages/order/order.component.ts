import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {
  order = {
    name: '',
    phone: '',
    address: '',
    cake: '',
    quantity: 1,
    notes: ''
  };

  cakes = ['Chocolate Truffle', 'Red Velvet', 'Strawberry Bliss', 'Black Forest', 'Rainbow Delight'];

  submitOrder() {
    alert(`Thank you for your order, ${this.order.name}! We will deliver ${this.order.quantity} x ${this.order.cake} to ${this.order.address} soon.`);
    console.log('Order submitted:', this.order);
    // Reset form or redirect could go here
    this.order = {
      name: '',
      phone: '',
      address: '',
      cake: '',
      quantity: 1,
      notes: ''
    };
  }
}
