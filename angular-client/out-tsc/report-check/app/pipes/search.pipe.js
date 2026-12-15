import { Pipe } from '@angular/core';
import * as i0 from "@angular/core";
export class SearchPipe {
    transform(items, searchText, columns) {
        const query = searchText?.trim().toLowerCase();
        if (!items)
            return [];
        if (!query)
            return items;
        const fields = columns?.split(' ');
        return items.filter(row => {
            const values = fields ? fields.map(key => row[key]) : Object.values(row);
            return values.filter(value => value != null && value !== '')
                .join(' ').toLowerCase().includes(query);
        });
    }
    static { this.ɵfac = function SearchPipe_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SearchPipe)(); }; }
    static { this.ɵpipe = /*@__PURE__*/ i0.ɵɵdefinePipe({ name: "search", type: SearchPipe, pure: true }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SearchPipe, [{
        type: Pipe,
        args: [{ name: 'search', standalone: true }]
    }], null, null); })();
