import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EasiTestService } from '../services/easi-test.service';
import { EasiTest } from '../interfaces/easi-test.interface';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit {
  private easiTestService = inject(EasiTestService);
  easiTests: EasiTest[] = [];

  ngOnInit() {
    console.log('hi from home component');
    this.easiTests = this.easiTestService.getAll();
  }
}
