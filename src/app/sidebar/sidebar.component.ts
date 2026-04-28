import { Component, inject, OnInit } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { EasiTest } from '../interfaces/easi-test.interface';
import { EasiTestService } from '../services/easi-test.service';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, MatDividerModule, MatListModule, RouterLink],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent implements OnInit {
  private easiTestService = inject(EasiTestService);
  easiTests: EasiTest[] = [];

  ngOnInit() {
    console.log('hi from home component');
    this.easiTests = this.easiTestService.getAll();
  }

  selectTest(code: string) {
    console.log('user clicked ', code);
  }
}
