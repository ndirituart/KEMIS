import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
// import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
// import { SearchPipe } from '../../pipes/search.pipe';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';
import { SearchPipe } from '../../pipes/search.pipe';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
function LearnersRegisteredCounty_option_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 45);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", level_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(level_r2);
} }
function LearnersRegisteredCounty_option_101_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 45);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r3);
} }
function LearnersRegisteredCounty_option_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 45);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const gender_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", gender_r4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(gender_r4);
} }
function LearnersRegisteredCounty_option_111_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 45);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const grade_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", grade_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(grade_r5);
} }
function LearnersRegisteredCounty_tr_167_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 46);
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
    i0.ɵɵelementStart(23, "td");
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "td");
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "td");
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "td");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const learner_r7 = ctx.$implicit;
    const i_r8 = ctx.index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r8 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.uli);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.indexNo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.firstName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.middleName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.institution);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.grade);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.gender);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.sneStatus);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.sneType);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.age);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.createdDate);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.createdBy);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r7.constituency);
} }
export class LearnersRegisteredCounty {
    constructor() {
        this.http = inject(HttpClient);
        this.cdr = inject(ChangeDetectorRef);
        this.notification = inject(NotificationService);
        // --- Filter Options ---
        this.institutionLevels = ['All', 'Primary', 'Junior', 'Senior', 'Foundational', 'Intermediate', 'Pre-Vocational', 'Vocational'];
        this.counties = ['Nairobi'];
        this.genders = ['All', 'Male', 'Female'];
        this.grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
        this.filter = {
            institutionLevel: 'All',
            county: 'Nairobi',
            gender: 'All',
            grade: 'All',
            fromDate: '',
            toDate: ''
        };
        this.tableSearch = '';
        // --- Live Data ---
        this.allLearners = [];
        this.learners = [];
        // --- Pagination ---
        this.currentPage = 1;
        this.pageSize = 25;
    }
    get startEntry() {
        if (this.learners.length === 0)
            return 0;
        return (this.currentPage - 1) * this.pageSize + 1;
    }
    get endEntry() {
        const end = this.currentPage * this.pageSize;
        return end > this.learners.length ? this.learners.length : end;
    }
    get paginatedLearners() {
        const start = (this.currentPage - 1) * this.pageSize;
        const end = start + this.pageSize;
        return this.learners.slice(start, end);
    }
    ngOnInit() {
        // Load county from localStorage if CDE logged in
        const userCounty = localStorage.getItem('county') || 'Nairobi';
        this.filter.county = userCounty;
        this.fetchLearners();
    }
    fetchLearners() {
        const url = `http://localhost:5215/api/Learners/county/${encodeURIComponent(this.filter.county)}`;
        console.log('Fetching learners from:', url);
        this.http.get(url).subscribe({
            next: (res) => {
                console.log('Learners received:', res.length); // DEBUG
                this.allLearners = res.map(learner => ({
                    ...learner,
                    age: this.calculateAge(learner.dateOfBirth)
                }));
                this.learners = [...this.allLearners];
                this.currentPage = 1;
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error(' API Error:', err); // DEBUG
                this.notification.showError(`Failed to load learners: ${err.status} ${err.statusText}`);
            }
        });
    }
    calculateAge(dateOfBirth) {
        if (!dateOfBirth)
            return 0;
        const birthDate = new Date(dateOfBirth);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }
        return age;
    }
    onSearch() {
        let filtered = this.allLearners;
        if (this.filter.gender !== 'All') {
            filtered = filtered.filter(l => l.gender === this.filter.gender);
        }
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
        this.currentPage = 1; // Reset to page 1
        this.cdr.detectChanges();
    }
    static { this.ɵfac = function LearnersRegisteredCounty_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LearnersRegisteredCounty)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LearnersRegisteredCounty, selectors: [["app-learners-registered-county"]], decls: 172, vars: 15, consts: [["exportTable", ""], [1, "dashboard-wrapper"], [1, "sidebar"], [1, "sidebar-nav"], ["routerLink", "/county-education", "routerLinkActive", "active", 1, "nav-item"], [1, "bi", "bi-grid-fill"], [1, "nav-item"], [1, "bi", "bi-search"], [1, "nav-parent", "has-children"], [1, "bi", "bi-clipboard-check"], [1, "nav-children"], ["routerLink", "/institution-registered-county"], ["routerLink", "/learners-registered-county"], ["routerLink", "/learners-per-grade-county"], ["routerLink", "/pending-institution-county"], ["routerLink", "/institutions-onboarded-per-cluster"], ["routerLink", "/learners-registered-per-cluster"], [1, "bi", "bi-pencil-square"], ["routerLink", "#"], ["routerLink", "/sign-up"], [1, "nav-item", "text-danger", "mt-4"], [1, "bi", "bi-book"], [1, "main-content"], [1, "page-container"], [1, "page-header"], [1, "filter-section"], [1, "filter-grid"], [1, "filter-group"], [1, "form-select", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], [1, "form-select", "bg-light", 3, "ngModelChange", "ngModel"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "filter-group", "empty-spacer"], [1, "filter-group", "align-end"], [1, "btn-search", 3, "click"], [1, "action-row"], ["type", "button", "aria-haspopup", "dialog", 1, "btn-download", 3, "click"], [1, "bi", "bi-caret-down-fill", "ms-1"], [1, "table-section"], [1, "table-search-row"], ["type", "text", "placeholder", "Search", 1, "form-control", "search-input", 3, "ngModelChange", "ngModel"], [1, "table-responsive"], [1, "custom-table"], [4, "ngFor", "ngForOf"], [1, "table-footer"], [3, "value"], [1, "text-center"]], template: function LearnersRegisteredCounty_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "aside", 2)(2, "nav", 3)(3, "a", 4);
            i0.ɵɵelement(4, "i", 5);
            i0.ɵɵelementStart(5, "span");
            i0.ɵɵtext(6, "Dashboard");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "a", 6);
            i0.ɵɵelement(8, "i", 7);
            i0.ɵɵelementStart(9, "span");
            i0.ɵɵtext(10, "Menu Search");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "div", 8)(12, "a", 6);
            i0.ɵɵelement(13, "i", 9);
            i0.ɵɵelementStart(14, "span");
            i0.ɵɵtext(15, "KEMIS Reports");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "ul", 10)(17, "li")(18, "a", 11);
            i0.ɵɵtext(19, "Institutions onboarded in the County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "li")(21, "a", 12);
            i0.ɵɵtext(22, "Learner list in the County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "li")(24, "a", 13);
            i0.ɵɵtext(25, "Learners Per Grade in the County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "li")(27, "a", 14);
            i0.ɵɵtext(28, "Pending Institutions onboarding");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "li")(30, "a", 15);
            i0.ɵɵtext(31, "Institution Onboarding per Cluster");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "li")(33, "a", 16);
            i0.ɵɵtext(34, "Learners Registered Per Cluster");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(35, "div", 8)(36, "a", 6);
            i0.ɵɵelement(37, "i", 17);
            i0.ɵɵelementStart(38, "span");
            i0.ɵɵtext(39, "Registration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "ul", 10)(41, "li")(42, "a", 18);
            i0.ɵɵtext(43, "Learner Transfer approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "li")(45, "a", 18);
            i0.ɵɵtext(46, "Learner Admissions");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(47, "li")(48, "a", 18);
            i0.ɵɵtext(49, "Institution Update Request");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(50, "li")(51, "a", 19);
            i0.ɵɵtext(52, "User Registration");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(53, "a", 20);
            i0.ɵɵelement(54, "i", 21);
            i0.ɵɵelementStart(55, "span");
            i0.ɵɵtext(56, "Escalations");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "div", 8)(58, "a", 6);
            i0.ɵɵelement(59, "i", 17);
            i0.ɵɵelementStart(60, "span");
            i0.ɵɵtext(61, "Admin Registration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(62, "ul", 10)(63, "li")(64, "a", 18);
            i0.ɵɵtext(65, "Institution Approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(66, "li")(67, "a", 18);
            i0.ɵɵtext(68, "Learner Transfer Appeal");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(69, "li")(70, "a", 19);
            i0.ɵɵtext(71, "System Admin User Registration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(72, "li")(73, "a", 18);
            i0.ɵɵtext(74, "Certificate Issuance recommendation");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(75, "li")(76, "a", 18);
            i0.ɵɵtext(77, "Institution Details Update Approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(78, "li")(79, "a", 18);
            i0.ɵɵtext(80, "Institution Email Update");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(81, "a", 20);
            i0.ɵɵelement(82, "i", 21);
            i0.ɵɵelementStart(83, "span");
            i0.ɵɵtext(84, "User Manual");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(85, "main", 22)(86, "div", 23)(87, "div", 24)(88, "h2");
            i0.ɵɵtext(89, "Learners Registered Per County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(90, "div", 25)(91, "div", 26)(92, "div", 27)(93, "label");
            i0.ɵɵtext(94, "Institution Level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(95, "select", 28);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_select_ngModelChange_95_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.institutionLevel, $event) || (ctx.filter.institutionLevel = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(96, LearnersRegisteredCounty_option_96_Template, 2, 2, "option", 29);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(97, "div", 27)(98, "label");
            i0.ɵɵtext(99, "County");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "select", 30);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_select_ngModelChange_100_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.county, $event) || (ctx.filter.county = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(101, LearnersRegisteredCounty_option_101_Template, 2, 2, "option", 29);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(102, "div", 27)(103, "label");
            i0.ɵɵtext(104, "Gender");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(105, "select", 28);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_select_ngModelChange_105_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.gender, $event) || (ctx.filter.gender = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(106, LearnersRegisteredCounty_option_106_Template, 2, 2, "option", 29);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(107, "div", 27)(108, "label");
            i0.ɵɵtext(109, "Grade");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(110, "select", 28);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_select_ngModelChange_110_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.grade, $event) || (ctx.filter.grade = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(111, LearnersRegisteredCounty_option_111_Template, 2, 2, "option", 29);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(112, "div", 27)(113, "label");
            i0.ɵɵtext(114, "From");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(115, "input", 31);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_input_ngModelChange_115_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.fromDate, $event) || (ctx.filter.fromDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(116, "div", 27)(117, "label");
            i0.ɵɵtext(118, "To");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(119, "input", 31);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_input_ngModelChange_119_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.toDate, $event) || (ctx.filter.toDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(120, "div", 32);
            i0.ɵɵelementStart(121, "div", 33)(122, "button", 34);
            i0.ɵɵlistener("click", function LearnersRegisteredCounty_Template_button_click_122_listener() { return ctx.onSearch(); });
            i0.ɵɵtext(123, "Search");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(124, "div", 35)(125, "button", 36);
            i0.ɵɵlistener("click", function LearnersRegisteredCounty_Template_button_click_125_listener() { i0.ɵɵrestoreView(_r1); const exportTable_r6 = i0.ɵɵreference(133); return i0.ɵɵresetView(ctx.download.open(exportTable_r6, "Learners_County")); });
            i0.ɵɵtext(126, " Download ");
            i0.ɵɵelement(127, "i", 37);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(128, "div", 38)(129, "div", 39)(130, "input", 40);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredCounty_Template_input_ngModelChange_130_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.tableSearch, $event) || (ctx.tableSearch = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(131, "div", 41)(132, "table", 42, 0)(134, "thead")(135, "tr")(136, "th");
            i0.ɵɵtext(137, "S. No");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(138, "th");
            i0.ɵɵtext(139, "Unique Learner Identifier (ULI)");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(140, "th");
            i0.ɵɵtext(141, "KCPE/KCSE Index Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(142, "th");
            i0.ɵɵtext(143, "Learner First Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(144, "th");
            i0.ɵɵtext(145, "Learner Middle Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(146, "th");
            i0.ɵɵtext(147, "Learner Last Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(148, "th");
            i0.ɵɵtext(149, "Institution");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(150, "th");
            i0.ɵɵtext(151, "Grade");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(152, "th");
            i0.ɵɵtext(153, "Gender");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(154, "th");
            i0.ɵɵtext(155, "SNE Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(156, "th");
            i0.ɵɵtext(157, "SNE Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(158, "th");
            i0.ɵɵtext(159, "Age");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(160, "th");
            i0.ɵɵtext(161, "Created Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(162, "th");
            i0.ɵɵtext(163, "Created By");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(164, "th");
            i0.ɵɵtext(165, "Constituency");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(166, "tbody");
            i0.ɵɵtemplate(167, LearnersRegisteredCounty_tr_167_Template, 31, 15, "tr", 43);
            i0.ɵɵpipe(168, "search");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(169, "div", 44)(170, "span");
            i0.ɵɵtext(171, "Showing 1-25 of 2653 entries");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(95);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.institutionLevel);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.institutionLevels);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.county);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.counties);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.gender);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.genders);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.grade);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.grades);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.fromDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.toDate);
            i0.ɵɵadvance(11);
            i0.ɵɵtwoWayProperty("ngModel", ctx.tableSearch);
            i0.ɵɵadvance(37);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind2(168, 12, ctx.learners, ctx.tableSearch));
        } }, dependencies: [CommonModule, i1.NgForOf, FormsModule, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.SelectControlValueAccessor, i2.NgControlStatus, i2.NgModel, RouterLink, RouterLinkActive, SearchPipe], styles: ["\n.dashboard-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  height: 100vh;\n  width: 100vw;\n  background-color: #f4f7f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  overflow: hidden;\n}\n\n\n.sidebar[_ngcontent-%COMP%] {\n  width: 260px;\n  background: var(--kemis-white, #ffffff);\n  border-right: 1px solid #e0e0e0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 1rem;\n  overflow: visible !important;\n  z-index: 1000;\n}\n\n.sidebar-nav[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding-bottom: 2rem;\n  overflow: visible !important;\n}\n\n\n.sidebar[_ngcontent-%COMP%]::-webkit-scrollbar, \n.sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.sidebar-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 60px;\n  margin-bottom: 2rem;\n}\n\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #00b4d8;\n  text-decoration: none;\n  padding: 0.8rem;\n  width: 85%;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.nav-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { font-size: 1.5rem; margin-bottom: 4px; }\n.nav-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 0.8rem; font-weight: 600; text-align: center; }\n.nav-item[_ngcontent-%COMP%]:hover, .nav-item.active[_ngcontent-%COMP%] { background-color: #f0f8ff; }\n.nav-item.text-danger[_ngcontent-%COMP%] { color: var(--kemis-red, #dc143c) !important; }\n\n\n.nav-parent[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n.nav-children[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 100%;\n  top: 0;\n  background-color: #ffffff;\n  min-width: 250px;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  border-radius: 0 8px 8px 0;\n  box-shadow: 4px 4px 15px rgba(0, 0, 0, 0.1);\n  border: 1px solid #e0e0e0;\n  border-left: none;\n  opacity: 0;\n  visibility: hidden;\n  transform: translateX(-10px);\n  transition: all 0.2s ease-in-out;\n  z-index: 1000;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 12px 20px;\n  color: #00b4d8;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 500;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s, color 0.2s;\n  text-align: left;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child   a[_ngcontent-%COMP%] { border-bottom: none; }\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { background-color: #f4f7f9; color: var(--kemis-blue, #1e40af); padding-left: 25px; }\n\n.nav-parent.has-children[_ngcontent-%COMP%]:hover   .nav-children[_ngcontent-%COMP%] { opacity: 1; visibility: visible; transform: translateX(0); }\n.nav-parent.has-children[_ngcontent-%COMP%]:hover    > .nav-item[_ngcontent-%COMP%] { background-color: #f0f8ff; }\n\n\n.main-content[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  overflow: auto;\n}\n\n.page-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n.page-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n\n\n.filter-section[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.filter-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr); \n  gap: 1.5rem 2rem;\n  max-width: 1300px;\n  margin-bottom: 1.5rem;\n}\n\n.filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #555;\n  font-weight: 500;\n}\n\n.filter-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], \n.filter-group[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.6rem 0.8rem;\n  font-size: 0.95rem;\n  color: #333;\n  width: 100%;\n}\n\n.filter-group[_ngcontent-%COMP%]   .form-select.bg-light[_ngcontent-%COMP%] {\n  background-color: #eef2f6;\n  border-color: #d0d7de;\n}\n\n\n.align-end[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n}\n\n\n.action-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  max-width: 1300px;\n}\n\n.btn-download[_ngcontent-%COMP%] {\n  background-color: #6c757d;\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n}\n\n.btn-download[_ngcontent-%COMP%]:hover {\n  background-color: #5a6268;\n}\n\n.btn-search[_ngcontent-%COMP%] {\n  background-color: white;\n  color: #dc3545;\n  border: 1px solid #dc3545;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n  width: 100%;\n}\n\n.btn-search[_ngcontent-%COMP%]:hover {\n  background-color: #f8d7da;\n}\n\n\n.table-section[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.table-search-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 1rem;\n}\n\n.search-input[_ngcontent-%COMP%] {\n  width: 300px;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.5rem 1rem;\n  font-size: 0.9rem;\n}\n\n.table-responsive[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  background: white;\n}\n\n.custom-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  white-space: nowrap;\n}\n\n\n.custom-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background-color: #00b4d8;\n  color: white;\n}\n\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 0.8rem 1rem;\n  text-align: left;\n  font-size: 0.85rem;\n  font-weight: 600;\n  border-right: 1px solid rgba(255,255,255,0.2);\n}\n\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:last-child {\n  border-right: none;\n}\n\n.custom-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e0e0e0;\n  border-right: 1px solid #e0e0e0;\n  font-size: 0.9rem;\n  color: #333;\n}\n\n.custom-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: #f8f9fa;\n}\n\n.text-center[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n\n.table-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-start;\n  padding: 1rem 0;\n  font-size: 0.9rem;\n  color: #555;\n}\n\n\n@media (max-width: 1200px) {\n  .filter-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n\n@media (max-width: 992px) {\n  .filter-grid[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n\n@media (max-width: 768px) {\n  .filter-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .action-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1rem;\n  }\n  .search-input[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LearnersRegisteredCounty, [{
        type: Component,
        args: [{ selector: 'app-learners-registered-county', standalone: true, imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive, SearchPipe], template: "<div class=\"dashboard-wrapper\">\n  <!-- SIDEBAR -->\n  <aside class=\"sidebar\">\n    <nav class=\"sidebar-nav\">\n      <!-- 1. Dashboard -->\n      <a class=\"nav-item\" routerLink=\"/county-education\" routerLinkActive=\"active\">\n        <i class=\"bi bi-grid-fill\"></i>\n        <span>Dashboard</span>\n      </a>\n\n      <!-- 2. Menu Search -->\n      <a class=\"nav-item\">\n        <i class=\"bi bi-search\"></i>\n        <span>Menu Search</span>\n      </a>\n\n      <!-- 3. KEMIS Reports -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-clipboard-check\"></i>\n          <span>KEMIS Reports</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li>\n            <a routerLink=\"/institution-registered-county\">Institutions onboarded in the County</a>\n          </li>\n          <li><a routerLink=\"/learners-registered-county\">Learner list in the County</a></li>\n          <li><a routerLink=\"/learners-per-grade-county\">Learners Per Grade in the County</a></li>\n          <li><a routerLink=\"/pending-institution-county\">Pending Institutions onboarding</a></li>\n          <li>\n            <a routerLink=\"/institutions-onboarded-per-cluster\"\n              >Institution Onboarding per Cluster</a\n            >\n          </li>\n          <li>\n            <a routerLink=\"/learners-registered-per-cluster\">Learners Registered Per Cluster</a>\n          </li>\n        </ul>\n      </div>\n\n      <!-- 4. Registration -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-pencil-square\"></i>\n          <span>Registration</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a routerLink=\"#\">Learner Transfer approval</a></li>\n          <li><a routerLink=\"#\">Learner Admissions</a></li>\n          <li><a routerLink=\"#\">Institution Update Request</a></li>\n          <li><a routerLink=\"/sign-up\">User Registration</a></li>\n        </ul>\n      </div>\n\n      <!-- 5. Escalations -->\n      <a class=\"nav-item text-danger mt-4\">\n        <i class=\"bi bi-book\"></i>\n        <span>Escalations</span>\n      </a>\n\n      <!-- 6. Admin Registration -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-pencil-square\"></i>\n          <span>Admin Registration</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a routerLink=\"#\">Institution Approval</a></li>\n          <li><a routerLink=\"#\">Learner Transfer Appeal</a></li>\n          <li><a routerLink=\"/sign-up\">System Admin User Registration</a></li>\n          <li><a routerLink=\"#\">Certificate Issuance recommendation</a></li>\n          <li><a routerLink=\"#\">Institution Details Update Approval</a></li>\n          <li><a routerLink=\"#\">Institution Email Update</a></li>\n        </ul>\n      </div>\n\n      <!-- 7. User Manual -->\n      <a class=\"nav-item text-danger mt-4\">\n        <i class=\"bi bi-book\"></i>\n        <span>User Manual</span>\n      </a>\n    </nav>\n  </aside>\n\n  <!-- MAIN CONTENT -->\n  <main class=\"main-content\">\n    <!-- THE MISSING HEADER\n    <header class=\"top-header\">\n      <div class=\"header-left\">\n        <button class=\"back-btn\" routerLink=\"/county-education\">\n          <i class=\"bi bi-chevron-left\"></i>\n        </button>\n      </div>\n      <div class=\"header-right\">\n        <div class=\"user-profile\">\n          <div class=\"avatar\">\n            <i class=\"bi bi-person-fill\"></i>\n          </div>\n          <div class=\"user-info\">\n            <span class=\"name\">NAIROBI CDE</span>\n            <span class=\"role\">CDE</span>\n          </div>\n        </div>\n      </div>\n    </header> -->\n\n    <!-- Page Content -->\n    <div class=\"page-container\">\n      <div class=\"page-header\">\n        <h2>Learners Registered Per County</h2>\n      </div>\n\n      <!-- Filters Section -->\n      <div class=\"filter-section\">\n        <div class=\"filter-grid\">\n          <div class=\"filter-group\">\n            <label>Institution Level</label>\n            <select class=\"form-select\" [(ngModel)]=\"filter.institutionLevel\">\n              <option *ngFor=\"let level of institutionLevels\" [value]=\"level\">{{ level }}</option>\n            </select>\n          </div>\n\n          <div class=\"filter-group\">\n            <label>County</label>\n            <select class=\"form-select bg-light\" [(ngModel)]=\"filter.county\">\n              <option *ngFor=\"let c of counties\" [value]=\"c\">{{ c }}</option>\n            </select>\n          </div>\n\n          <div class=\"filter-group\">\n            <label>Gender</label>\n            <select class=\"form-select\" [(ngModel)]=\"filter.gender\">\n              <option *ngFor=\"let gender of genders\" [value]=\"gender\">{{ gender }}</option>\n            </select>\n          </div>\n\n          <div class=\"filter-group\">\n            <label>Grade</label>\n            <select class=\"form-select\" [(ngModel)]=\"filter.grade\">\n              <option *ngFor=\"let grade of grades\" [value]=\"grade\">{{ grade }}</option>\n            </select>\n          </div>\n\n          <div class=\"filter-group\">\n            <label>From</label>\n            <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.fromDate\" />\n          </div>\n\n          <div class=\"filter-group\">\n            <label>To</label>\n            <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.toDate\" />\n          </div>\n\n          <div class=\"filter-group empty-spacer\"></div>\n\n          <div class=\"filter-group align-end\">\n            <button class=\"btn-search\" (click)=\"onSearch()\">Search</button>\n          </div>\n        </div>\n\n        <div class=\"action-row\">\n          <button\n            class=\"btn-download\"\n            type=\"button\"\n            aria-haspopup=\"dialog\"\n            (click)=\"download.open(exportTable, 'Learners_County')\"\n          >\n            Download <i class=\"bi bi-caret-down-fill ms-1\"></i>\n          </button>\n        </div>\n      </div>\n\n      <!-- Table Section -->\n      <div class=\"table-section\">\n        <div class=\"table-search-row\">\n          <input\n            type=\"text\"\n            class=\"form-control search-input\"\n            placeholder=\"Search\"\n            [(ngModel)]=\"tableSearch\"\n          />\n        </div>\n\n        <div class=\"table-responsive\">\n          <table #exportTable class=\"custom-table\">\n            <thead>\n              <tr>\n                <th>S. No</th>\n                <th>Unique Learner Identifier (ULI)</th>\n                <th>KCPE/KCSE Index Number</th>\n                <th>Learner First Name</th>\n                <th>Learner Middle Name</th>\n                <th>Learner Last Name</th>\n                <th>Institution</th>\n                <th>Grade</th>\n                <th>Gender</th>\n                <th>SNE Status</th>\n                <th>SNE Type</th>\n                <th>Age</th>\n                <th>Created Date</th>\n                <th>Created By</th>\n                <th>Constituency</th>\n              </tr>\n            </thead>\n            <tbody>\n              <tr *ngFor=\"let learner of learners | search: tableSearch; let i = index\">\n                <td class=\"text-center\">{{ i + 1 }}</td>\n                <td>{{ learner.uli }}</td>\n                <td>{{ learner.indexNo }}</td>\n                <td>{{ learner.firstName }}</td>\n                <td>{{ learner.middleName }}</td>\n                <td>{{ learner.lastName }}</td>\n                <td>{{ learner.institution }}</td>\n                <td>{{ learner.grade }}</td>\n                <td>{{ learner.gender }}</td>\n                <td>{{ learner.sneStatus }}</td>\n                <td>{{ learner.sneType }}</td>\n                <td>{{ learner.age }}</td>\n                <td>{{ learner.createdDate }}</td>\n                <td>{{ learner.createdBy }}</td>\n                <td>{{ learner.constituency }}</td>\n              </tr>\n            </tbody>\n          </table>\n        </div>\n\n        <div class=\"table-footer\">\n          <span>Showing 1-25 of 2653 entries</span>\n        </div>\n      </div>\n    </div>\n  </main>\n</div>\n\n", styles: ["/* 1. Fix the main wrapper to hide scrollbars */\n.dashboard-wrapper {\n  display: flex;\n  height: 100vh;\n  width: 100vw;\n  background-color: #f4f7f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  overflow: hidden;\n}\n\n/* 2. Fix the Sidebar */\n.sidebar {\n  width: 260px;\n  background: var(--kemis-white, #ffffff);\n  border-right: 1px solid #e0e0e0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 1rem;\n  overflow: visible !important;\n  z-index: 1000;\n}\n\n.sidebar-nav {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding-bottom: 2rem;\n  overflow: visible !important;\n}\n\n\n.sidebar::-webkit-scrollbar,\n.sidebar-nav::-webkit-scrollbar {\n  display: none;\n}\n.sidebar-logo img {\n  height: 60px;\n  margin-bottom: 2rem;\n}\n\n.nav-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #00b4d8;\n  text-decoration: none;\n  padding: 0.8rem;\n  width: 85%;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.nav-item i { font-size: 1.5rem; margin-bottom: 4px; }\n.nav-item span { font-size: 0.8rem; font-weight: 600; text-align: center; }\n.nav-item:hover, .nav-item.active { background-color: #f0f8ff; }\n.nav-item.text-danger { color: var(--kemis-red, #dc143c) !important; }\n\n/* Dropdowns */\n.nav-parent {\n  position: relative;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n.nav-children {\n  position: absolute;\n  left: 100%;\n  top: 0;\n  background-color: #ffffff;\n  min-width: 250px;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  border-radius: 0 8px 8px 0;\n  box-shadow: 4px 4px 15px rgba(0, 0, 0, 0.1);\n  border: 1px solid #e0e0e0;\n  border-left: none;\n  opacity: 0;\n  visibility: hidden;\n  transform: translateX(-10px);\n  transition: all 0.2s ease-in-out;\n  z-index: 1000;\n}\n\n.nav-children li a {\n  display: block;\n  padding: 12px 20px;\n  color: #00b4d8;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 500;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s, color 0.2s;\n  text-align: left;\n}\n\n.nav-children li:last-child a { border-bottom: none; }\n.nav-children li a:hover { background-color: #f4f7f9; color: var(--kemis-blue, #1e40af); padding-left: 25px; }\n\n.nav-parent.has-children:hover .nav-children { opacity: 1; visibility: visible; transform: translateX(0); }\n.nav-parent.has-children:hover > .nav-item { background-color: #f0f8ff; }\n\n/*  BASE LAYOUT */\n.main-content {\n  flex: 1;\n  min-width: 0;\n  overflow: auto;\n}\n\n.page-container {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n.page-header {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header h2 {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n\n/*  FILTERS SECTION */\n.filter-section {\n  margin-bottom: 3rem;\n}\n\n.filter-grid {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr); /* 4 columns to match the screenshot layout */\n  gap: 1.5rem 2rem;\n  max-width: 1300px;\n  margin-bottom: 1.5rem;\n}\n\n.filter-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.filter-group label {\n  font-size: 0.9rem;\n  color: #555;\n  font-weight: 500;\n}\n\n.filter-group .form-control,\n.filter-group .form-select {\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.6rem 0.8rem;\n  font-size: 0.95rem;\n  color: #333;\n  width: 100%;\n}\n\n.filter-group .form-select.bg-light {\n  background-color: #eef2f6;\n  border-color: #d0d7de;\n}\n\n/* Aligns the Search button to the bottom right of its grid cell */\n.align-end {\n  justify-content: flex-end;\n}\n\n/* Actions */\n.action-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  max-width: 1300px;\n}\n\n.btn-download {\n  background-color: #6c757d;\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n}\n\n.btn-download:hover {\n  background-color: #5a6268;\n}\n\n.btn-search {\n  background-color: white;\n  color: #dc3545;\n  border: 1px solid #dc3545;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n  width: 100%;\n}\n\n.btn-search:hover {\n  background-color: #f8d7da;\n}\n\n/*  TABLE SECTION */\n.table-section {\n  width: 100%;\n}\n\n.table-search-row {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 1rem;\n}\n\n.search-input {\n  width: 300px;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.5rem 1rem;\n  font-size: 0.9rem;\n}\n\n.table-responsive {\n  width: 100%;\n  overflow-x: auto;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  background: white;\n}\n\n.custom-table {\n  width: 100%;\n  border-collapse: collapse;\n  white-space: nowrap;\n}\n\n/* Custom Blue Table Header */\n.custom-table thead {\n  background-color: #00b4d8;\n  color: white;\n}\n\n.custom-table th {\n  padding: 0.8rem 1rem;\n  text-align: left;\n  font-size: 0.85rem;\n  font-weight: 600;\n  border-right: 1px solid rgba(255,255,255,0.2);\n}\n\n.custom-table th:last-child {\n  border-right: none;\n}\n\n.custom-table td {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e0e0e0;\n  border-right: 1px solid #e0e0e0;\n  font-size: 0.9rem;\n  color: #333;\n}\n\n.custom-table tbody tr:hover {\n  background-color: #f8f9fa;\n}\n\n.text-center {\n  text-align: center;\n}\n\n/* Table Footer */\n.table-footer {\n  display: flex;\n  justify-content: flex-start;\n  padding: 1rem 0;\n  font-size: 0.9rem;\n  color: #555;\n}\n\n/* Responsive */\n@media (max-width: 1200px) {\n  .filter-grid {\n    grid-template-columns: repeat(3, 1fr);\n  }\n}\n\n@media (max-width: 992px) {\n  .filter-grid {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}\n\n@media (max-width: 768px) {\n  .filter-grid {\n    grid-template-columns: 1fr;\n  }\n  .action-row {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 1rem;\n  }\n  .search-input {\n    width: 100%;\n  }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LearnersRegisteredCounty, { className: "LearnersRegisteredCounty", filePath: "app/pages/learners-registered-county/learners-registered-county.ts", lineNumber: 18 }); })();
