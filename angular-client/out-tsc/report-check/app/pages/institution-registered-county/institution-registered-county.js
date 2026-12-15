import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { RouterLink, RouterLinkActive } from '@angular/router'; //nav l
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
function InstitutionRegisteredCounty_option_96_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", level_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(level_r2);
} }
function InstitutionRegisteredCounty_option_109_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r3);
} }
function InstitutionRegisteredCounty_option_114_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 43);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const sub_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", sub_r4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(sub_r4);
} }
function InstitutionRegisteredCounty_tr_152_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 44);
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
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const inst_r7 = ctx.$implicit;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.institutionId);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.certificateNumber);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.institutionType);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.institutionName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.mobileNo);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.institutionLevel);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.subCounty);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.createdAt);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.headOfInstitution);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.constituency);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(inst_r7.emailId);
} }
export class InstitutionRegisteredCounty {
    constructor() {
        this.http = inject(HttpClient);
        //  private router = inject(Router);
        this.cdr = inject(ChangeDetectorRef);
        // Filter Options
        this.institutionLevels = ['All', 'Pre-Primary', 'Primary', 'Junior School', 'Secondary', 'High School'];
        this.county = [];
        this.subCounty = ['All'];
        // Filter Model
        this.filter = {
            institutionLevel: 'All',
            fromDate: '',
            toDate: '',
            county: '',
            subCounty: 'All'
        };
        // Live Table Data
        this.allInstitutions = [];
        this.institutions = [];
        this.tableSearch = '';
    }
    ngOnInit() {
        this.http.get('http://localhost:5215/api/county-education/profile').subscribe({
            next: ({ county }) => {
                this.county = [county];
                this.filter.county = county;
                this.fetchApprovedInstitutions();
            },
            error: (err) => console.error('Failed to load county profile', err)
        });
    }
    fetchApprovedInstitutions() {
        this.http.get('http://localhost:5215/api/county-education/institutions', { params: { county: this.filter.county, status: 'approved' } }).subscribe({
            next: (res) => {
                this.allInstitutions = res.schools || [];
                this.subCounty = [...new Set(['All', ...this.allInstitutions.map(school => school.subCounty).filter(Boolean)])];
                this.institutions = [...this.allInstitutions];
                this.cdr.detectChanges();
            },
            error: (err) => console.error('Failed to fetch institutions', err)
        });
    }
    onSearch() {
        let filtered = this.allInstitutions;
        if (this.filter.subCounty !== 'All') {
            filtered = filtered.filter(i => i.subCounty === this.filter.subCounty);
        }
        if (this.filter.institutionLevel !== 'All') {
            filtered = filtered.filter(i => i.institutionLevel === this.filter.institutionLevel);
        }
        this.institutions = filtered;
        this.cdr.detectChanges();
    }
    static { this.ɵfac = function InstitutionRegisteredCounty_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || InstitutionRegisteredCounty)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: InstitutionRegisteredCounty, selectors: [["app-institutions-registered-county"]], decls: 156, vars: 13, consts: [["exportTable", ""], ["download", ""], [1, "dashboard-wrapper"], [1, "sidebar"], [1, "sidebar-nav"], ["routerLink", "/county-education", "routerLinkActive", "active", 1, "nav-item"], [1, "bi", "bi-grid-fill"], [1, "nav-item"], [1, "bi", "bi-search"], [1, "nav-parent", "has-children"], [1, "bi", "bi-clipboard-check"], [1, "nav-children"], ["routerLink", "/institution-registered-county"], ["routerLink", "/learners-registered-county"], ["routerLink", "/learners-per-grade-county"], ["routerLink", "/pending-institution-county"], ["routerLink", "/institutions-onboarded-per-cluster"], ["routerLink", "/learners-registered-per-cluster"], [1, "bi", "bi-pencil-square"], ["routerLink", "#"], ["routerLink", "/sign-up"], [1, "nav-item", "text-danger", "mt-4"], [1, "bi", "bi-book"], [1, "main-content"], [1, "page-container"], [1, "page-header"], [1, "filter-section"], [1, "filter-grid"], [1, "filter-group"], [1, "form-select", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-select", "bg-light", 3, "ngModelChange", "ngModel"], [1, "action-row"], ["type", "button", "aria-haspopup", "dialog", 1, "btn-download", 3, "click"], [1, "bi", "bi-caret-down-fill", "ms-1"], [1, "table-section"], [1, "table-search-row"], ["type", "text", "placeholder", "Search", 1, "form-control", "search-input", 3, "ngModelChange", "ngModel"], [1, "btn-search", 3, "click"], [1, "table-responsive"], [1, "custom-table"], [4, "ngFor", "ngForOf"], [3, "value"], [1, "text-center"]], template: function InstitutionRegisteredCounty_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 2)(1, "aside", 3)(2, "nav", 4)(3, "a", 5);
            i0.ɵɵelement(4, "i", 6);
            i0.ɵɵelementStart(5, "span");
            i0.ɵɵtext(6, "Dashboard");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "a", 7);
            i0.ɵɵelement(8, "i", 8);
            i0.ɵɵelementStart(9, "span");
            i0.ɵɵtext(10, "Menu Search");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "div", 9)(12, "a", 7);
            i0.ɵɵelement(13, "i", 10);
            i0.ɵɵelementStart(14, "span");
            i0.ɵɵtext(15, "KEMIS Reports");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "ul", 11)(17, "li")(18, "a", 12);
            i0.ɵɵtext(19, "Institutions onboarded in the County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "li")(21, "a", 13);
            i0.ɵɵtext(22, "Learner list in the County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(23, "li")(24, "a", 14);
            i0.ɵɵtext(25, "Learners Per Grade in the County");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(26, "li")(27, "a", 15);
            i0.ɵɵtext(28, "Pending Institutions onboarding");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "li")(30, "a", 16);
            i0.ɵɵtext(31, "Institution Onboarding per Cluster");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(32, "li")(33, "a", 17);
            i0.ɵɵtext(34, "Learners Registered Per Cluster");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(35, "div", 9)(36, "a", 7);
            i0.ɵɵelement(37, "i", 18);
            i0.ɵɵelementStart(38, "span");
            i0.ɵɵtext(39, "Registration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(40, "ul", 11)(41, "li")(42, "a", 19);
            i0.ɵɵtext(43, "Learner Transfer approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(44, "li")(45, "a", 19);
            i0.ɵɵtext(46, "Learner Admissions");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(47, "li")(48, "a", 19);
            i0.ɵɵtext(49, "Institution Update Request");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(50, "li")(51, "a", 20);
            i0.ɵɵtext(52, "User Registration");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(53, "a", 21);
            i0.ɵɵelement(54, "i", 22);
            i0.ɵɵelementStart(55, "span");
            i0.ɵɵtext(56, "Escalations");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(57, "div", 9)(58, "a", 7);
            i0.ɵɵelement(59, "i", 18);
            i0.ɵɵelementStart(60, "span");
            i0.ɵɵtext(61, "Admin Registration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(62, "ul", 11)(63, "li")(64, "a", 19);
            i0.ɵɵtext(65, "Institution Approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(66, "li")(67, "a", 19);
            i0.ɵɵtext(68, "Learner Transfer Appeal");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(69, "li")(70, "a", 20);
            i0.ɵɵtext(71, "System Admin User Registration");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(72, "li")(73, "a", 19);
            i0.ɵɵtext(74, "Certificate Issuance recommendation");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(75, "li")(76, "a", 19);
            i0.ɵɵtext(77, "Institution Details Update Approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(78, "li")(79, "a", 19);
            i0.ɵɵtext(80, "Institution Email Update");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(81, "a", 21);
            i0.ɵɵelement(82, "i", 22);
            i0.ɵɵelementStart(83, "span");
            i0.ɵɵtext(84, "User Manual");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(85, "main", 23)(86, "div", 24)(87, "div", 25)(88, "h2");
            i0.ɵɵtext(89, "List of institutions onboarded per county");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(90, "div", 26)(91, "div", 27)(92, "div", 28)(93, "label");
            i0.ɵɵtext(94, "Institution Level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(95, "select", 29);
            i0.ɵɵtwoWayListener("ngModelChange", function InstitutionRegisteredCounty_Template_select_ngModelChange_95_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.institutionLevel, $event) || (ctx.filter.institutionLevel = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(96, InstitutionRegisteredCounty_option_96_Template, 2, 2, "option", 30);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(97, "div", 28)(98, "label");
            i0.ɵɵtext(99, "From");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(100, "input", 31);
            i0.ɵɵtwoWayListener("ngModelChange", function InstitutionRegisteredCounty_Template_input_ngModelChange_100_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.fromDate, $event) || (ctx.filter.fromDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(101, "div", 28)(102, "label");
            i0.ɵɵtext(103, "To");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(104, "input", 31);
            i0.ɵɵtwoWayListener("ngModelChange", function InstitutionRegisteredCounty_Template_input_ngModelChange_104_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.toDate, $event) || (ctx.filter.toDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(105, "div", 28)(106, "label");
            i0.ɵɵtext(107, "County");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(108, "select", 32);
            i0.ɵɵtwoWayListener("ngModelChange", function InstitutionRegisteredCounty_Template_select_ngModelChange_108_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.county, $event) || (ctx.filter.county = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(109, InstitutionRegisteredCounty_option_109_Template, 2, 2, "option", 30);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(110, "div", 28)(111, "label");
            i0.ɵɵtext(112, "Subcounty");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(113, "select", 29);
            i0.ɵɵtwoWayListener("ngModelChange", function InstitutionRegisteredCounty_Template_select_ngModelChange_113_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.subCounty, $event) || (ctx.filter.subCounty = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(114, InstitutionRegisteredCounty_option_114_Template, 2, 2, "option", 30);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(115, "div", 33)(116, "button", 34);
            i0.ɵɵlistener("click", function InstitutionRegisteredCounty_Template_button_click_116_listener() { i0.ɵɵrestoreView(_r1); const exportTable_r5 = i0.ɵɵreference(126); const download_r6 = i0.ɵɵreference(155); return i0.ɵɵresetView(download_r6.open(exportTable_r5, "Institutions_County")); });
            i0.ɵɵtext(117, " Download ");
            i0.ɵɵelement(118, "i", 35);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(119, "div", 36)(120, "div", 37)(121, "input", 38);
            i0.ɵɵtwoWayListener("ngModelChange", function InstitutionRegisteredCounty_Template_input_ngModelChange_121_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.tableSearch, $event) || (ctx.tableSearch = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(122, "button", 39);
            i0.ɵɵlistener("click", function InstitutionRegisteredCounty_Template_button_click_122_listener() { return ctx.onSearch(); });
            i0.ɵɵtext(123, " Search ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(124, "div", 40)(125, "table", 41, 0)(127, "thead")(128, "tr")(129, "th");
            i0.ɵɵtext(130, "S. No");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(131, "th");
            i0.ɵɵtext(132, "Institution Certificate Number");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(133, "th");
            i0.ɵɵtext(134, "Institution Type");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(135, "th");
            i0.ɵɵtext(136, "Institution Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(137, "th");
            i0.ɵɵtext(138, "Institution Telephone Number/Landline");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(139, "th");
            i0.ɵɵtext(140, "Institution Level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(141, "th");
            i0.ɵɵtext(142, "Sub County");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(143, "th");
            i0.ɵɵtext(144, "Created Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(145, "th");
            i0.ɵɵtext(146, "Created By");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(147, "th");
            i0.ɵɵtext(148, "Constituency");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(149, "th");
            i0.ɵɵtext(150, "Institution Email");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(151, "tbody");
            i0.ɵɵtemplate(152, InstitutionRegisteredCounty_tr_152_Template, 23, 11, "tr", 42);
            i0.ɵɵpipe(153, "search");
            i0.ɵɵelementEnd()()()()()()();
            i0.ɵɵelement(154, "app-download-format-picker", null, 1);
        } if (rf & 2) {
            i0.ɵɵadvance(95);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.institutionLevel);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.institutionLevels);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.fromDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.toDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.county);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.county);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.subCounty);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.subCounty);
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.tableSearch);
            i0.ɵɵadvance(31);
            i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind2(153, 10, ctx.institutions, ctx.tableSearch));
        } }, dependencies: [DownloadFormatPicker, CommonModule, i1.NgForOf, FormsModule, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.SelectControlValueAccessor, i2.NgControlStatus, i2.NgModel, RouterLink, RouterLinkActive, SearchPipe], styles: ["\n.dashboard-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  height: 100vh;\n  width: 100vw;\n  background-color: #f4f7f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  overflow: hidden;\n}\n\n\n.sidebar[_ngcontent-%COMP%] {\n  width: 260px;\n  background: var(--kemis-white, #ffffff);\n  border-right: 1px solid #e0e0e0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 1rem;\n  overflow: visible !important;\n  z-index: 1000;\n}\n\n.sidebar-nav[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding-bottom: 2rem;\n  overflow: visible !important;\n}\n\n\n.sidebar[_ngcontent-%COMP%]::-webkit-scrollbar, \n.sidebar-nav[_ngcontent-%COMP%]::-webkit-scrollbar {\n  display: none;\n}\n.sidebar-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 60px;\n  margin-bottom: 2rem;\n}\n\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #00b4d8;\n  text-decoration: none;\n  padding: 0.8rem;\n  width: 85%;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.nav-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { font-size: 1.5rem; margin-bottom: 4px; }\n.nav-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 0.8rem; font-weight: 600; text-align: center; }\n.nav-item[_ngcontent-%COMP%]:hover, .nav-item.active[_ngcontent-%COMP%] { background-color: #f0f8ff; }\n.nav-item.text-danger[_ngcontent-%COMP%] { color: var(--kemis-red, #dc143c) !important; }\n\n\n.nav-parent[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n.nav-children[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 100%;\n  top: 0;\n  background-color: #ffffff;\n  min-width: 250px;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  border-radius: 0 8px 8px 0;\n  box-shadow: 4px 4px 15px rgba(0, 0, 0, 0.1);\n  border: 1px solid #e0e0e0;\n  border-left: none;\n  opacity: 0;\n  visibility: hidden;\n  transform: translateX(-10px);\n  transition: all 0.2s ease-in-out;\n  z-index: 1000;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 12px 20px;\n  color: #00b4d8;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 500;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s, color 0.2s;\n  text-align: left;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child   a[_ngcontent-%COMP%] { border-bottom: none; }\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover { background-color: #f4f7f9; color: var(--kemis-blue, #1e40af); padding-left: 25px; }\n\n.nav-parent.has-children[_ngcontent-%COMP%]:hover   .nav-children[_ngcontent-%COMP%] { opacity: 1; visibility: visible; transform: translateX(0); }\n.nav-parent.has-children[_ngcontent-%COMP%]:hover    > .nav-item[_ngcontent-%COMP%] { background-color: #f0f8ff; }\n\n\n\n\n.main-content[_ngcontent-%COMP%] {\n  flex-grow: 1; \n  height: 100vh;\n  overflow-y: auto; \n  overflow-x: hidden;\n}\n\n.page-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  padding: 2rem;\n  min-height: 100%; \n}\n\n.page-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n\n\n\n\n.filter-section[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.filter-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem 2rem;\n  max-width: 1000px;\n  margin-bottom: 2rem;\n}\n\n.filter-group[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n  color: #555;\n  font-weight: 500;\n}\n\n.filter-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], \n.filter-group[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.6rem 0.8rem;\n  font-size: 0.95rem;\n  color: #333;\n}\n\n.filter-group[_ngcontent-%COMP%]   .form-select.bg-light[_ngcontent-%COMP%] {\n  background-color: #eef2f6;\n  border-color: #d0d7de;\n}\n\n\n\n\n.action-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  max-width: 1000px;\n  margin-bottom: 2rem;\n}\n\n.btn-download[_ngcontent-%COMP%] {\n  background-color: #6c757d;\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n}\n\n.btn-download[_ngcontent-%COMP%]:hover { background-color: #5a6268; }\n\n.btn-search[_ngcontent-%COMP%] {\n  background-color: white;\n  color: #dc3545;\n  border: 1px solid #dc3545;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n\n.btn-search[_ngcontent-%COMP%]:hover { background-color: #f8d7da; }\n\n\n\n\n.table-section[_ngcontent-%COMP%] { width: 100%; }\n\n.table-search-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 1rem;\n}\n\n.search-input[_ngcontent-%COMP%] {\n  width: 300px;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.5rem 1rem;\n  font-size: 0.9rem;\n}\n\n.table-responsive[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow-x: auto;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n}\n\n.custom-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  white-space: nowrap;\n}\n\n.custom-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n  background-color: #00b4d8;\n  color: white;\n}\n\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 0.8rem 1rem;\n  text-align: left;\n  font-size: 0.85rem;\n  font-weight: 600;\n  border-right: 1px solid rgba(255,255,255,0.2);\n}\n\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:last-child { border-right: none; }\n\n.custom-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e0e0e0;\n  border-right: 1px solid #e0e0e0;\n  font-size: 0.9rem;\n  color: #333;\n}\n\n.custom-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover { background-color: #f8f9fa; }\n\n.text-center[_ngcontent-%COMP%] { text-align: center; }\n\n\n\n\n@media (max-width: 992px) {\n  .filter-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (max-width: 768px) {\n  .filter-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .action-row[_ngcontent-%COMP%] { flex-direction: column; align-items: flex-start; gap: 1rem; }\n  .search-input[_ngcontent-%COMP%] { width: 100%; }\n  .sidebar[_ngcontent-%COMP%] { width: 80px; } \n  .nav-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: none; }\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(InstitutionRegisteredCounty, [{
        type: Component,
        args: [{ selector: 'app-institutions-registered-county', standalone: true, imports: [DownloadFormatPicker, CommonModule, FormsModule, RouterLink, RouterLinkActive, SearchPipe], template: "<div class=\"dashboard-wrapper\">\n\n  <!-- SIDEBAR -->\n  <aside class=\"sidebar\">\n    <nav class=\"sidebar-nav\">\n\n      <!-- 1. Dashboard (No children) -->\n      <a class=\"nav-item\" routerLink=\"/county-education\" routerLinkActive=\"active\">\n        <i class=\"bi bi-grid-fill\"></i>\n        <span>Dashboard</span>\n      </a>\n\n      <!-- 2. Menu Search (No children) -->\n      <a class=\"nav-item\">\n        <i class=\"bi bi-search\"></i>\n        <span>Menu Search</span>\n      </a>\n\n      <!-- 3. KEMIS Reports (Has children) -->\n      <!-- Notice the 'has-children' class added below -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-clipboard-check\"></i>\n          <span>KEMIS Reports</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a routerLink=\"/institution-registered-county\">Institutions onboarded in the County</a></li>\n          <li><a routerLink=\"/learners-registered-county\">Learner list in the County</a></li>\n          <li><a routerLink=\"/learners-per-grade-county\">Learners Per Grade in the County</a></li>\n          <li><a routerLink=\"/pending-institution-county\">Pending Institutions onboarding</a></li>\n          <li><a routerLink=\"/institutions-onboarded-per-cluster\">Institution Onboarding per Cluster</a></li>\n          <li><a routerLink=\"/learners-registered-per-cluster\">Learners Registered Per Cluster</a></li>\n        </ul>\n      </div>\n\n      <!-- 4. Registration (Has children) -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-pencil-square\"></i>\n          <span>Registration</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a routerLink=\"#\">Learner Transfer approval</a></li>\n          <li><a routerLink=\"#\">Learner Admissions</a></li>\n          <li><a routerLink=\"#\">Institution Update Request</a></li>\n          <li><a routerLink=\"/sign-up\">User Registration</a></li>\n        </ul>\n      </div>\n\n      <!-- 5. Escalations (No children) -->\n      <a class=\"nav-item text-danger mt-4\">\n        <i class=\"bi bi-book\"></i>\n        <span>Escalations</span>\n      </a>\n\n      <!-- 6. Admin Registration (Has children) -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-pencil-square\"></i>\n          <span>Admin Registration</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a routerLink=\"#\">Institution Approval</a></li>\n          <li><a routerLink=\"#\">Learner Transfer Appeal</a></li>\n          <li><a routerLink=\"/sign-up\">System Admin User Registration</a></li>\n          <li><a routerLink=\"#\">Certificate Issuance recommendation</a></li>\n          <li><a routerLink=\"#\">Institution Details Update Approval</a></li>\n          <li><a routerLink=\"#\">Institution Email Update</a></li>\n        </ul>\n      </div>\n\n      <!-- 7. User Manual (No children) -->\n      <a class=\"nav-item text-danger mt-4\">\n        <i class=\"bi bi-book\"></i>\n        <span>User Manual</span>\n      </a>\n\n    </nav>\n  </aside>\n\n\n  <!-- MAIN CONTENT (Moved INSIDE the dashboard-wrapper) -->\n  <main class=\"main-content\">\n    <div class=\"page-container\">\n      <!-- Page Title -->\n      <div class=\"page-header\">\n        <h2>List of institutions onboarded per county</h2>\n      </div>\n\n      <!-- Filters Section -->\n      <div class=\"filter-section\">\n        <div class=\"filter-grid\">\n          <!-- Institution Level -->\n          <div class=\"filter-group\">\n            <label>Institution Level</label>\n            <select class=\"form-select\" [(ngModel)]=\"filter.institutionLevel\">\n              <option *ngFor=\"let level of institutionLevels\" [value]=\"level\">{{ level }}</option>\n            </select>\n          </div>\n\n          <!-- From Date -->\n          <div class=\"filter-group\">\n            <label>From</label>\n            <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.fromDate\">\n          </div>\n\n          <!-- To Date -->\n          <div class=\"filter-group\">\n            <label>To</label>\n            <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.toDate\">\n          </div>\n\n          <!-- County -->\n          <div class=\"filter-group\">\n            <label>County</label>\n            <select class=\"form-select bg-light\" [(ngModel)]=\"filter.county\">\n              <option *ngFor=\"let c of county\" [value]=\"c\">{{ c }}</option>\n            </select>\n          </div>\n\n          <!-- Subcounty -->\n          <div class=\"filter-group\">\n            <label>Subcounty</label>\n            <select class=\"form-select\" [(ngModel)]=\"filter.subCounty\">\n              <option *ngFor=\"let sub of subCounty\" [value]=\"sub\">{{ sub }}</option>\n            </select>\n          </div>\n        </div>\n\n        <div class=\"action-row\">\n          <button class=\"btn-download\" type=\"button\" aria-haspopup=\"dialog\" (click)=\"download.open(exportTable, 'Institutions_County')\">\n            Download <i class=\"bi bi-caret-down-fill ms-1\"></i>\n          </button>\n        </div>\n      </div>\n\n      <!-- Table Section -->\n      <div class=\"table-section\">\n        <!-- Table Search Bar -->\n        <div class=\"table-search-row\">\n          <input type=\"text\" class=\"form-control search-input\" placeholder=\"Search\" [(ngModel)]=\"tableSearch\">\n          <button class=\"btn-search\" (click)=\"onSearch()\">\n            Search\n          </button>\n        </div>\n\n        <!-- Data Table -->\n        <div class=\"table-responsive\">\n          <table #exportTable class=\"custom-table\">\n            <thead>\n              <tr>\n                <th>S. No</th>\n                <th>Institution Certificate Number</th>\n                <th>Institution Type</th>\n                <th>Institution Name</th>\n                <th>Institution Telephone Number/Landline</th>\n                <th>Institution Level</th>\n                <th>Sub County</th>\n                <th>Created Date</th>\n                <th>Created By</th>\n                <th>Constituency</th>\n                <th>Institution Email</th>\n              </tr>\n            </thead>\n            <tbody>\n              <tr *ngFor=\"let inst of institutions | search: tableSearch\">\n                <td class=\"text-center\">{{ inst.institutionId }}</td>\n                <td>{{ inst.certificateNumber }}</td>\n                <td>{{ inst.institutionType }}</td>\n                <td>{{ inst.institutionName }}</td>\n                <td>{{ inst.mobileNo }}</td>\n                <td>{{ inst.institutionLevel }}</td>\n                <td>{{ inst.subCounty }}</td>\n                <td>{{ inst.createdAt }}</td>\n                <td>{{ inst.headOfInstitution }}</td>\n                <td>{{ inst.constituency }}</td>\n                <td>{{ inst.emailId }}</td>\n              </tr>\n            </tbody>\n          </table>\n        </div>\n      </div>\n    </div>\n  </main>\n</div>\n\n<app-download-format-picker #download />\n", styles: ["/* 1. Fix the main wrapper to hide scrollbars */\n.dashboard-wrapper {\n  display: flex;\n  height: 100vh;\n  width: 100vw;\n  background-color: #f4f7f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  overflow: hidden;\n}\n\n/* 2. Fix the Sidebar */\n.sidebar {\n  width: 260px;\n  background: var(--kemis-white, #ffffff);\n  border-right: 1px solid #e0e0e0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 1rem;\n  overflow: visible !important;\n  z-index: 1000;\n}\n\n.sidebar-nav {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding-bottom: 2rem;\n  overflow: visible !important;\n}\n\n\n.sidebar::-webkit-scrollbar,\n.sidebar-nav::-webkit-scrollbar {\n  display: none;\n}\n.sidebar-logo img {\n  height: 60px;\n  margin-bottom: 2rem;\n}\n\n.nav-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #00b4d8;\n  text-decoration: none;\n  padding: 0.8rem;\n  width: 85%;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.nav-item i { font-size: 1.5rem; margin-bottom: 4px; }\n.nav-item span { font-size: 0.8rem; font-weight: 600; text-align: center; }\n.nav-item:hover, .nav-item.active { background-color: #f0f8ff; }\n.nav-item.text-danger { color: var(--kemis-red, #dc143c) !important; }\n\n/* Dropdowns */\n.nav-parent {\n  position: relative;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n.nav-children {\n  position: absolute;\n  left: 100%;\n  top: 0;\n  background-color: #ffffff;\n  min-width: 250px;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  border-radius: 0 8px 8px 0;\n  box-shadow: 4px 4px 15px rgba(0, 0, 0, 0.1);\n  border: 1px solid #e0e0e0;\n  border-left: none;\n  opacity: 0;\n  visibility: hidden;\n  transform: translateX(-10px);\n  transition: all 0.2s ease-in-out;\n  z-index: 1000;\n}\n\n.nav-children li a {\n  display: block;\n  padding: 12px 20px;\n  color: #00b4d8;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 500;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s, color 0.2s;\n  text-align: left;\n}\n\n.nav-children li:last-child a { border-bottom: none; }\n.nav-children li a:hover { background-color: #f4f7f9; color: var(--kemis-blue, #1e40af); padding-left: 25px; }\n\n.nav-parent.has-children:hover .nav-children { opacity: 1; visibility: visible; transform: translateX(0); }\n.nav-parent.has-children:hover > .nav-item { background-color: #f0f8ff; }\n\n/* ==========================================\n   3. MAIN CONTENT AREA (The Fix)\n   ========================================== */\n.main-content {\n  flex-grow: 1; /* Takes up all remaining space */\n  height: 100vh;\n  overflow-y: auto; /* ONLY the main content scrolls, not the sidebar */\n  overflow-x: hidden;\n}\n\n.page-container {\n  background-color: #ffffff;\n  padding: 2rem;\n  min-height: 100%; /* Fills the main-content area */\n}\n\n.page-header {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header h2 {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n\n/* ==========================================\n   4. FILTERS SECTION\n   ========================================== */\n.filter-section {\n  margin-bottom: 3rem;\n}\n\n.filter-grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 1.5rem 2rem;\n  max-width: 1000px;\n  margin-bottom: 2rem;\n}\n\n.filter-group {\n  display: flex;\n  flex-direction: column;\n  gap: 0.5rem;\n}\n\n.filter-group label {\n  font-size: 0.9rem;\n  color: #555;\n  font-weight: 500;\n}\n\n.filter-group .form-control,\n.filter-group .form-select {\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.6rem 0.8rem;\n  font-size: 0.95rem;\n  color: #333;\n}\n\n.filter-group .form-select.bg-light {\n  background-color: #eef2f6;\n  border-color: #d0d7de;\n}\n\n/* ==========================================\n   ACTION BUTTONS\n   ========================================== */\n.action-row {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  max-width: 1000px;\n  margin-bottom: 2rem;\n}\n\n.btn-download {\n  background-color: #6c757d;\n  color: white;\n  border: none;\n  padding: 0.5rem 1rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  display: flex;\n  align-items: center;\n}\n\n.btn-download:hover { background-color: #5a6268; }\n\n.btn-search {\n  background-color: white;\n  color: #dc3545;\n  border: 1px solid #dc3545;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n\n.btn-search:hover { background-color: #f8d7da; }\n\n/* ==========================================\n   5. TABLE SECTION\n   ========================================== */\n.table-section { width: 100%; }\n\n.table-search-row {\n  display: flex;\n  justify-content: flex-end;\n  margin-bottom: 1rem;\n}\n\n.search-input {\n  width: 300px;\n  border-radius: 6px;\n  border: 1px solid #ccc;\n  padding: 0.5rem 1rem;\n  font-size: 0.9rem;\n}\n\n.table-responsive {\n  width: 100%;\n  overflow-x: auto;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n}\n\n.custom-table {\n  width: 100%;\n  border-collapse: collapse;\n  white-space: nowrap;\n}\n\n.custom-table thead {\n  background-color: #00b4d8;\n  color: white;\n}\n\n.custom-table th {\n  padding: 0.8rem 1rem;\n  text-align: left;\n  font-size: 0.85rem;\n  font-weight: 600;\n  border-right: 1px solid rgba(255,255,255,0.2);\n}\n\n.custom-table th:last-child { border-right: none; }\n\n.custom-table td {\n  padding: 0.75rem 1rem;\n  border-bottom: 1px solid #e0e0e0;\n  border-right: 1px solid #e0e0e0;\n  font-size: 0.9rem;\n  color: #333;\n}\n\n.custom-table tbody tr:hover { background-color: #f8f9fa; }\n\n.text-center { text-align: center; }\n\n/* ==========================================\n   6. RESPONSIVE ADJUSTMENTS\n   ========================================== */\n@media (max-width: 992px) {\n  .filter-grid { grid-template-columns: repeat(2, 1fr); }\n}\n\n@media (max-width: 768px) {\n  .filter-grid { grid-template-columns: 1fr; }\n  .action-row { flex-direction: column; align-items: flex-start; gap: 1rem; }\n  .search-input { width: 100%; }\n  .sidebar { width: 80px; } /* Collapse sidebar on mobile */\n  .nav-item span { display: none; }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(InstitutionRegisteredCounty, { className: "InstitutionRegisteredCounty", filePath: "app/pages/institution-registered-county/institution-registered-county.ts", lineNumber: 18 }); })();
