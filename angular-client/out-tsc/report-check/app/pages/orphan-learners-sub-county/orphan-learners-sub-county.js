// import { SearchPipe } from '../../pipes/search.pipe';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
export class OrphanLearnersSubCounty {
    constructor() {
        this.http = inject(HttpClient);
        this.cdr = inject(ChangeDetectorRef);
        this.notification = inject(NotificationService);
        this.grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
        this.filter = { fromDate: '', toDate: '', grade: 'All' };
        this.allLearners = [];
        this.tableSearch = '';
        this.learners = [];
    }
    ngOnInit() {
        const subCounty = localStorage.getItem('subCounty');
        this.fetchOrphanLearners(subCounty);
    }
    fetchOrphanLearners(subCounty) {
        // This URL imesumbua aki woi
        const cleanSubCounty = (subCounty || 'Embakasi').trim();
        const url = `http://localhost:5215/api/Learners/subCounty/${encodeURIComponent(cleanSubCounty)}/orphans`;
        console.log(' Fetching from URL:', url); // DEBUG: Check if URL is correct in the console
        this.http.get(url).subscribe({
            next: (res) => {
                console.log(' Data received:', res); // DEBUG: Check if data arrives
                this.allLearners = res;
                this.learners = [...this.allLearners];
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error(' Failed to load learners:', err); // DEBUG: Check the actual error
                this.notification.showError('Failed to load orphan learners');
            }
        });
    }
    onSearch() {
        let filtered = this.allLearners;
        if (this.filter.grade !== 'All') {
            filtered = filtered.filter(l => l.grade === this.filter.grade);
        }
        if (this.filter.fromDate) {
            filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
        }
        if (this.filter.toDate) {
            filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
        }
        this.learners = filtered;
        this.cdr.detectChanges();
    }
    static { this.ɵfac = function OrphanLearnersSubCounty_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrphanLearnersSubCounty)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrphanLearnersSubCounty, selectors: [["app-orphan-learners-sub-county"]], decls: 4, vars: 0, consts: [[1, "page-container"], [1, "page-header"]], template: function OrphanLearnersSubCounty_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
            i0.ɵɵtext(3, "Orphan Learners Registered in Sub County");
            i0.ɵɵdomElementEnd()()();
        } }, dependencies: [CommonModule, FormsModule], styles: ["\n.page-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n.page-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrphanLearnersSubCounty, [{
        type: Component,
        args: [{ selector: 'app-orphan-learners-sub-county', standalone: true, imports: [CommonModule, FormsModule], template: "<div class=\"page-container\">\n  \n  <!-- Page Title -->\n  <div class=\"page-header\">\n    <h2>Orphan Learners Registered in Sub County</h2>\n  </div> \n</div>\n", styles: ["/* BASE LAYOUT */\n.page-container {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n.page-header {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header h2 {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrphanLearnersSubCounty, { className: "OrphanLearnersSubCounty", filePath: "app/pages/orphan-learners-sub-county/orphan-learners-sub-county.ts", lineNumber: 15 }); })();
