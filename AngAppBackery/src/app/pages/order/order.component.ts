import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../../firebase';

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

  saving = false;

  cakes = ['Chocolate Truffle', 'Red Velvet', 'Strawberry Bliss', 'Black Forest', 'Rainbow Delight'];

  async submitOrder() {
    this.saving = true;
    try {
      await addDoc(collection(db, 'orders'), {
        ...this.order,
        createdAt: serverTimestamp()
      });
      alert(`Thank you for your order, ${this.order.name}! We will deliver ${this.order.quantity} x ${this.order.cake} to ${this.order.address} soon.`);
      this.order = { name: '', phone: '', address: '', cake: '', quantity: 1, notes: '' };
    } catch (error) {
      console.error('Could not save order:', error);
      alert('Sorry, your order could not be saved. Please try again.');
    } finally {
      this.saving = false;
    }
  }
}