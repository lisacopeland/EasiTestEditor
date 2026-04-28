import { Injectable } from '@angular/core';
import { EasiTest } from '../interfaces/easi-test.interface';
import { EASI_TESTS } from '../mock-data/easi-tests.mock';

@Injectable({
  providedIn: 'root',
})
export class EasiTestService {
  private easiTests: EasiTest[] = [];

  getAll(): EasiTest[] {
    const tests: EasiTest[] = [...EASI_TESTS];
    this.easiTests = tests.sort((a, b) => {
      return a.title.localeCompare(b.title);
    });

    return this.easiTests;
  }

  getById(id: number): EasiTest | undefined {
    return this.easiTests.find((test) => test.id === id);
  }

  getByCode(code: string | null): EasiTest | undefined {
    return this.easiTests.find((test) => test.code === code);
  }

  add(test: EasiTest): EasiTest {
    const nextId = this.getNextId();

    const newTest: EasiTest = {
      ...test,
      id: nextId,
    };

    this.easiTests = [...this.easiTests, newTest];

    return newTest;
  }

  update(id: number, updatedTest: Partial<EasiTest>): EasiTest | undefined {
    const index = this.easiTests.findIndex((test) => test.id === id);

    if (index === -1) {
      return undefined;
    }

    const mergedTest: EasiTest = {
      ...this.easiTests[index],
      ...updatedTest,
      id,
    };

    this.easiTests = [
      ...this.easiTests.slice(0, index),
      mergedTest,
      ...this.easiTests.slice(index + 1),
    ];

    return mergedTest;
  }

  delete(id: number): boolean {
    const originalLength = this.easiTests.length;

    this.easiTests = this.easiTests.filter((test) => test.id !== id);

    return this.easiTests.length !== originalLength;
  }

  private getNextId(): number {
    if (this.easiTests.length === 0) {
      return 1;
    }

    return Math.max(...this.easiTests.map((test) => test.id)) + 1;
  }
}
