import { Injectable } from '@angular/core';
import { EasiItem } from '../interfaces/easi-item.interface';
import { BAL_items, VPRD_items } from '../mock-data/easi-items.mock';

@Injectable({
  providedIn: 'root',
})
export class EasiItemService {
  private itemsByCode = new Map<string, EasiItem[]>();

  getAll(code: string): EasiItem[] {
    const normalizedCode = this.normalizeCode(code);

    if (!this.itemsByCode.has(normalizedCode)) {
      const items = this.loadMockItems(normalizedCode);
      this.itemsByCode.set(normalizedCode, items);
    }

    return this.itemsByCode.get(normalizedCode)!;
  }

  private loadMockItems(code: string): EasiItem[] {
    if (code === 'VPRD') {
      return [...VPRD_items];
    }

    if (code === 'BAL') {
      return [...BAL_items];
    }

    return [];
  }
  getById(code: string, id: number): EasiItem | undefined {
    return this.getAll(code).find((item) => item.id === id);
  }

  update(code: string, id: number, updatedItem: Partial<EasiItem>): EasiItem | undefined {
    const items = this.getAll(code);
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      return undefined;
    }

    const mergedItem: EasiItem = {
      ...items[index],
      ...updatedItem,
      id,
    };

    this.itemsByCode.set(this.normalizeCode(code), [
      ...items.slice(0, index),
      mergedItem,
      ...items.slice(index + 1),
    ]);

    return mergedItem;
  }

  delete(code: string, id: number): boolean {
    // TODO: should Items get a new stem number?
    const normalizedCode = this.normalizeCode(code);
    const items = this.itemsByCode.get(normalizedCode) ?? this.getAll(normalizedCode);

    const filteredItems = items.filter((item) => item.id !== id);

    this.itemsByCode.set(normalizedCode, filteredItems);

    return filteredItems.length !== items.length;
  }

  private getNextId(items: EasiItem[]): number {
    if (items.length === 0) {
      return 1;
    }

    return Math.max(...items.map((item) => item.id)) + 1;
  }

  private normalizeCode(code: string): string {
    return code.trim().toUpperCase();
  }
}
