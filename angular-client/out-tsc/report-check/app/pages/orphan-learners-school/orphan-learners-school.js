import { SearchPipe } from '../../pipes/search.pipe';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
function OrphanLearnersSchool_option_24_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 16);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const g_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", g_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(g_r2);
} }
function OrphanLearnersSchool_div_32_tr_31_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "td");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "td");
    i0.ɵɵtext(6);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "td");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "td");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "td");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "td");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "td");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "td");
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "td");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "td");
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "td")(24, "span", 20);
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(26, "td");
    i0.ɵɵtext(27);
    i0.ɵɵpipe(28, "date");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const learner_r3 = ctx.$implicit;
    const i_r4 = ctx.index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r4 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.uli);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.firstName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.grade);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.gender);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.parentRelationship);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.parentFirstName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.parentLastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.parentMobileNumber);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r3.parentEmailId);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(learner_r3.status);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(28, 13, learner_r3.createdAt, "dd/MM/yyyy"));
} }
function OrphanLearnersSchool_div_32_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 17)(1, "table", 18)(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "S. No");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "ULI");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "First Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11, "Last Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "th");
    i0.ɵɵtext(13, "Grade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "th");
    i0.ɵɵtext(15, "Gender");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "th");
    i0.ɵɵtext(17, "Guardian Relationship");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "th");
    i0.ɵɵtext(19, "Guardian First Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "th");
    i0.ɵɵtext(21, "Guardian Last Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "th");
    i0.ɵɵtext(23, "Guardian Contact Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "th");
    i0.ɵɵtext(25, "Guardian Contact Email ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "th");
    i0.ɵɵtext(27, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "th");
    i0.ɵɵtext(29, "Date of Admission");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(30, "tbody");
    i0.ɵɵtemplate(31, OrphanLearnersSchool_div_32_tr_31_Template, 29, 16, "tr", 19);
    i0.ɵɵpipe(32, "search");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r4 = i0.ɵɵnextContext();
    i0.ɵɵadvance(31);
    i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind3(32, 1, ctx_r4.learners, ctx_r4.tableSearch, "uli firstName lastName grade gender parentRelationship parentFirstName parentLastName parentMobileNumber parentEmailId status createdAt"));
} }
function OrphanLearnersSchool_ng_template_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 21);
    i0.ɵɵtext(1, "No Records to display");
    i0.ɵɵelementEnd();
} }
export class OrphanLearnersSchool {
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
        const instId = localStorage.getItem('institutionId');
        this.fetchOrphanLearners(instId);
    }
    fetchOrphanLearners(instId) {
        // Fetch specifically only Orphan learners from your dedicated endpoint, omg why is this not working, 
        this.http.get(`http://localhost:5215/api/Learners/institution/${instId}/orphans`).subscribe({
            next: (res) => {
                // The backend already filtered for isOrphan == true. 
                // We just assign it directlY, OMGGGGG why is this not working!
                this.allLearners = res;
                this.learners = [...this.allLearners];
                this.cdr.detectChanges();
            },
            error: () => this.notification.showError('Failed to load learners')
        });
    }
    onSearch() {
        let filtered = this.allLearners;
        // 1. Filter by Grade
        if (this.filter.grade !== 'All') {
            filtered = filtered.filter(l => l.grade === this.filter.grade);
        }
        // 2. Filter by Dates
        if (this.filter.fromDate) {
            filtered = filtered.filter(l => new Date(l.createdAt) >= new Date(this.filter.fromDate));
        }
        if (this.filter.toDate) {
            filtered = filtered.filter(l => new Date(l.createdAt) <= new Date(this.filter.toDate));
        }
        this.learners = filtered;
        this.cdr.detectChanges();
    }
    static { this.ɵfac = function OrphanLearnersSchool_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || OrphanLearnersSchool)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: OrphanLearnersSchool, selectors: [["app-orphan-learners-school"]], decls: 35, vars: 7, consts: [["noData", ""], [1, "page-container"], [1, "page-header"], [1, "filter-section"], [1, "filter-grid"], [1, "filter-group"], ["disabled", "", 1, "form-select", "bg-light"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-select", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [1, "filter-group", "align-end"], [1, "btn-search", 3, "click"], [1, "table-section"], [1, "table-search-row"], ["type", "text", "placeholder", "Search", 1, "form-control", "search-input", 3, "ngModelChange", "ngModel"], ["class", "table-responsive", 4, "ngIf", "ngIfElse"], [3, "value"], [1, "table-responsive"], [1, "custom-table"], [4, "ngFor", "ngForOf"], [1, "badge-status", "badge-assigned"], [1, "no-data-message"]], template: function OrphanLearnersSchool_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h2");
            i0.ɵɵtext(3, "Orphan Learners in Institution");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "label");
            i0.ɵɵtext(8, "Institution Level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "select", 6)(10, "option");
            i0.ɵɵtext(11, "Junior School");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(12, "div", 5)(13, "label");
            i0.ɵɵtext(14, "From");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function OrphanLearnersSchool_Template_input_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.fromDate, $event) || (ctx.filter.fromDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "div", 5)(17, "label");
            i0.ɵɵtext(18, "To");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function OrphanLearnersSchool_Template_input_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.toDate, $event) || (ctx.filter.toDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "div", 5)(21, "label");
            i0.ɵɵtext(22, "Grade");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "select", 8);
            i0.ɵɵtwoWayListener("ngModelChange", function OrphanLearnersSchool_Template_select_ngModelChange_23_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.grade, $event) || (ctx.filter.grade = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(24, OrphanLearnersSchool_option_24_Template, 2, 2, "option", 9);
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(25, "div", 5);
            i0.ɵɵelementStart(26, "div", 10)(27, "button", 11);
            i0.ɵɵlistener("click", function OrphanLearnersSchool_Template_button_click_27_listener() { return ctx.onSearch(); });
            i0.ɵɵtext(28, "Search");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(29, "div", 12)(30, "div", 13)(31, "input", 14);
            i0.ɵɵtwoWayListener("ngModelChange", function OrphanLearnersSchool_Template_input_ngModelChange_31_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.tableSearch, $event) || (ctx.tableSearch = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(32, OrphanLearnersSchool_div_32_Template, 33, 5, "div", 15)(33, OrphanLearnersSchool_ng_template_33_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            const noData_r6 = i0.ɵɵreference(34);
            i0.ɵɵadvance(15);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.fromDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.toDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.grade);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.grades);
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.tableSearch);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.learners.length > 0)("ngIfElse", noData_r6);
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, FormsModule, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.SelectControlValueAccessor, i2.NgControlStatus, i2.NgModel, SearchPipe, i1.DatePipe], styles: ["\r\n.page-container[_ngcontent-%COMP%] { padding: 2rem; background: #ffffff; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header[_ngcontent-%COMP%] { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; }\r\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.25rem; font-weight: 700; color: #1a1a1a; margin: 0; }\r\n\r\n\r\n.filter-section[_ngcontent-%COMP%] { margin-bottom: 3rem; max-width: 1100px; }\r\n.filter-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem 4rem; }\r\n.filter-group[_ngcontent-%COMP%] { display: flex; flex-direction: column; gap: 0.5rem; }\r\n.filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { font-size: 0.9rem; color: #555; font-weight: 500; }\r\n.filter-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], .filter-group[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] { border-radius: 6px; border: 1px solid #ccc; padding: 0.6rem 0.8rem; font-size: 0.95rem; color: #333; }\r\n.filter-group[_ngcontent-%COMP%]   .form-select.bg-light[_ngcontent-%COMP%] { background-color: #eef2f6; border-color: #d0d7de; color: #333; }\r\n.align-end[_ngcontent-%COMP%] { justify-content: flex-end; align-items: flex-end; }\r\n\r\n.btn-search[_ngcontent-%COMP%] { background: white; color: #dc3545; border: 1px solid #dc3545; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; transition: 0.2s; width: 100%; max-width: 120px; }\r\n.btn-search[_ngcontent-%COMP%]:hover { background: #f8d7da; }\r\n\r\n\r\n.table-section[_ngcontent-%COMP%] { width: 100%; }\r\n.table-search-row[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\r\n.search-input[_ngcontent-%COMP%] { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\r\n.table-responsive[_ngcontent-%COMP%] { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\r\n.custom-table[_ngcontent-%COMP%] { width: 100%; border-collapse: collapse; white-space: nowrap; }\r\n.custom-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] { background-color: #00b4d8; color: white; }\r\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\r\n.custom-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; }\r\n.custom-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover { background-color: #f8f9fa; }\r\n\r\n\r\n.badge-status[_ngcontent-%COMP%] { padding: 0.4rem 0.8rem; border-radius: 12px; font-weight: 600; font-size: 0.75rem; display: inline-block; }\r\n.badge-assigned[_ngcontent-%COMP%] { background-color: #3fbeeb; color: #fff; }\r\n\r\n.no-data-message[_ngcontent-%COMP%] {\r\n  text-align: center;\r\n  padding: 4rem 0;\r\n  font-size: 1.1rem;\r\n  color: #333;\r\n  font-weight: 500;\r\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(OrphanLearnersSchool, [{
        type: Component,
        args: [{ selector: 'app-orphan-learners-school', standalone: true, imports: [SearchPipe, CommonModule, FormsModule], template: "<div class=\"page-container\">\n  <div class=\"page-header\">\n    <h2>Orphan Learners in Institution</h2>\n  </div>\n\n  <div class=\"filter-section\">\n    <div class=\"filter-grid\">\n\n      <!-- Left Side Filters -->\n      <div class=\"filter-group\">\n        <label>Institution Level</label>\n        <select class=\"form-select bg-light\" disabled>\n          <option>Junior School</option>\n        </select>\n      </div>\n\n      <div class=\"filter-group\">\n        <label>From</label>\n        <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.fromDate\">\n      </div>\n\n      <div class=\"filter-group\">\n        <label>To</label>\n        <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.toDate\">\n      </div>\n\n      <!-- Right Side Filters -->\n      <div class=\"filter-group\">\n        <label>Grade</label>\n        <select class=\"form-select\" [(ngModel)]=\"filter.grade\">\n          <option *ngFor=\"let g of grades\" [value]=\"g\">{{ g }}</option>\n        </select>\n      </div>\n\n      <!-- Spacer and Search -->\n      <div class=\"filter-group\"></div>\n      <div class=\"filter-group align-end\">\n        <button class=\"btn-search\" (click)=\"onSearch()\">Search</button>\n      </div>\n\n    </div>\n  </div>\n\n  <div class=\"table-section\">\n    <div class=\"table-search-row\">\n      <input type=\"text\" class=\"form-control search-input\" placeholder=\"Search\" [(ngModel)]=\"tableSearch\">\n    </div>\n\n    <div class=\"table-responsive\" *ngIf=\"learners.length > 0; else noData\">\n      <table class=\"custom-table\">\n        <thead>\n          <tr>\n            <th>S. No</th>\n            <th>ULI</th>\n            <th>First Name</th>\n            <th>Last Name</th>\n            <th>Grade</th>\n            <th>Gender</th>\n            <th>Guardian Relationship</th>\n            <th>Guardian First Name</th>\n            <th>Guardian Last Name</th>\n            <th>Guardian Contact Number</th>\n            <th>Guardian Contact Email </th>\n            <th>Status</th>\n            <th>Date of Admission</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr *ngFor=\"let learner of learners | search: tableSearch : 'uli firstName lastName grade gender parentRelationship parentFirstName parentLastName parentMobileNumber parentEmailId status createdAt'; let i = index\">\n            <td>{{ i + 1 }}</td>\n            <td>{{ learner.uli }}</td>\n            <td>{{ learner.firstName }}</td>\n            <td>{{ learner.lastName }}</td>\n            <td>{{ learner.grade }}</td>\n            <td>{{ learner.gender }}</td>\n            <td>{{ learner.parentRelationship }}</td>\n            <td>{{ learner.parentFirstName }}</td>\n            <td>{{ learner.parentLastName }}</td>\n            <td>{{ learner.parentMobileNumber }}</td>\n            <td>{{ learner.parentEmailId}}</td>\n            <td><span class=\"badge-status badge-assigned\">{{ learner.status }}</span></td>\n            <td>{{ learner.createdAt | date:'dd/MM/yyyy' }}</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n\n    <ng-template #noData>\n      <div class=\"no-data-message\">No Records to display</div>\n    </ng-template>\n  </div>\n</div>\n", styles: ["/* --- Base --- */\r\n.page-container { padding: 2rem; background: #ffffff; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; }\r\n.page-header h2 { font-size: 1.25rem; font-weight: 700; color: #1a1a1a; margin: 0; }\r\n\r\n/* --- Filters --- */\r\n.filter-section { margin-bottom: 3rem; max-width: 1100px; }\r\n.filter-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem 4rem; }\r\n.filter-group { display: flex; flex-direction: column; gap: 0.5rem; }\r\n.filter-group label { font-size: 0.9rem; color: #555; font-weight: 500; }\r\n.filter-group .form-control, .filter-group .form-select { border-radius: 6px; border: 1px solid #ccc; padding: 0.6rem 0.8rem; font-size: 0.95rem; color: #333; }\r\n.filter-group .form-select.bg-light { background-color: #eef2f6; border-color: #d0d7de; color: #333; }\r\n.align-end { justify-content: flex-end; align-items: flex-end; }\r\n\r\n.btn-search { background: white; color: #dc3545; border: 1px solid #dc3545; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; transition: 0.2s; width: 100%; max-width: 120px; }\r\n.btn-search:hover { background: #f8d7da; }\r\n\r\n/* --- Table --- */\r\n.table-section { width: 100%; }\r\n.table-search-row { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\r\n.search-input { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\r\n.table-responsive { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\r\n.custom-table { width: 100%; border-collapse: collapse; white-space: nowrap; }\r\n.custom-table thead { background-color: #00b4d8; color: white; }\r\n.custom-table th { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\r\n.custom-table td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; }\r\n.custom-table tbody tr:hover { background-color: #f8f9fa; }\r\n\r\n/* --- Badges & Empty State --- */\r\n.badge-status { padding: 0.4rem 0.8rem; border-radius: 12px; font-weight: 600; font-size: 0.75rem; display: inline-block; }\r\n.badge-assigned { background-color: #3fbeeb; color: #fff; }\r\n\r\n.no-data-message {\r\n  text-align: center;\r\n  padding: 4rem 0;\r\n  font-size: 1.1rem;\r\n  color: #333;\r\n  font-weight: 500;\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(OrphanLearnersSchool, { className: "OrphanLearnersSchool", filePath: "app/pages/orphan-learners-school/orphan-learners-school.ts", lineNumber: 15 }); })();
