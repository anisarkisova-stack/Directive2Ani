import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  title: string;
  price: number;
  inStock: boolean;
}

interface User {
  name: string;
  role: 'admin' | 'user' | 'guest';
  isActive: boolean;
}

interface Message {
  type: 'success' | 'warning' | 'error';
  message: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
})
export class App {

  // ── დავალება 1 ──
  status: 'loading' | 'success' | 'error' = 'loading';
  successData = { name: 'Ani', email: 'ani@example.com' };
  errorText = 'მონაცემები ვერ ჩაიტვირთა';

  setStatus(s: 'loading' | 'success' | 'error') {
    this.status = s;
  }

  // ── დავალება 2 ──
  products: Product[] = [
    { title: 'ლეპტოპი', price: 1200, inStock: true },
    { title: 'მაუსი', price: 25, inStock: false },
    { title: 'კლავიატურა', price: 80, inStock: true },
    { title: 'მონიტორი', price: 350, inStock: false },
  ];

  // ── დავალება 4 ──
  viewMode: 'list' | 'grid' = 'list';

  // ── დავალება 5 ──
  user: User = { name: 'გიორგი', role: 'admin', isActive: true };

  setRole(role: 'admin' | 'user' | 'guest') {
    this.user = { ...this.user, role };
  }

  toggleActive() {
    this.user = { ...this.user, isActive: !this.user.isActive };
  }

  // ── დავალება 6 ──
  msg: Message = { type: 'success', message: 'მოქმედება წარმატებით შესრულდა!' };

  setMsgType(type: 'success' | 'warning' | 'error') {
    const texts = {
      success: 'მოქმედება წარმატებით შესრულდა!',
      warning: 'ყურადღება! შეამოწმეთ მონაცემები.',
      error: 'შეცდომა! სცადეთ თავიდან.',
    };
    this.msg = { type, message: texts[type] };
  }
}