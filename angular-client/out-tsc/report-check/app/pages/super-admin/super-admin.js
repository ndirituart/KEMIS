import { UserMenu } from '../../components/user-menu/user-menu';
import { Component } from '@angular/core';
import * as i0 from "@angular/core";
export class SuperAdmin {
    static { this.ɵfac = function SuperAdmin_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SuperAdmin)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SuperAdmin, selectors: [["app-super-admin"]], decls: 4, vars: 0, consts: [[1, "d-flex", "justify-content-end", "align-items-center", "bg-white", "px-3", "py-2"]], template: function SuperAdmin_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header", 0);
            i0.ɵɵelement(1, "app-user-menu");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "p");
            i0.ɵɵtext(3, "super-admin works!");
            i0.ɵɵelementEnd();
        } }, dependencies: [UserMenu], encapsulation: 2 }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SuperAdmin, [{
        type: Component,
        args: [{ selector: 'app-super-admin', imports: [UserMenu], template: "<header class=\"d-flex justify-content-end align-items-center bg-white px-3 py-2\">\n  <app-user-menu></app-user-menu>\n</header>\n<p>super-admin works!</p>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SuperAdmin, { className: "SuperAdmin", filePath: "app/pages/super-admin/super-admin.ts", lineNumber: 10 }); })();
