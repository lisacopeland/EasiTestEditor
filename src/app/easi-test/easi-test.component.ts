import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EasiTest } from '../interfaces/easi-test.interface';
import { EasiItemService } from '../services/easi-item.service';
import { EasiItem } from '../interfaces/easi-item.interface';
import { EasiTestService } from '../services/easi-test.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';

interface EasiItemCard {
  order: number;
  title: string;
  imageSrc?: string;
  items: EasiItem[];
}
@Component({
  selector: 'app-easi-test',
  imports: [MatButtonModule, MatCardModule, MatIconModule],
  templateUrl: './easi-test.component.html',
  styleUrl: './easi-test.component.scss',
})
export class EasiTestComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private easiItemService = inject(EasiItemService);
  private easiTestService = inject(EasiTestService);
  private dialog = inject(MatDialog);

  easiTest: EasiTest | undefined;
  easiItems: EasiItem[] = [];

  code: string | null = null;
  itemGroups: EasiItemCard[] = [];
  concertoBaseUrl = 'https://www.dev.easitests.com';

  constructor() {
    console.log('code:', this.code);
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.code = params.get('code');

      if (this.code) {
        this.easiTest = this.easiTestService.getByCode(this.code);
        this.easiItems = this.easiItemService.getAll(this.code);
        this.itemGroups = this.buildCards(this.easiItems);
        console.log('itemGroups: ', this.itemGroups);
      } else {
        console.log('route parameter not valid');
      }
    });
  }

  onDelete(item: EasiItemCard) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete item?',
        message: 'Are you sure you want to delete this item?',
        confirmText: 'Delete',
        cancelText: 'Cancel',
      },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        // do delete
        console.log('before delete: ', this.easiItems);
        item.items.forEach((x) => {
          console.log('going to delete item: ', x.id);
          this.easiItemService.delete(this.code, x.id);
        });
        this.easiItems = this.easiItemService.getAll(this.code);
        console.log('after delete ', this.easiItems);
        this.itemGroups = this.buildCards(this.easiItems);
      } else {
        console.log('not going to delete item', item.order);
      }
    });
  }

  onEdit(item: EasiItemCard) {
    console.log('going to edit item: ', item.order);
  }

  private buildCards(items: EasiItem[]): EasiItemCard[] {
    const groups = new Map<number, EasiItemCard>();

    let maxOrder = 0;
    const noStemItems: EasiItem[] = [];

    for (const item of items) {
      const parsed = this.parseStem(item.stem);

      if (parsed.order === null) {
        noStemItems.push(item);
        continue;
      }

      maxOrder = Math.max(maxOrder, parsed.order);

      if (!groups.has(parsed.order)) {
        groups.set(parsed.order, {
          order: parsed.order,
          title: parsed.title || `Item ${parsed.order}`,
          imageSrc: parsed.imageSrc,
          items: [],
        });
      }

      const group = groups.get(parsed.order)!;

      if (!group.imageSrc && parsed.imageSrc) {
        group.imageSrc = parsed.imageSrc;
      }

      group.items.push(item);
    }

    // Handle null stems → each gets its own card at the end
    let nextOrder = maxOrder + 1;

    for (const item of noStemItems) {
      groups.set(nextOrder, {
        order: nextOrder,
        title: item.question,
        items: [item],
      });

      nextOrder++;
    }

    return [...groups.values()].sort((a, b) => a.order - b.order);
  }

  private parseStem(stem?: string | null): {
    order: number | null;
    title: string;
    imageSrc?: string;
  } {
    if (!stem) {
      return { order: null, title: '' };
    }

    const raw = stem.trim();

    // Extract number (1, 1., 1 -, etc)
    const numberMatch = raw.match(/^(\d+)\s*[.\-)]?\s*/);
    const order = numberMatch ? Number(numberMatch[1]) : null;

    // Extract image
    const imageMatch = raw.match(/<img[^>]+src=["']([^"']+)["']/i);
    let imageSrc = imageMatch?.[1];

    if (imageSrc && !imageSrc.startsWith('http')) {
      imageSrc = encodeURI(`https://www.dev.easitests.com${imageSrc}`);
    }

    // Extract text (remove number + img)
    const title = raw
      .replace(/^(\d+)\s*[.\-)]?\s*/, '')
      .replace(/<img[^>]*>/gi, '')
      .trim();

    return { order, title, imageSrc };
  }
}
