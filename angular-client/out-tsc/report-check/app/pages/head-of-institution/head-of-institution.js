import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
const _c0 = (a0, a1, a2) => ({ "bi-hourglass-split": a0, "bi-check-circle-fill": a1, "bi-x-circle-fill": a2 });
function HeadOfInstitution_span_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Your school is awaiting review from the Ministry.");
    i0.ɵɵelementEnd();
} }
function HeadOfInstitution_span_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Your school is fully onboarded!");
    i0.ɵɵelementEnd();
} }
function HeadOfInstitution_p_106_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 43);
    i0.ɵɵtext(1, " Gender statistics could not be loaded. ");
    i0.ɵɵelementEnd();
} }
function HeadOfInstitution_ng_template_107_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 44);
    i0.ɵɵelement(1, "div", 45);
    i0.ɵɵelementEnd();
} }
export class HeadOfInstitution {
    constructor() {
        this.apiUrl = 'http://localhost:5215/api/Learners';
        this.http = inject(HttpClient);
        this.router = inject(Router);
        this.cdr = inject(ChangeDetectorRef);
        this.isLoading = true;
        this.genderStatsError = false;
        this.schoolData = {
            institutionName: 'Loading...',
            headOfInstitution: 'Loading...',
            role: 'HOI',
            status: 'pending',
            activeLearners: 0,
            inactiveLearners: 0,
            newAdmissions: 0,
            totalTransfers: 0,
            transfers: { released: 0, pending: 0, appeals: 0 },
            gender: { male: 0, female: 0, malePercentage: 0 }
        };
    }
    ngOnInit() {
        const instId = localStorage.getItem('institutionId');
        if (instId) {
            this.http.get(`http://localhost:5215/api/BasicEducation/GetSchool/${instId}`).subscribe({
                next: (res) => {
                    console.log('School Data from API:', res);
                    // 1. Update the data
                    this.schoolData.institutionName = res.institutionName || 'Unknown School';
                    this.schoolData.headOfInstitution = res.headOfInstitution || 'HOI Name';
                    this.schoolData.status = res.status || 'pending';
                    this.schoolData.activeLearners = res.totalLearners || 0;
                    // 2. Turn off loading
                    this.isLoading = false;
                    // 3. ERROR RESOLVED: Force Angular to re-render the HTML immediately
                    this.cdr.detectChanges();
                },
                error: (err) => {
                    console.error('Failed to fetch school data:', err);
                    this.isLoading = false;
                    this.cdr.detectChanges(); // error message clearly
                }
            });
            this.http.get(`${this.apiUrl}/institution/${instId}/gender-stats`).subscribe({
                next: (stats) => {
                    this.schoolData.gender.male = stats.boys;
                    this.schoolData.gender.female = stats.girls;
                    this.schoolData.gender.malePercentage = stats.boysPercentage;
                    this.cdr.detectChanges();
                },
                error: (err) => {
                    console.error('Failed to fetch gender statistics:', err);
                    this.genderStatsError = true;
                    this.cdr.detectChanges();
                }
            });
        }
        else {
            console.warn('No institutionId found in LocalStorage.');
            this.genderStatsError = true;
            this.isLoading = false;
        }
    }
    logout() {
        localStorage.clear();
        this.router.navigate(['/login']);
    }
    static { this.ɵfac = function HeadOfInstitution_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || HeadOfInstitution)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: HeadOfInstitution, selectors: [["app-head-of-institution"]], decls: 109, vars: 27, consts: [["loadingTpl", ""], [1, "page-container"], [1, "page-title"], [1, "name"], [1, "status-banner", 3, "ngClass"], [1, "bi", 3, "ngClass"], [1, "status-text"], [4, "ngIf"], [1, "stats-grid"], [1, "stat-card"], [1, "stat-icon"], [1, "bi", "bi-people-fill"], [1, "stat-number"], [1, "stat-label"], [1, "stat-subtext"], [1, "bi", "bi-person-x-fill"], [1, "bi", "bi-person-plus-fill"], [1, "bi", "bi-arrow-left-right"], [1, "lower-grid"], [1, "card", "transfers-card"], [1, "card-header"], [1, "bi", "bi-arrow-left-right", "me-2"], [1, "card-body"], [1, "progress-row"], [1, "progress-label"], [1, "dot", "blue"], [1, "progress-bar-bg"], [1, "progress-bar-fill", "blue", 2, "width", "100%"], [1, "progress-value"], [1, "dot", "yellow"], [1, "progress-bar-fill", "yellow", 2, "width", "0%"], [1, "dot", "red"], [1, "progress-bar-fill", "red", 2, "width", "0%"], [1, "card", "gender-card"], [1, "bi", "bi-gender-ambiguous", "me-2"], [1, "card-body", "chart-body"], [1, "donut-chart"], [1, "donut-inner"], [1, "total"], [1, "total-label"], [1, "chart-legend"], [1, "legend-item"], ["class", "text-danger mb-0", "role", "alert", 4, "ngIf"], ["role", "alert", 1, "text-danger", "mb-0"], [1, "d-flex", "justify-content-center", "align-items-center", 2, "height", "100vh"], ["role", "status", 1, "spinner-border", "text-primary"]], template: function HeadOfInstitution_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 1)(1, "div", 2)(2, "h1");
            i0.ɵɵtext(3, "Institution Dashboard");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(4, "span", 3);
            i0.ɵɵtext(5);
            i0.ɵɵpipe(6, "uppercase");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "div", 4);
            i0.ɵɵelement(8, "i", 5);
            i0.ɵɵelementStart(9, "div", 6)(10, "strong");
            i0.ɵɵtext(11);
            i0.ɵɵpipe(12, "uppercase");
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(13, HeadOfInstitution_span_13_Template, 2, 0, "span", 7)(14, HeadOfInstitution_span_14_Template, 2, 0, "span", 7);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(15, "div", 8)(16, "div", 9)(17, "div", 10);
            i0.ɵɵelement(18, "i", 11);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(19, "div", 12);
            i0.ɵɵtext(20);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(21, "div", 13);
            i0.ɵɵtext(22, "Total Active Learners");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(23, "div", 14);
            i0.ɵɵtext(24, "Currently Enrolled");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(25, "div", 9)(26, "div", 10);
            i0.ɵɵelement(27, "i", 15);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "div", 12);
            i0.ɵɵtext(29);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "div", 13);
            i0.ɵɵtext(31, "Total InActive Learners");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "div", 14);
            i0.ɵɵtext(33, "Currently InActive Learners");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(34, "div", 9)(35, "div", 10);
            i0.ɵɵelement(36, "i", 16);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "div", 12);
            i0.ɵɵtext(38);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "div", 13);
            i0.ɵɵtext(40, "New Admissions");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(41, "div", 14);
            i0.ɵɵtext(42, "Current Academic Year");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(43, "div", 9)(44, "div", 10);
            i0.ɵɵelement(45, "i", 17);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(46, "div", 12);
            i0.ɵɵtext(47);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(48, "div", 13);
            i0.ɵɵtext(49, "Total Transfer Requests");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(50, "div", 14);
            i0.ɵɵtext(51, "Received");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(52, "div", 18)(53, "div", 19)(54, "div", 20)(55, "h3");
            i0.ɵɵelement(56, "i", 21);
            i0.ɵɵtext(57, " Transfer Requests by Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "p");
            i0.ɵɵtext(59, "Current status of transfer requests");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(60, "div", 22)(61, "div", 23)(62, "div", 24);
            i0.ɵɵelement(63, "span", 25);
            i0.ɵɵtext(64, " Released");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 26);
            i0.ɵɵelement(66, "div", 27);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "div", 28);
            i0.ɵɵtext(68);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(69, "div", 23)(70, "div", 24);
            i0.ɵɵelement(71, "span", 29);
            i0.ɵɵtext(72, " Pending");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(73, "div", 26);
            i0.ɵɵelement(74, "div", 30);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(75, "div", 28);
            i0.ɵɵtext(76);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(77, "div", 23)(78, "div", 24);
            i0.ɵɵelement(79, "span", 31);
            i0.ɵɵtext(80, " Appeals");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(81, "div", 26);
            i0.ɵɵelement(82, "div", 32);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(83, "div", 28);
            i0.ɵɵtext(84);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(85, "div", 33)(86, "div", 20)(87, "h3");
            i0.ɵɵelement(88, "i", 34);
            i0.ɵɵtext(89, " Gender Distribution");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(90, "p");
            i0.ɵɵtext(91, "Learner population by gender");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(92, "div", 35)(93, "div", 36)(94, "div", 37)(95, "span", 38);
            i0.ɵɵtext(96);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(97, "span", 39);
            i0.ɵɵtext(98, "Total Learners");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(99, "div", 40)(100, "div", 41);
            i0.ɵɵelement(101, "span", 25);
            i0.ɵɵtext(102);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(103, "div", 41);
            i0.ɵɵelement(104, "span", 31);
            i0.ɵɵtext(105);
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(106, HeadOfInstitution_p_106_Template, 2, 0, "p", 42);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵtemplate(107, HeadOfInstitution_ng_template_107_Template, 2, 0, "ng-template", null, 0, i0.ɵɵtemplateRefExtractor);
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate1("", (ctx.schoolData == null ? null : ctx.schoolData.institutionName) ? i0.ɵɵpipeBind1(6, 19, ctx.schoolData.institutionName) : "LOADING...", "\u2013 Academic Overview");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngClass", "status-" + ((ctx.schoolData == null ? null : ctx.schoolData.status) || "pending"));
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction3(23, _c0, (ctx.schoolData == null ? null : ctx.schoolData.status) === "pending", (ctx.schoolData == null ? null : ctx.schoolData.status) === "approved", (ctx.schoolData == null ? null : ctx.schoolData.status) === "denied"));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1("Application Status: ", i0.ɵɵpipeBind1(12, 21, (ctx.schoolData == null ? null : ctx.schoolData.status) || "pending"));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", (ctx.schoolData == null ? null : ctx.schoolData.status) === "pending");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", (ctx.schoolData == null ? null : ctx.schoolData.status) === "approved");
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.activeLearners) || 0);
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.inactiveLearners) || 0);
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.newAdmissions) || 0);
            i0.ɵɵadvance(9);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.totalTransfers) || 0);
            i0.ɵɵadvance(21);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.transfers == null ? null : ctx.schoolData.transfers.released) || 0);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.transfers == null ? null : ctx.schoolData.transfers.pending) || 0);
            i0.ɵɵadvance(8);
            i0.ɵɵtextInterpolate((ctx.schoolData == null ? null : ctx.schoolData.transfers == null ? null : ctx.schoolData.transfers.appeals) || 0);
            i0.ɵɵadvance(9);
            i0.ɵɵstyleProp("background", ctx.schoolData.gender.male + ctx.schoolData.gender.female > 0 ? "conic-gradient(#00b4d8 0% " + ctx.schoolData.gender.malePercentage + "%, #dc3545 " + ctx.schoolData.gender.malePercentage + "% 100%)" : "conic-gradient(#e9ecef 0% 100%)");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(((ctx.schoolData == null ? null : ctx.schoolData.gender == null ? null : ctx.schoolData.gender.male) || 0) + ((ctx.schoolData == null ? null : ctx.schoolData.gender == null ? null : ctx.schoolData.gender.female) || 0));
            i0.ɵɵadvance(6);
            i0.ɵɵtextInterpolate1(" Male: ", (ctx.schoolData == null ? null : ctx.schoolData.gender == null ? null : ctx.schoolData.gender.male) || 0, " ");
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" Female: ", (ctx.schoolData == null ? null : ctx.schoolData.gender == null ? null : ctx.schoolData.gender.female) || 0, " ");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.genderStatsError);
        } }, dependencies: [CommonModule, i1.NgClass, i1.NgIf, i1.UpperCasePipe], styles: ["\r\n.content-body[_ngcontent-%COMP%] {\r\n  padding: 1rem 2rem 2rem;\r\n  max-width: 1400px;\r\n}\r\n\r\n.page-title[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\r\n  font-size: 1.8rem;\r\n  font-weight: 700;\r\n  margin: 0 0 0.2rem 0;\r\n  color: #1a1a1a;\r\n}\r\n\r\n.page-title[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  color: #555;\r\n  margin: 0 0 1.5rem 0;\r\n  font-size: 1rem;\r\n}\r\n\r\n.status-banner[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 15px;\r\n  padding: 1rem 1.5rem;\r\n  border-radius: 8px;\r\n  margin-bottom: 2rem;\r\n  box-shadow: 0 2px 4px rgba(0,0,0,0.05);\r\n}\r\n\r\n.status-banner[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { font-size: 1.8rem; }\r\n.status-text[_ngcontent-%COMP%] { display: flex; flex-direction: column; }\r\n.status-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] { font-size: 1rem; }\r\n.status-text[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 0.85rem; opacity: 0.8; }\r\n\r\n\r\n.status-pending[_ngcontent-%COMP%] {\r\n  background-color: #fff3cd;\r\n  border: 1px solid #ffc107;\r\n  color: #856404;\r\n}\r\n\r\n.status-approved[_ngcontent-%COMP%] {\r\n  background-color: #d4edda;\r\n  border: 1px solid #28a745;\r\n  color: #155724;\r\n}\r\n\r\n.status-denied[_ngcontent-%COMP%] {\r\n  background-color: #f8d7da;\r\n  border: 1px solid #dc3545;\r\n  color: #721c24;\r\n}\r\n\r\n\r\n\r\n\r\n.stats-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: repeat(4, 1fr);\r\n  gap: 1.5rem;\r\n  margin-bottom: 1.5rem;\r\n}\r\n\r\n.stat-card[_ngcontent-%COMP%] {\r\n  background: linear-gradient(135deg, #00b4d8 0%, #0096c7 100%);\r\n  border-radius: 8px;\r\n  padding: 1.5rem;\r\n  color: white;\r\n  position: relative;\r\n  overflow: hidden;\r\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.stat-card[_ngcontent-%COMP%]::before {\r\n  content: '';\r\n  position: absolute;\r\n  top: -50%;\r\n  right: -20%;\r\n  width: 100px;\r\n  height: 200%;\r\n  background: rgba(255, 255, 255, 0.1);\r\n  transform: rotate(30deg);\r\n}\r\n\r\n.stat-icon[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  top: 1.5rem;\r\n  right: 1.5rem;\r\n  font-size: 1.8rem;\r\n  opacity: 0.4;\r\n}\r\n\r\n.stat-number[_ngcontent-%COMP%] {\r\n  font-size: 2.2rem;\r\n  font-weight: 700;\r\n  margin-bottom: 0.5rem;\r\n}\r\n\r\n.stat-label[_ngcontent-%COMP%] {\r\n  font-size: 1rem;\r\n  font-weight: 500;\r\n  margin-bottom: 0.2rem;\r\n}\r\n\r\n.stat-subtext[_ngcontent-%COMP%] {\r\n  font-size: 0.8rem;\r\n  opacity: 0.8;\r\n}\r\n\r\n\r\n.lower-grid[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  grid-template-columns: 2fr 1fr;\r\n  gap: 1.5rem;\r\n}\r\n\r\n.card[_ngcontent-%COMP%] {\r\n  background: var(--kemis-white, #ffffff);\r\n  border-radius: 8px;\r\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\r\n  overflow: hidden;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.card-header[_ngcontent-%COMP%] {\r\n  background: #00b4d8;\r\n  color: white;\r\n  padding: 1.2rem 1.5rem;\r\n}\r\n\r\n.card-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\r\n  margin: 0 0 0.2rem 0;\r\n  font-size: 1.1rem;\r\n  font-weight: 600;\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.card-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\r\n  margin: 0;\r\n  font-size: 0.85rem;\r\n  opacity: 0.9;\r\n}\r\n\r\n.card-body[_ngcontent-%COMP%] {\r\n  padding: 1.5rem;\r\n}\r\n\r\n\r\n.progress-row[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 1.2rem;\r\n}\r\n\r\n.progress-label[_ngcontent-%COMP%] {\r\n  width: 120px;\r\n  font-size: 0.9rem;\r\n  color: #333;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\n.dot[_ngcontent-%COMP%] {\r\n  width: 10px;\r\n  height: 10px;\r\n  border-radius: 2px;\r\n  display: inline-block;\r\n}\r\n\r\n.dot.blue[_ngcontent-%COMP%] { background-color: #00b4d8; }\r\n.dot.yellow[_ngcontent-%COMP%] { background-color: #ffc107; }\r\n.dot.red[_ngcontent-%COMP%] { background-color: #dc3545; }\r\n\r\n.progress-bar-bg[_ngcontent-%COMP%] {\r\n  flex: 1;\r\n  height: 8px;\r\n  background-color: #e9ecef;\r\n  border-radius: 4px;\r\n  margin: 0 1rem;\r\n  overflow: hidden;\r\n}\r\n\r\n.progress-bar-fill[_ngcontent-%COMP%] {\r\n  height: 100%;\r\n  border-radius: 4px;\r\n}\r\n\r\n.progress-bar-fill.blue[_ngcontent-%COMP%] { background-color: #00b4d8; }\r\n.progress-bar-fill.yellow[_ngcontent-%COMP%] { background-color: #ffc107; }\r\n.progress-bar-fill.red[_ngcontent-%COMP%] { background-color: #dc3545; }\r\n\r\n.progress-value[_ngcontent-%COMP%] {\r\n  width: 30px;\r\n  text-align: right;\r\n  font-weight: 600;\r\n  font-size: 0.9rem;\r\n}\r\n\r\n\r\n.progress-footer[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  justify-content: space-around;\r\n  padding-top: 1.5rem;\r\n  margin-top: 1rem;\r\n  border-top: 1px solid #eee;\r\n}\r\n\r\n.footer-stat[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n}\r\n\r\n.footer-stat[_ngcontent-%COMP%]   .value[_ngcontent-%COMP%] {\r\n  font-size: 1.5rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.blue-text[_ngcontent-%COMP%] { color: #00b4d8; }\r\n.yellow-text[_ngcontent-%COMP%] { color: #ffc107; }\r\n.red-text[_ngcontent-%COMP%] { color: #dc3545; }\r\n\r\n.footer-stat[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\r\n  font-size: 0.85rem;\r\n  color: #555;\r\n  margin-top: 4px;\r\n}\r\n\r\n\r\n.chart-body[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 2rem 1.5rem;\r\n}\r\n\r\n.donut-chart[_ngcontent-%COMP%] {\r\n  width: 180px;\r\n  height: 180px;\r\n  border-radius: 50%;\r\n  background: conic-gradient(#00b4d8 0% 100%, #dc3545 100% 100%);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  margin-bottom: 2rem;\r\n}\r\n\r\n.donut-inner[_ngcontent-%COMP%] {\r\n  width: 120px;\r\n  height: 120px;\r\n  background-color: white;\r\n  border-radius: 50%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n.donut-inner[_ngcontent-%COMP%]   .total[_ngcontent-%COMP%] {\r\n  font-size: 1.8rem;\r\n  font-weight: 700;\r\n  color: #333;\r\n  line-height: 1;\r\n}\r\n\r\n.donut-inner[_ngcontent-%COMP%]   .total-label[_ngcontent-%COMP%] {\r\n  font-size: 0.75rem;\r\n  color: #777;\r\n  margin-top: 4px;\r\n}\r\n\r\n.chart-legend[_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 0.8rem;\r\n}\r\n\r\n.legend-item[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  font-size: 0.9rem;\r\n  color: #333;\r\n}\r\n\r\n\r\n@media (max-width: 1024px) {\r\n  .stats-grid[_ngcontent-%COMP%] { grid-template-columns: repeat(2, 1fr); }\r\n  .lower-grid[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\r\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(HeadOfInstitution, [{
        type: Component,
        args: [{ selector: 'app-head-of-institution', standalone: true, imports: [CommonModule], template: "<div class=\"page-container\">\n\n  <!-- Page Title -->\n    <div class=\"page-title\">\n      <h1>Institution Dashboard</h1>\n      <span class=\"name\">{{ schoolData?.institutionName ? (schoolData.institutionName  | uppercase) : 'LOADING...' }}\u2013 Academic Overview</span>\n    </div>\n\n    <!-- Registration Status Banner (Visible immediately) -->\n    <div class=\"status-banner\" [ngClass]=\"'status-' + (schoolData?.status || 'pending')\">\n      <i class=\"bi\" [ngClass]=\"{\n        'bi-hourglass-split': schoolData?.status === 'pending',\n        'bi-check-circle-fill': schoolData?.status === 'approved',\n        'bi-x-circle-fill': schoolData?.status === 'denied'\n      }\"></i>\n      <div class=\"status-text\">\n        <strong>Application Status: {{ (schoolData?.status || 'pending') | uppercase }}</strong>\n        <span *ngIf=\"schoolData?.status === 'pending'\">Your school is awaiting review from the Ministry.</span>\n        <span *ngIf=\"schoolData?.status === 'approved'\">Your school is fully onboarded!</span>\n      </div>\n    </div>\n\n    <!-- 4 Stat Cards -->\n    <div class=\"stats-grid\">\n      <div class=\"stat-card\">\n        <div class=\"stat-icon\"><i class=\"bi bi-people-fill\"></i></div>\n        <div class=\"stat-number\">{{ schoolData?.activeLearners || 0 }}</div>\n        <div class=\"stat-label\">Total Active Learners</div>\n        <div class=\"stat-subtext\">Currently Enrolled</div>\n      </div>\n\n      <div class=\"stat-card\">\n        <div class=\"stat-icon\"><i class=\"bi bi-person-x-fill\"></i></div>\n        <div class=\"stat-number\">{{ schoolData?.inactiveLearners || 0 }}</div>\n        <div class=\"stat-label\">Total InActive Learners</div>\n        <div class=\"stat-subtext\">Currently InActive Learners</div>\n      </div>\n\n      <div class=\"stat-card\">\n        <div class=\"stat-icon\"><i class=\"bi bi-person-plus-fill\"></i></div>\n        <div class=\"stat-number\">{{ schoolData?.newAdmissions || 0 }}</div>\n        <div class=\"stat-label\">New Admissions</div>\n        <div class=\"stat-subtext\">Current Academic Year</div>\n      </div>\n\n      <div class=\"stat-card\">\n        <div class=\"stat-icon\"><i class=\"bi bi-arrow-left-right\"></i></div>\n        <div class=\"stat-number\">{{ schoolData?.totalTransfers || 0 }}</div>\n        <div class=\"stat-label\">Total Transfer Requests</div>\n        <div class=\"stat-subtext\">Received</div>\n      </div>\n    </div>\n\n    <!-- Lower Grid -->\n    <div class=\"lower-grid\">\n      <!-- Transfers Card -->\n      <div class=\"card transfers-card\">\n        <div class=\"card-header\">\n          <h3><i class=\"bi bi-arrow-left-right me-2\"></i> Transfer Requests by Status</h3>\n          <p>Current status of transfer requests</p>\n        </div>\n        <div class=\"card-body\">\n          <div class=\"progress-row\">\n            <div class=\"progress-label\"><span class=\"dot blue\"></span> Released</div>\n            <div class=\"progress-bar-bg\"><div class=\"progress-bar-fill blue\" style=\"width: 100%;\"></div></div>\n            <div class=\"progress-value\">{{ schoolData?.transfers?.released || 0 }}</div>\n          </div>\n          <div class=\"progress-row\">\n            <div class=\"progress-label\"><span class=\"dot yellow\"></span> Pending</div>\n            <div class=\"progress-bar-bg\"><div class=\"progress-bar-fill yellow\" style=\"width: 0%;\"></div></div>\n            <div class=\"progress-value\">{{ schoolData?.transfers?.pending || 0 }}</div>\n          </div>\n          <div class=\"progress-row\">\n            <div class=\"progress-label\"><span class=\"dot red\"></span> Appeals</div>\n            <div class=\"progress-bar-bg\"><div class=\"progress-bar-fill red\" style=\"width: 0%;\"></div></div>\n            <div class=\"progress-value\">{{ schoolData?.transfers?.appeals || 0 }}</div>\n          </div>\n        </div>\n      </div>\n\n      <!-- Gender Card -->\n      <div class=\"card gender-card\">\n        <div class=\"card-header\">\n          <h3><i class=\"bi bi-gender-ambiguous me-2\"></i> Gender Distribution</h3>\n          <p>Learner population by gender</p>\n        </div>\n        <div class=\"card-body chart-body\">\n          <div\n            class=\"donut-chart\"\n            [style.background]=\"\n              schoolData.gender.male + schoolData.gender.female > 0\n                ? 'conic-gradient(#00b4d8 0% ' + schoolData.gender.malePercentage + '%, #dc3545 ' + schoolData.gender.malePercentage + '% 100%)'\n                : 'conic-gradient(#e9ecef 0% 100%)'\n            \">\n            <div class=\"donut-inner\">\n              <span class=\"total\">{{ (schoolData?.gender?.male || 0) + (schoolData?.gender?.female || 0) }}</span>\n              <span class=\"total-label\">Total Learners</span>\n            </div>\n          </div>\n\n          <div class=\"chart-legend\">\n            <div class=\"legend-item\">\n              <span class=\"dot blue\"></span>\n              Male: {{ schoolData?.gender?.male || 0 }}\n            </div>\n            <div class=\"legend-item\">\n              <span class=\"dot red\"></span>\n              Female: {{ schoolData?.gender?.female || 0 }}\n            </div>\n          </div>\n          <p *ngIf=\"genderStatsError\" class=\"text-danger mb-0\" role=\"alert\">\n            Gender statistics could not be loaded.\n          </p>\n        </div>\n      </div>\n    </div>\n  </div>\n\n<!-- Loading Template -->\n<ng-template #loadingTpl>\n  <div class=\"d-flex justify-content-center align-items-center\" style=\"height: 100vh;\">\n    <div class=\"spinner-border text-primary\" role=\"status\"></div>\n  </div>\n</ng-template>\n\n", styles: ["\r\n/* Page Body */\r\n.content-body {\r\n  padding: 1rem 2rem 2rem;\r\n  max-width: 1400px;\r\n}\r\n\r\n.page-title h1 {\r\n  font-size: 1.8rem;\r\n  font-weight: 700;\r\n  margin: 0 0 0.2rem 0;\r\n  color: #1a1a1a;\r\n}\r\n\r\n.page-title p {\r\n  color: #555;\r\n  margin: 0 0 1.5rem 0;\r\n  font-size: 1rem;\r\n}\r\n\r\n.status-banner {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 15px;\r\n  padding: 1rem 1.5rem;\r\n  border-radius: 8px;\r\n  margin-bottom: 2rem;\r\n  box-shadow: 0 2px 4px rgba(0,0,0,0.05);\r\n}\r\n\r\n.status-banner i { font-size: 1.8rem; }\r\n.status-text { display: flex; flex-direction: column; }\r\n.status-text strong { font-size: 1rem; }\r\n.status-text span { font-size: 0.85rem; opacity: 0.8; }\r\n\r\n/* Colors */\r\n.status-pending {\r\n  background-color: #fff3cd;\r\n  border: 1px solid #ffc107;\r\n  color: #856404;\r\n}\r\n\r\n.status-approved {\r\n  background-color: #d4edda;\r\n  border: 1px solid #28a745;\r\n  color: #155724;\r\n}\r\n\r\n.status-denied {\r\n  background-color: #f8d7da;\r\n  border: 1px solid #dc3545;\r\n  color: #721c24;\r\n}\r\n\r\n/* ============================================\r\n   STAT CARDS\r\n   ============================================ */\r\n.stats-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(4, 1fr);\r\n  gap: 1.5rem;\r\n  margin-bottom: 1.5rem;\r\n}\r\n\r\n.stat-card {\r\n  background: linear-gradient(135deg, #00b4d8 0%, #0096c7 100%);\r\n  border-radius: 8px;\r\n  padding: 1.5rem;\r\n  color: white;\r\n  position: relative;\r\n  overflow: hidden;\r\n  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.stat-card::before {\r\n  content: '';\r\n  position: absolute;\r\n  top: -50%;\r\n  right: -20%;\r\n  width: 100px;\r\n  height: 200%;\r\n  background: rgba(255, 255, 255, 0.1);\r\n  transform: rotate(30deg);\r\n}\r\n\r\n.stat-icon {\r\n  position: absolute;\r\n  top: 1.5rem;\r\n  right: 1.5rem;\r\n  font-size: 1.8rem;\r\n  opacity: 0.4;\r\n}\r\n\r\n.stat-number {\r\n  font-size: 2.2rem;\r\n  font-weight: 700;\r\n  margin-bottom: 0.5rem;\r\n}\r\n\r\n.stat-label {\r\n  font-size: 1rem;\r\n  font-weight: 500;\r\n  margin-bottom: 0.2rem;\r\n}\r\n\r\n.stat-subtext {\r\n  font-size: 0.8rem;\r\n  opacity: 0.8;\r\n}\r\n\r\n/*Gender cards*/\r\n.lower-grid {\r\n  display: grid;\r\n  grid-template-columns: 2fr 1fr;\r\n  gap: 1.5rem;\r\n}\r\n\r\n.card {\r\n  background: var(--kemis-white, #ffffff);\r\n  border-radius: 8px;\r\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);\r\n  overflow: hidden;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.card-header {\r\n  background: #00b4d8;\r\n  color: white;\r\n  padding: 1.2rem 1.5rem;\r\n}\r\n\r\n.card-header h3 {\r\n  margin: 0 0 0.2rem 0;\r\n  font-size: 1.1rem;\r\n  font-weight: 600;\r\n  display: flex;\r\n  align-items: center;\r\n}\r\n\r\n.card-header p {\r\n  margin: 0;\r\n  font-size: 0.85rem;\r\n  opacity: 0.9;\r\n}\r\n\r\n.card-body {\r\n  padding: 1.5rem;\r\n}\r\n\r\n/*Transfer bars*/\r\n.progress-row {\r\n  display: flex;\r\n  align-items: center;\r\n  margin-bottom: 1.2rem;\r\n}\r\n\r\n.progress-label {\r\n  width: 120px;\r\n  font-size: 0.9rem;\r\n  color: #333;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n\r\n.dot {\r\n  width: 10px;\r\n  height: 10px;\r\n  border-radius: 2px;\r\n  display: inline-block;\r\n}\r\n\r\n.dot.blue { background-color: #00b4d8; }\r\n.dot.yellow { background-color: #ffc107; }\r\n.dot.red { background-color: #dc3545; }\r\n\r\n.progress-bar-bg {\r\n  flex: 1;\r\n  height: 8px;\r\n  background-color: #e9ecef;\r\n  border-radius: 4px;\r\n  margin: 0 1rem;\r\n  overflow: hidden;\r\n}\r\n\r\n.progress-bar-fill {\r\n  height: 100%;\r\n  border-radius: 4px;\r\n}\r\n\r\n.progress-bar-fill.blue { background-color: #00b4d8; }\r\n.progress-bar-fill.yellow { background-color: #ffc107; }\r\n.progress-bar-fill.red { background-color: #dc3545; }\r\n\r\n.progress-value {\r\n  width: 30px;\r\n  text-align: right;\r\n  font-weight: 600;\r\n  font-size: 0.9rem;\r\n}\r\n\r\n/* Footer summary */\r\n.progress-footer {\r\n  display: flex;\r\n  justify-content: space-around;\r\n  padding-top: 1.5rem;\r\n  margin-top: 1rem;\r\n  border-top: 1px solid #eee;\r\n}\r\n\r\n.footer-stat {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n}\r\n\r\n.footer-stat .value {\r\n  font-size: 1.5rem;\r\n  font-weight: 700;\r\n}\r\n\r\n.blue-text { color: #00b4d8; }\r\n.yellow-text { color: #ffc107; }\r\n.red-text { color: #dc3545; }\r\n\r\n.footer-stat .label {\r\n  font-size: 0.85rem;\r\n  color: #555;\r\n  margin-top: 4px;\r\n}\r\n\r\n/*Gender section */\r\n.chart-body {\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 2rem 1.5rem;\r\n}\r\n\r\n.donut-chart {\r\n  width: 180px;\r\n  height: 180px;\r\n  border-radius: 50%;\r\n  background: conic-gradient(#00b4d8 0% 100%, #dc3545 100% 100%);\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  margin-bottom: 2rem;\r\n}\r\n\r\n.donut-inner {\r\n  width: 120px;\r\n  height: 120px;\r\n  background-color: white;\r\n  border-radius: 50%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n.donut-inner .total {\r\n  font-size: 1.8rem;\r\n  font-weight: 700;\r\n  color: #333;\r\n  line-height: 1;\r\n}\r\n\r\n.donut-inner .total-label {\r\n  font-size: 0.75rem;\r\n  color: #777;\r\n  margin-top: 4px;\r\n}\r\n\r\n.chart-legend {\r\n  width: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 0.8rem;\r\n}\r\n\r\n.legend-item {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  font-size: 0.9rem;\r\n  color: #333;\r\n}\r\n\r\n/* Responsive */\r\n@media (max-width: 1024px) {\r\n  .stats-grid { grid-template-columns: repeat(2, 1fr); }\r\n  .lower-grid { grid-template-columns: 1fr; }\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(HeadOfInstitution, { className: "HeadOfInstitution", filePath: "app/pages/head-of-institution/head-of-institution.ts", lineNumber: 21 }); })();
