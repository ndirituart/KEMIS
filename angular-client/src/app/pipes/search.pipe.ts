import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'search', standalone: true })
export class SearchPipe implements PipeTransform {
  transform(items: any[], searchText: string, columns?: string): any[] {
    const query = searchText?.trim().toLowerCase();
    if (!items) return [];
    if (!query) return items;

    const fields = columns?.split(' ');
    return items.filter(row => {
      const values = fields ? fields.map(key => row[key]) : Object.values(row);
      return values.filter(value => value != null && value !== '')
        .join(' ').toLowerCase().includes(query);
    });
  }
}
