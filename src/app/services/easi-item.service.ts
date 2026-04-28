import { Injectable } from '@angular/core';
import { EasiItem } from '../interfaces/easi-item.interface';
import { BAL_items, VPRD_items } from '../mock-data/easi-items.mock';

@Injectable({
  providedIn: 'root',
})
export class EasiItemService {
  private itemsByCode = new Map<string, EasiItem[]>();

  getAll(code: string): EasiItem[] {
    let items: EasiItem[] = [];
    if (code === 'BAL') {
      items = BAL_items;
    } else if (code === 'VPRD') {
      items = VPRD_items;
    }
    this.itemsByCode.set(this.normalizeCode(code), items);
    return items;
  }

  getById(code: string, id: number): EasiItem | undefined {
    return this.getAll(code).find((item) => item.id === id);
  }

  add(code: string, item: EasiItem): EasiItem {
    const items = this.getAll(code);

    const newItem: EasiItem = {
      ...item,
      id: this.getNextId(items),
    };

    this.itemsByCode.set(this.normalizeCode(code), [...items, newItem]);

    return newItem;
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
    const items = this.getAll(code);
    const filteredItems = items.filter((item) => item.id !== id);

    this.itemsByCode.set(this.normalizeCode(code), filteredItems);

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
