import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { EasiTest } from '../interfaces/easi-test.interface';
import { EasiItemService } from '../services/easi-item.service';
import { EasiItem } from '../interfaces/easi-item.interface';
import { EasiTestService } from '../services/easi-test.service';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

interface EasiItemGroup {
  stemNumber: number;
  imageSrc?: string;
  items: EasiItem[];
}

interface ParsedStem {
  number: number | null;
  imageSrc?: string;
  text: string;
}

@Component({
  selector: 'app-easi-test',
  imports: [MatButtonModule, MatCardModule],
  templateUrl: './easi-test.component.html',
  styleUrl: './easi-test.component.scss',
})
export class EasiTestComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private easiItemService = inject(EasiItemService);
  private easiTestService = inject(EasiTestService);

  easiTest: EasiTest | undefined;
  easiItems: EasiItem[] = [];
  code: string | null = null;
  itemGroups: EasiItemGroup[] = [];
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
        this.itemGroups = this.groupItemsByStemNumber(this.easiItems);
      } else {
        console.log('route parameter not valid');
      }
    });
  }
  private groupItemsByStemNumber(items: EasiItem[]): EasiItemGroup[] {
    const groups = new Map<number, EasiItemGroup>();

    for (const item of items) {
      const stemNumber = this.getStemNumber(item.stem);

      if (stemNumber === null) {
        continue;
      }

      if (!groups.has(stemNumber)) {
        groups.set(stemNumber, {
          stemNumber,
          imageSrc: this.getImageSrc(item.stem),
          items: [],
        });
      }

      const group = groups.get(stemNumber)!;

      if (!group.imageSrc) {
        group.imageSrc = this.getImageSrc(item.stem);
      }

      group.items.push(item);
    }

    return [...groups.values()].sort((a, b) => a.stemNumber - b.stemNumber);
  }

  private getStemNumber(stem?: string | null): number | null {
    if (!stem) {
      return null;
    }

    const match = stem.trim().match(/^(\d+)/);

    return match ? Number(match[1]) : null;
  }

  private parseStem(stem?: string | null): ParsedStem {
    const rawStem = stem?.trim() ?? '';

    const numberMatch = rawStem.match(/^(\d+)/);
    const number = numberMatch ? Number(numberMatch[1]) : null;

    const imageSrc = this.extractImageSrc(rawStem);

    const text = rawStem
      .replace(/^(\d+)/, '')
      .replace(/<img[^>]*>/gi, '')
      .trim();

    return {
      number,
      imageSrc,
      text,
    };
  }

  private extractImageSrc(stem: string): string | undefined {
    const match = stem.match(/<img[^>]+src=["']([^"']+)["']/i);
    const src = match?.[1];

    if (!src) {
      return undefined;
    }

    if (src.startsWith('http')) {
      return src;
    }

    return encodeURI(`${this.concertoBaseUrl}${src}`);
  }

  private getImageSrc(stem?: string | null): string | undefined {
    if (!stem) return;

    const match = stem.match(/<img[^>]+src=["']([^"']+)["']/i);
    const src = match?.[1];

    if (!src) return;

    return src.startsWith('http') ? src : encodeURI(`${this.concertoBaseUrl}${src}`);
  }
}
