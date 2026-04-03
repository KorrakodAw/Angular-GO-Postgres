import { Component } from '@angular/core';
import { RouterModule } from '@angular/router'; // 1. สำคัญมาก: ต้อง import ตัวนี้ถึงจะใช้ routerLink ได้
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterModule, CommonModule], // 2. เพิ่ม RouterModule ที่นี่
  template: `
    <nav class="navbar">
      <div class="nav-brand">
        <span class="logo">🚀 TaskMaster</span>
        <span class="user-badge">Book (CPE NU)</span>
      </div>

      <ul class="nav-links">
        <li>
          <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
            >Home</a
          >
        </li>
        <li>
          <a routerLink="/about" routerLinkActive="active">About Me</a>
        </li>
      </ul>
    </nav>
  `,
  styles: `
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.8rem 2rem;
      background: #1a202c; /* สีเข้มโทนเดียวกับ TodoPage */
      color: white;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      gap: 15px;
    }

    .logo {
      font-size: 1.4rem;
      font-weight: 800;
      letter-spacing: -0.5px;
    }

    .user-badge {
      font-size: 0.75rem;
      background: rgba(255, 255, 255, 0.1);
      padding: 4px 12px;
      border-radius: 20px;
      color: #cbd5e0;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .nav-links {
      display: flex;
      list-style: none;
      gap: 20px;
      margin: 0;
      padding: 0;
    }

    .nav-links a {
      text-decoration: none;
      color: #a0aec0;
      font-weight: 600;
      font-size: 0.95rem;
      padding: 8px 12px;
      border-radius: 8px;
      transition: all 0.2s ease;
    }

    .nav-links a:hover {
      color: white;
      background: rgba(255, 255, 255, 0.05);
    }

    /* สไตล์สำหรับลิงก์ที่กำลังเปิดอยู่ (Active) */
    .nav-links a.active {
      color: white;
      background: #007bff;
      box-shadow: 0 4px 10px rgba(0, 123, 255, 0.3);
    }

    @media (max-width: 600px) {
      .navbar {
        padding: 1rem;
        flex-direction: column;
        gap: 15px;
      }
      .user-badge {
        display: none; /* ซ่อน badge ในมือถือเพื่อให้ไม่รก */
      }
    }
  `,
})
export class NavBarComponent {}
