import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { SearchPipe } from '../../pipes/search.pipe';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
function LearnersRegisteredPerClusterSubCounty_option_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const level_r2 = ctx.$implicit;
    i0.ɵɵproperty("value", level_r2);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(level_r2);
} }
function LearnersRegisteredPerClusterSubCounty_option_15_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const cluster_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", cluster_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(cluster_r3);
} }
function LearnersRegisteredPerClusterSubCounty_option_28_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const county_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", county_r4);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(county_r4);
} }
function LearnersRegisteredPerClusterSubCounty_option_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 19);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const sub_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", sub_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(sub_r5);
} }
function LearnersRegisteredPerClusterSubCounty_div_43_tr_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 23);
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
    i0.ɵɵelementStart(15, "td")(16, "span", 24);
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(18, "td");
    i0.ɵɵtext(19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "td");
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "td");
    i0.ɵɵtext(23);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "td");
    i0.ɵɵtext(25);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "td");
    i0.ɵɵtext(27);
    i0.ɵɵpipe(28, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "td");
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const learner_r6 = ctx.$implicit;
    const i_r7 = ctx.index;
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i_r7 + 1);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.uli);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.knecAssessmentNumber);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.firstName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.middleName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.lastName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.institutionName);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(learner_r6.cluster || "Unassigned");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.grade);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.gender);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.isSne ? "YES" : "NO");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(learner_r6.age);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(28, 14, learner_r6.createdAt, "dd-MM-yyyy"));
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(learner_r6.constituency);
} }
function LearnersRegisteredPerClusterSubCounty_div_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 20)(1, "table", 21)(2, "thead")(3, "tr")(4, "th");
    i0.ɵɵtext(5, "S. No");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "th");
    i0.ɵɵtext(7, "Unique Learner Identifier (ULI)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "th");
    i0.ɵɵtext(9, "KCPE/KCSE Index Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "th");
    i0.ɵɵtext(11, "Learner First Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "th");
    i0.ɵɵtext(13, "Learner Middle Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "th");
    i0.ɵɵtext(15, "Learner Last Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "th");
    i0.ɵɵtext(17, "Institution");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "th");
    i0.ɵɵtext(19, "Cluster");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "th");
    i0.ɵɵtext(21, "Grade");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(22, "th");
    i0.ɵɵtext(23, "Gender");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "th");
    i0.ɵɵtext(25, "SNE Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(26, "th");
    i0.ɵɵtext(27, "Age");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(28, "th");
    i0.ɵɵtext(29, "Created Date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(30, "th");
    i0.ɵɵtext(31, "Constituency");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(32, "tbody");
    i0.ɵɵtemplate(33, LearnersRegisteredPerClusterSubCounty_div_43_tr_33_Template, 31, 17, "tr", 22);
    i0.ɵɵpipe(34, "search");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r7 = i0.ɵɵnextContext();
    i0.ɵɵadvance(33);
    i0.ɵɵproperty("ngForOf", i0.ɵɵpipeBind2(34, 1, ctx_r7.learners, ctx_r7.tableSearch));
} }
function LearnersRegisteredPerClusterSubCounty_ng_template_44_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 25);
    i0.ɵɵtext(1, "No Records to display");
    i0.ɵɵelementEnd();
} }
function LearnersRegisteredPerClusterSubCounty_div_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 26)(1, "span");
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r7 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate2("Showing 1-", ctx_r7.learners.length, " of ", ctx_r7.learners.length, " entries");
} }
// import { RouterLink, RouterLinkActive } from '@angular/router';
// import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
export class LearnersRegisteredPerClusterSubCounty {
    constructor() {
        this.http = inject(HttpClient);
        this.cdr = inject(ChangeDetectorRef);
        this.notification = inject(NotificationService);
        // --- Filter Options ---
        this.institutionLevels = ['All', 'Pre-Primary', 'Primary', 'Junior School', 'Pre-Vocational', 'Vocational'];
        this.clusters = ['All', 'Cluster 1', 'Cluster 2', 'Cluster 3', 'Cluster 4', 'Private'];
        this.counties = ['Nairobi'];
        this.subCounties = [];
        // --- Filter Model ---
        this.filter = {
            institutionLevel: 'All',
            cluster: 'All',
            fromDate: '',
            toDate: '',
            county: 'Nairobi',
            subCounty: 'All'
        };
        this.tableSearch = '';
        // --- Live Data ---
        this.allLearners = [];
        this.learners = [];
    }
    onDownload() {
        throw new Error('Method not implemented.');
    }
    ngOnInit() {
        // 1. Get the SCDE's subcounty from LocalStorage
        const storedSubCounty = localStorage.getItem('subCounty') || 'Embakasi Sub County';
        this.filter.subCounty = storedSubCounty.trim();
        this.subCounties = [this.filter.subCounty];
        // 2. Fetch the initial data
        this.fetchLearners();
    }
    fetchLearners() {
        // Use 'All' for the cluster param if it's currently set to 'All', 
        // otherwise pass the selected cluster.
        const clusterParam = this.filter.cluster === 'All' ? 'All' : this.filter.cluster;
        const url = `http://localhost:5215/api/Learners/cluster/subcounty/${encodeURIComponent(this.filter.subCounty)}?clusterName=${encodeURIComponent(clusterParam)}`;
        console.log(' Fetching learners from:', url);
        this.http.get(url).subscribe({
            next: (res) => {
                console.log(' Learners received:', res.length);
                // Calculate age dynamically for each learner
                this.allLearners = res.map(learner => ({
                    ...learner,
                    age: this.calculateAge(learner.dateOfBirth)
                }));
                this.learners = [...this.allLearners];
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error(' Failed to fetch learners:', err);
                this.notification.showError('Failed to load learners for this cluster.');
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
        //Default is "All" clusters before narrowing down
        if (this.filter.cluster === 'All') {
            this.fetchLearners();
            return;
        }
        let filtered = this.allLearners;
        if (this.filter.cluster !== 'All') {
            filtered = filtered.filter(l => l.cluster === this.filter.cluster);
        }
        if (this.filter.institutionLevel !== 'All') {
            filtered = filtered.filter(l => l.educationLevel === this.filter.institutionLevel);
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
    static { this.ɵfac = function LearnersRegisteredPerClusterSubCounty_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LearnersRegisteredPerClusterSubCounty)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LearnersRegisteredPerClusterSubCounty, selectors: [["app-learners-registered-per-cluster-sub-county"]], decls: 47, vars: 14, consts: [["noDataTpl", ""], [1, "page-container"], [1, "page-header"], [1, "filter-section"], [1, "filter-grid"], [1, "filter-group"], [1, "form-select", 3, "ngModelChange", "ngModel"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "date", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-select", "bg-light", 3, "ngModelChange", "ngModel"], [1, "action-row"], [1, "btn-download", 3, "click"], [1, "bi", "bi-caret-down-fill", "ms-1"], [1, "btn-search", 3, "click"], [1, "table-section"], [1, "table-search-row"], ["type", "text", "placeholder", "Search", 1, "form-control", "search-input", 3, "ngModelChange", "ngModel"], ["class", "table-responsive", 4, "ngIf", "ngIfElse"], ["class", "table-footer", 4, "ngIf"], [3, "value"], [1, "table-responsive"], [1, "custom-table"], [4, "ngFor", "ngForOf"], [1, "text-center"], [1, "badge-cluster"], [1, "no-data-message"], [1, "table-footer"]], template: function LearnersRegisteredPerClusterSubCounty_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h2");
            i0.ɵɵtext(3, "Learners Registered Per Cluster (Sub-County)");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "div", 3)(5, "div", 4)(6, "div", 5)(7, "label");
            i0.ɵɵtext(8, "Institution Level");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "select", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_select_ngModelChange_9_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.institutionLevel, $event) || (ctx.filter.institutionLevel = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(10, LearnersRegisteredPerClusterSubCounty_option_10_Template, 2, 2, "option", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "div", 5)(12, "label");
            i0.ɵɵtext(13, "Select Cluster");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "select", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_select_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.cluster, $event) || (ctx.filter.cluster = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(15, LearnersRegisteredPerClusterSubCounty_option_15_Template, 2, 2, "option", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "div", 5)(17, "label");
            i0.ɵɵtext(18, "From");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "input", 8);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_input_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.fromDate, $event) || (ctx.filter.fromDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "div", 5)(21, "label");
            i0.ɵɵtext(22, "To");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "input", 8);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_input_ngModelChange_23_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.toDate, $event) || (ctx.filter.toDate = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "div", 5)(25, "label");
            i0.ɵɵtext(26, "County");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "select", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_select_ngModelChange_27_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.county, $event) || (ctx.filter.county = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(28, LearnersRegisteredPerClusterSubCounty_option_28_Template, 2, 2, "option", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(29, "div", 5)(30, "label");
            i0.ɵɵtext(31, "Subcounty");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "select", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_select_ngModelChange_32_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.filter.subCounty, $event) || (ctx.filter.subCounty = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵtemplate(33, LearnersRegisteredPerClusterSubCounty_option_33_Template, 2, 2, "option", 7);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(34, "div", 10)(35, "button", 11);
            i0.ɵɵlistener("click", function LearnersRegisteredPerClusterSubCounty_Template_button_click_35_listener() { return ctx.onDownload(); });
            i0.ɵɵtext(36, " Download ");
            i0.ɵɵelement(37, "i", 12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(38, "button", 13);
            i0.ɵɵlistener("click", function LearnersRegisteredPerClusterSubCounty_Template_button_click_38_listener() { return ctx.onSearch(); });
            i0.ɵɵtext(39, " Search ");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(40, "div", 14)(41, "div", 15)(42, "input", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function LearnersRegisteredPerClusterSubCounty_Template_input_ngModelChange_42_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.tableSearch, $event) || (ctx.tableSearch = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(43, LearnersRegisteredPerClusterSubCounty_div_43_Template, 35, 4, "div", 17)(44, LearnersRegisteredPerClusterSubCounty_ng_template_44_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor)(46, LearnersRegisteredPerClusterSubCounty_div_46_Template, 3, 2, "div", 18);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            const noDataTpl_r9 = i0.ɵɵreference(45);
            i0.ɵɵadvance(9);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.institutionLevel);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.institutionLevels);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.cluster);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.clusters);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.fromDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.toDate);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.county);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.counties);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.filter.subCounty);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.subCounties);
            i0.ɵɵadvance(9);
            i0.ɵɵtwoWayProperty("ngModel", ctx.tableSearch);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.learners.length > 0)("ngIfElse", noDataTpl_r9);
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngIf", ctx.learners.length > 0);
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, FormsModule, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.SelectControlValueAccessor, i2.NgControlStatus, i2.NgModel, i1.DatePipe, SearchPipe], styles: ["\n.page-container[_ngcontent-%COMP%] { padding: 2rem; background: #fff; min-height: 100vh; font-family: system-ui, sans-serif; }\n.page-header[_ngcontent-%COMP%] { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; }\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.25rem; font-weight: 700; color: #1a1a1a; margin: 0; }\n\n\n.filter-section[_ngcontent-%COMP%] { margin-bottom: 2rem; }\n.filter-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem 3rem; max-width: 1200px; margin-bottom: 1.5rem; }\n.filter-group[_ngcontent-%COMP%] { display: flex; flex-direction: column; gap: 0.5rem; }\n.filter-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { font-size: 0.9rem; color: #555; font-weight: 500; }\n.filter-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%], .filter-group[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] { border-radius: 6px; border: 1px solid #ccc; padding: 0.6rem 0.8rem; font-size: 0.95rem; color: #333; }\n.filter-group[_ngcontent-%COMP%]   .form-select.bg-light[_ngcontent-%COMP%] { background-color: #eef2f6; border-color: #d0d7de; }\n\n\n.action-row[_ngcontent-%COMP%] { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; }\n.btn-download[_ngcontent-%COMP%] { background-color: #6c757d; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; font-weight: 600; cursor: pointer; display: flex; align-items: center; }\n.btn-download[_ngcontent-%COMP%]:hover { background-color: #5a6268; }\n.btn-search[_ngcontent-%COMP%] { background-color: white; color: #dc3545; border: 1px solid #dc3545; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; transition: all 0.2s; }\n.btn-search[_ngcontent-%COMP%]:hover { background-color: #f8d7da; }\n\n\n.table-section[_ngcontent-%COMP%] { width: 100%; }\n.table-search-row[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\n.search-input[_ngcontent-%COMP%] { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\n.table-responsive[_ngcontent-%COMP%] { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\n.custom-table[_ngcontent-%COMP%] { width: 100%; border-collapse: collapse; white-space: nowrap; }\n.custom-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] { background-color: #00b4d8; color: white; }\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\n.custom-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; color: #333; }\n.custom-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover { background-color: #f8f9fa; }\n\n.badge-cluster[_ngcontent-%COMP%] { background: #e0f2fe; color: #0369a1; padding: 0.3rem 0.7rem; border-radius: 12px; font-weight: 600; font-size: 0.8rem; display: inline-block; }\n\n.no-data-message[_ngcontent-%COMP%] { text-align: center; padding: 3rem 0; font-size: 1.1rem; color: #333; font-weight: 500; }\n.table-footer[_ngcontent-%COMP%] { margin-top: 1rem; font-size: 0.9rem; color: #555; }\n\n@media (max-width: 768px) {\n  .filter-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .action-row[_ngcontent-%COMP%] { flex-direction: column; align-items: flex-start; gap: 1rem; }\n  .search-input[_ngcontent-%COMP%] { width: 100%; }\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LearnersRegisteredPerClusterSubCounty, [{
        type: Component,
        args: [{ selector: 'app-learners-registered-per-cluster-sub-county', standalone: true, imports: [CommonModule, FormsModule, SearchPipe], template: "<div class=\"page-container\">\n  <div class=\"page-header\">\n    <h2>Learners Registered Per Cluster (Sub-County)</h2>\n  </div>\n\n  <!-- Filters Section -->\n  <div class=\"filter-section\">\n    <div class=\"filter-grid\">\n      \n      <!-- Institution Level -->\n      <div class=\"filter-group\">\n        <label>Institution Level</label>\n        <select class=\"form-select\" [(ngModel)]=\"filter.institutionLevel\">\n          <option *ngFor=\"let level of institutionLevels\" [value]=\"level\">{{ level }}</option>\n        </select>\n      </div>\n\n      <!-- Cluster -->\n      <div class=\"filter-group\">\n        <label>Select Cluster</label>\n        <select class=\"form-select\" [(ngModel)]=\"filter.cluster\">\n          <option *ngFor=\"let cluster of clusters\" [value]=\"cluster\">{{ cluster }}</option>\n        </select>\n      </div>\n\n      <!-- From Date -->\n      <div class=\"filter-group\">\n        <label>From</label>\n        <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.fromDate\">\n      </div>\n\n      <!-- To Date -->\n      <div class=\"filter-group\">\n        <label>To</label>\n        <input type=\"date\" class=\"form-control\" [(ngModel)]=\"filter.toDate\">\n      </div>\n\n      <!-- County (Locked to SCDE's county) -->\n      <div class=\"filter-group\">\n        <label>County</label>\n        <select class=\"form-select bg-light\" [(ngModel)]=\"filter.county\">\n          <option *ngFor=\"let county of counties\" [value]=\"county\">{{ county }}</option>\n        </select>\n      </div>\n\n      <!-- Subcounty (Locked to SCDE's subcounty) -->\n      <div class=\"filter-group\">\n        <label>Subcounty</label>\n        <select class=\"form-select bg-light\" [(ngModel)]=\"filter.subCounty\">\n          <option *ngFor=\"let sub of subCounties\" [value]=\"sub\">{{ sub }}</option>\n        </select>\n      </div>\n\n    </div>\n\n    <!-- Action Buttons -->\n    <div class=\"action-row\">\n      <button class=\"btn-download\" (click)=\"onDownload()\">\n        Download <i class=\"bi bi-caret-down-fill ms-1\"></i>\n      </button>\n      <button class=\"btn-search\" (click)=\"onSearch()\">\n        Search\n      </button>\n    </div>\n  </div>\n\n  <!-- Table Section -->\n  <div class=\"table-section\">\n    <div class=\"table-search-row\">\n      <input type=\"text\" class=\"form-control search-input\" placeholder=\"Search\" [(ngModel)]=\"tableSearch\">\n    </div>\n\n    <div class=\"table-responsive\" *ngIf=\"learners.length > 0; else noDataTpl\">\n      <table class=\"custom-table\">\n        <thead>\n          <tr>\n            <th>S. No</th>\n            <th>Unique Learner Identifier (ULI)</th>\n            <th>KCPE/KCSE Index Number</th>\n            <th>Learner First Name</th>\n            <th>Learner Middle Name</th>\n            <th>Learner Last Name</th>\n            <th>Institution</th>\n            <th>Cluster</th>\n            <th>Grade</th>\n            <th>Gender</th>\n            <th>SNE Status</th>\n            <th>Age</th>\n            <th>Created Date</th>\n            <th>Constituency</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr *ngFor=\"let learner of learners | search: tableSearch; let i = index\">\n            <td class=\"text-center\">{{ i + 1 }}</td>\n            <td>{{ learner.uli }}</td>\n            <td>{{ learner.knecAssessmentNumber }}</td>\n            <td>{{ learner.firstName }}</td>\n            <td>{{ learner.middleName }}</td>\n            <td>{{ learner.lastName }}</td>\n            <td>{{ learner.institutionName }}</td>\n            <td>\n              <span class=\"badge-cluster\">{{ learner.cluster || 'Unassigned' }}</span>\n            </td>\n            <td>{{ learner.grade }}</td>\n            <td>{{ learner.gender }}</td>\n            <td>{{ learner.isSne ? 'YES' : 'NO' }}</td>\n            <td>{{ learner.age }}</td>\n            <td>{{ learner.createdAt | date:'dd-MM-yyyy' }}</td>\n            <td>{{ learner.constituency }}</td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n\n    <ng-template #noDataTpl>\n      <div class=\"no-data-message\">No Records to display</div>\n    </ng-template>\n\n    <div class=\"table-footer\" *ngIf=\"learners.length > 0\">\n      <span>Showing 1-{{learners.length}} of {{learners.length}} entries</span>\n    </div>\n  </div>\n</div>", styles: ["/* --- Base --- */\n.page-container { padding: 2rem; background: #fff; min-height: 100vh; font-family: system-ui, sans-serif; }\n.page-header { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; }\n.page-header h2 { font-size: 1.25rem; font-weight: 700; color: #1a1a1a; margin: 0; }\n\n/* --- Filters --- */\n.filter-section { margin-bottom: 2rem; }\n.filter-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem 3rem; max-width: 1200px; margin-bottom: 1.5rem; }\n.filter-group { display: flex; flex-direction: column; gap: 0.5rem; }\n.filter-group label { font-size: 0.9rem; color: #555; font-weight: 500; }\n.filter-group .form-control, .filter-group .form-select { border-radius: 6px; border: 1px solid #ccc; padding: 0.6rem 0.8rem; font-size: 0.95rem; color: #333; }\n.filter-group .form-select.bg-light { background-color: #eef2f6; border-color: #d0d7de; }\n\n/* --- Actions --- */\n.action-row { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; }\n.btn-download { background-color: #6c757d; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; font-weight: 600; cursor: pointer; display: flex; align-items: center; }\n.btn-download:hover { background-color: #5a6268; }\n.btn-search { background-color: white; color: #dc3545; border: 1px solid #dc3545; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; transition: all 0.2s; }\n.btn-search:hover { background-color: #f8d7da; }\n\n/* --- Table --- */\n.table-section { width: 100%; }\n.table-search-row { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\n.search-input { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\n.table-responsive { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\n.custom-table { width: 100%; border-collapse: collapse; white-space: nowrap; }\n.custom-table thead { background-color: #00b4d8; color: white; }\n.custom-table th { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\n.custom-table td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; color: #333; }\n.custom-table tbody tr:hover { background-color: #f8f9fa; }\n\n.badge-cluster { background: #e0f2fe; color: #0369a1; padding: 0.3rem 0.7rem; border-radius: 12px; font-weight: 600; font-size: 0.8rem; display: inline-block; }\n\n.no-data-message { text-align: center; padding: 3rem 0; font-size: 1.1rem; color: #333; font-weight: 500; }\n.table-footer { margin-top: 1rem; font-size: 0.9rem; color: #555; }\n\n@media (max-width: 768px) {\n  .filter-grid { grid-template-columns: 1fr; }\n  .action-row { flex-direction: column; align-items: flex-start; gap: 1rem; }\n  .search-input { width: 100%; }\n}"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LearnersRegisteredPerClusterSubCounty, { className: "LearnersRegisteredPerClusterSubCounty", filePath: "app/pages/learners-registered-per-cluster-sub-county/learners-registered-per-cluster-sub-county.ts", lineNumber: 17 }); })();
