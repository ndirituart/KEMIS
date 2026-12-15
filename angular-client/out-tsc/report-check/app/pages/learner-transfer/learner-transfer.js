import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
const _c0 = () => ({ view: "outgoing" });
function LearnerTransfer_div_11_div_17_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 22)(1, "h6", 23);
    i0.ɵɵtext(2, "Learner Found!");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 24)(4, "div", 25);
    i0.ɵɵelement(5, "img", 26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "div", 27)(7, "div")(8, "strong");
    i0.ɵɵtext(9, "Name:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "div")(12, "strong");
    i0.ɵɵtext(13, "Grade:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "div")(16, "strong");
    i0.ɵɵtext(17, "Current School:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(18);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "div")(20, "strong");
    i0.ɵɵtext(21, "Location:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "div")(24, "strong");
    i0.ɵɵtext(25, "Gender:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(26);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "div")(28, "strong");
    i0.ɵɵtext(29, "ULI:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(30);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const learner_r3 = ctx.ngIf;
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("src", learner_r3.studentPhotoUrl ? "http://localhost:5215" + learner_r3.studentPhotoUrl : "assets/default-avatar.png", i0.ɵɵsanitizeUrl);
    i0.ɵɵadvance(5);
    i0.ɵɵtextInterpolate3(" ", learner_r3.firstName, " ", learner_r3.middleName, " ", learner_r3.lastName);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", learner_r3.grade);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", learner_r3.institutionName);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate2(" ", learner_r3.subCounty, ", ", learner_r3.county);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", learner_r3.gender);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", learner_r3.uli);
} }
function LearnerTransfer_div_11_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 7)(1, "div", 8)(2, "div", 9)(3, "h5", 10);
    i0.ɵɵtext(4, "Create");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 11);
    i0.ɵɵlistener("click", function LearnerTransfer_div_11_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeSearchModal()); });
    i0.ɵɵtext(6, "\u2715");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 12)(8, "div", 13)(9, "label", 14);
    i0.ɵɵtext(10, "Unique Learner Identifier (ULI) ");
    i0.ɵɵelementStart(11, "span", 15);
    i0.ɵɵtext(12, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "div", 16)(14, "input", 17);
    i0.ɵɵtwoWayListener("ngModelChange", function LearnerTransfer_div_11_Template_input_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.searchUli, $event) || (ctx_r1.searchUli = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("ngModelChange", function LearnerTransfer_div_11_Template_input_ngModelChange_14_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.foundLearner.set(null)); })("keydown.enter", function LearnerTransfer_div_11_Template_input_keydown_enter_14_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.searchLearner()); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "button", 18);
    i0.ɵɵlistener("click", function LearnerTransfer_div_11_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.searchLearner()); });
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd()()();
    i0.ɵɵtemplate(17, LearnerTransfer_div_11_div_17_Template, 31, 10, "div", 19);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "div", 20)(19, "button", 18);
    i0.ɵɵlistener("click", function LearnerTransfer_div_11_Template_button_click_19_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.closeSearchModal()); });
    i0.ɵɵtext(20, "Close");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "button", 21);
    i0.ɵɵlistener("click", function LearnerTransfer_div_11_Template_button_click_21_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.requestTransfer()); });
    i0.ɵɵtext(22);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(5);
    i0.ɵɵproperty("disabled", ctx_r1.isSearching() || ctx_r1.isSubmitting());
    i0.ɵɵadvance(9);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.searchUli);
    i0.ɵɵproperty("disabled", ctx_r1.isSearching() || ctx_r1.isSubmitting());
    i0.ɵɵadvance();
    i0.ɵɵproperty("disabled", ctx_r1.isSearching() || ctx_r1.isSubmitting() || !ctx_r1.searchUli.trim());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.isSearching() ? "Searching..." : "Search", " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r1.foundLearner());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r1.isSearching() || ctx_r1.isSubmitting());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", !ctx_r1.foundLearner() || ctx_r1.isSubmitting());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r1.isSubmitting() ? "Submitting?" : "Request Transfer", " ");
} }
export class LearnerTransfer {
    constructor() {
        this.http = inject(HttpClient);
        this.notification = inject(NotificationService);
        this.url = 'http://localhost:5215/api/LearnerTransfers';
        this.showSearchModal = false;
        this.searchUli = '';
        this.isSearching = signal(false, ...(ngDevMode ? [{ debugName: "isSearching" }] : /* istanbul ignore next */ []));
        this.isSubmitting = signal(false, ...(ngDevMode ? [{ debugName: "isSubmitting" }] : /* istanbul ignore next */ []));
        this.foundLearner = signal(null, ...(ngDevMode ? [{ debugName: "foundLearner" }] : /* istanbul ignore next */ []));
    }
    openSearchModal() {
        this.showSearchModal = true;
        this.searchUli = '';
        this.foundLearner.set(null);
    }
    closeSearchModal() {
        if (this.isSearching() || this.isSubmitting())
            return;
        this.showSearchModal = false;
    }
    searchLearner() {
        const uli = this.searchUli.trim();
        if (!uli || this.isSearching() || this.isSubmitting())
            return;
        this.isSearching.set(true);
        this.foundLearner.set(null);
        this.http.get(`${this.url}/${encodeURIComponent(uli)}`).subscribe({
            next: learner => {
                this.foundLearner.set(learner);
                this.isSearching.set(false);
            },
            error: (error) => {
                this.isSearching.set(false);
                this.notification.showError(error.status === 404
                    ? `No learner found with ULI ${uli}.`
                    : this.errorMessage(error, 'Could not look up the learner.'));
            }
        });
    }
    requestTransfer() {
        const learner = this.foundLearner();
        if (!learner || this.isSubmitting())
            return;
        this.isSubmitting.set(true);
        this.http.post(this.url, { uli: learner.uli }).subscribe({
            next: () => {
                this.isSubmitting.set(false);
                this.notification.showSuccess('Transfer sent successfully');
                this.showSearchModal = false;
            },
            error: (error) => {
                this.isSubmitting.set(false);
                this.notification.showError(this.errorMessage(error, 'Could not submit the transfer request.'));
            }
        });
    }
    errorMessage(error, fallback) {
        if (error.status === 401 || error.status === 403) {
            return 'Sign in with an active Head of Institution account to transfer a learner.';
        }
        //Error message to catch when a school of a different 
        if (error.status === 400 && error.error) {
            return typeof error.error === 'string' ? error.error : error.error.message || fallback;
        }
        return typeof error.error === 'string' ? error.error : error.error?.message || fallback;
    }
    static { this.ɵfac = function LearnerTransfer_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LearnerTransfer)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LearnerTransfer, selectors: [["app-learner-transfer"]], decls: 12, vars: 3, consts: [[1, "page-container"], [1, "page-header"], [1, "text-primary"], [1, "content-area"], [1, "btn-primary", 3, "click"], ["routerLink", "/hoi/learner-transfer-approval", 1, "ms-3", 3, "queryParams"], ["class", "modal-backdrop", 4, "ngIf"], [1, "modal-backdrop"], [1, "modal-dialog", 2, "max-width", "600px"], [1, "modal-header", "bg-info", "text-white", "justify-content-center"], [1, "modal-title"], ["type", "button", 1, "btn-close-white", 2, "position", "absolute", "right", "1rem", 3, "click", "disabled"], [1, "modal-body"], [1, "search-form"], [1, "fw-bold"], [1, "text-danger"], [1, "search-input-group"], ["type", "text", "placeholder", "Enter ULI...", 1, "form-control", 3, "ngModelChange", "keydown.enter", "ngModel", "disabled"], [1, "btn-outline-red", 3, "click", "disabled"], ["class", "learner-details-box mt-4", 4, "ngIf"], [1, "modal-footer"], [1, "btn-primary", 3, "click", "disabled"], [1, "learner-details-box", "mt-4"], [1, "text-success", "mb-3"], [1, "d-flex", "align-items-start", "gap-4"], [1, "profile-pic-container"], ["alt", "Student Photo", "onerror", "this.src='assets/default-avatar.png'", 1, "profile-pic", 3, "src"], [1, "details-grid", "flex-grow-1"]], template: function LearnerTransfer_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
            i0.ɵɵtext(3, "Learner Transfer");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "div", 3)(5, "p");
            i0.ɵɵtext(6, "Click the button below to initiate a transfer request for a learner from another institution.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "button", 4);
            i0.ɵɵlistener("click", function LearnerTransfer_Template_button_click_7_listener() { return ctx.openSearchModal(); });
            i0.ɵɵtext(8, "Transfer Learner");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "a", 5);
            i0.ɵɵtext(10, "View transfer status");
            i0.ɵɵelementEnd()();
            i0.ɵɵtemplate(11, LearnerTransfer_div_11_Template, 23, 9, "div", 6);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("queryParams", i0.ɵɵpureFunction0(2, _c0));
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("ngIf", ctx.showSearchModal);
        } }, dependencies: [CommonModule, i1.NgIf, FormsModule, i2.DefaultValueAccessor, i2.NgControlStatus, i2.NgModel, RouterLink], styles: ["\r\n.page-container[_ngcontent-%COMP%] { padding: 2rem; background: #f8f9fa; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header[_ngcontent-%COMP%] { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; background: #fff; padding: 1rem 2rem; border-radius: 8px;}\r\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.25rem; font-weight: 700; color: #00b4d8; margin: 0; }\r\n.table-section[_ngcontent-%COMP%] { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\r\n.content-area[_ngcontent-%COMP%] { background: #fff; padding: 3rem; text-align: center; border-radius: 8px; }\r\n\r\n\r\n.table-search-row[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\r\n.search-input[_ngcontent-%COMP%] { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\r\n.table-responsive[_ngcontent-%COMP%] { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\r\n.custom-table[_ngcontent-%COMP%] { width: 100%; border-collapse: collapse; white-space: nowrap; }\r\n.custom-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] { background-color: #00b4d8; color: white; }\r\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\r\n.custom-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; vertical-align: middle; }\r\n.table-footer[_ngcontent-%COMP%] { margin-top: 1rem; font-size: 0.9rem; color: #555; }\r\n.text-center[_ngcontent-%COMP%] { text-align: center; }\r\n\r\n\r\n.btn-outline-red[_ngcontent-%COMP%] { background: #fff; border: 1px solid #dc3545; color: #dc3545; padding: 0.3rem 0.8rem; border-radius: 4px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }\r\n.btn-outline-red[_ngcontent-%COMP%]:hover { background: #dc3545; color: #fff; }\r\n.btn-primary[_ngcontent-%COMP%] { background: #00b4d8; border: none; color: white; padding: 0.6rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; }\r\n.btn-secondary[_ngcontent-%COMP%] { background: #f8f9fa; border: 1px solid #ccc; color: #333; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; }\r\n.btn-success[_ngcontent-%COMP%] { background: #198754; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-danger[_ngcontent-%COMP%] { background: #dc3545; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-chat[_ngcontent-%COMP%] { background: #00b4d8; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.6rem; font-size: 1.1rem; cursor: pointer; }\r\n\r\n\r\n.modal-backdrop[_ngcontent-%COMP%] { position: fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1050; }\r\n.modal-dialog[_ngcontent-%COMP%] { background:#fff; border-radius:8px; box-shadow:0 4px 20px rgba(0,0,0,0.15); display:flex; flex-direction:column; width:100%; overflow:hidden; }\r\n.modal-header[_ngcontent-%COMP%] { background: #00b4d8; color: white; padding: 1rem 1.5rem; display: flex; align-items: center; position: relative; }\r\n.modal-header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] { margin: 0; font-size: 1.1rem; font-weight: 600; width: 100%; text-align: center; }\r\n.btn-close-white[_ngcontent-%COMP%] { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }\r\n.modal-body[_ngcontent-%COMP%] { padding: 2rem; overflow-y: auto; }\r\n.modal-footer[_ngcontent-%COMP%] { padding: 1rem 1.5rem; border-top: 1px solid #eee; display: flex; justify-content: flex-end; gap: 10px; }\r\n\r\n.learner-details-box[_ngcontent-%COMP%] {background: #f0fdf4; border: 1px solid #bbf7d0; padding: 1.5rem; border-radius: 8px; }\r\n.profile-pic-container[_ngcontent-%COMP%] {width: 100px;height: 100px;flex-shrink: 0;border-radius: 50%;overflow: hidden;border: 3px solid #10b981; box-shadow: 0 4px 6px rgba(0,0,0,0.1);}\r\n.profile-pic[_ngcontent-%COMP%] {width: 100%;height: 100%;object-fit: cover;}\r\n.details-grid[_ngcontent-%COMP%] {display: grid;grid-template-columns: 1fr 1fr;gap: 0.75rem;font-size: 0.95rem;color: #333;}\r\n\r\n\r\n.details-columns[_ngcontent-%COMP%] { display: flex; gap: 2rem; }\r\n.school-column[_ngcontent-%COMP%] { flex: 1; }\r\n.column-header[_ngcontent-%COMP%] { background: #e6f7ff; color: #1e40af; padding: 0.8rem 1rem; border-radius: 4px; font-weight: 700; margin-bottom: 1rem; }\r\n.detail-list[_ngcontent-%COMP%] { display: flex; flex-direction: column; gap: 0.8rem; }\r\n.detail-row[_ngcontent-%COMP%] { font-size: 0.95rem; color: #333; }\r\n.detail-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: inline-block; width: 140px; color: #6c757d; }\r\n\r\n\r\n.search-form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { font-size: 0.95rem; }\r\n.search-input-group[_ngcontent-%COMP%] { display: flex; gap: 10px; margin-top: 0.5rem; }\r\n.search-input-group[_ngcontent-%COMP%]   .form-control[_ngcontent-%COMP%] { flex: 1; padding: 0.6rem; border: 1px solid #ccc; border-radius: 4px; }\r\n.learner-details-box[_ngcontent-%COMP%] { background: #f0fdf4; border: 1px solid #bbf7d0; padding: 1.5rem; border-radius: 8px; }\r\n.details-grid[_ngcontent-%COMP%] { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-size: 0.95rem; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LearnerTransfer, [{
        type: Component,
        args: [{ selector: 'app-learner-transfer', standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: "<!-- Main Page Content -->\r\n<div class=\"page-container\">\r\n  <div class=\"page-header\">\r\n    <h2 class=\"text-primary\">Learner Transfer</h2>\r\n  </div>\r\n\r\n  <div class=\"content-area\">\r\n    <p>Click the button below to initiate a transfer request for a learner from another institution.</p>\r\n    <button class=\"btn-primary\" (click)=\"openSearchModal()\">Transfer Learner</button>\r\n    <a class=\"ms-3\" routerLink=\"/hoi/learner-transfer-approval\" [queryParams]=\"{ view: 'outgoing' }\">View transfer status</a>\r\n  </div>\r\n\r\n  <!-- ========================================== -->\r\n  <!-- TRANSFER MODAL (Screen 3)                  -->\r\n  <!-- ========================================== -->\r\n  <div class=\"modal-backdrop\" *ngIf=\"showSearchModal\">\r\n    <div class=\"modal-dialog\" style=\"max-width: 600px;\">\r\n      <div class=\"modal-header bg-info text-white justify-content-center\">\r\n        <h5 class=\"modal-title\">Create</h5>\r\n        <button type=\"button\" class=\"btn-close-white\" style=\"position: absolute; right: 1rem;\" (click)=\"closeSearchModal()\" [disabled]=\"isSearching() || isSubmitting()\">\u2715</button>\r\n      </div>\r\n\r\n      <div class=\"modal-body\">\r\n        <!-- Search Form -->\r\n        <div class=\"search-form\">\r\n          <label class=\"fw-bold\">Unique Learner Identifier (ULI) <span class=\"text-danger\">*</span></label>\r\n          <div class=\"search-input-group\">\r\n            <input type=\"text\" class=\"form-control\" [(ngModel)]=\"searchUli\" (ngModelChange)=\"foundLearner.set(null)\" (keydown.enter)=\"searchLearner()\" [disabled]=\"isSearching() || isSubmitting()\" placeholder=\"Enter ULI...\">\r\n            <button class=\"btn-outline-red\" (click)=\"searchLearner()\" [disabled]=\"isSearching() || isSubmitting() || !searchUli.trim()\">\r\n              {{ isSearching() ? 'Searching...' : 'Search' }}\r\n            </button>\r\n          </div>\r\n        </div>\r\n\r\n       <!-- Fetched Learner Details (If found) -->\r\n        <div class=\"learner-details-box mt-4\" *ngIf=\"foundLearner() as learner\">\r\n          <h6 class=\"text-success mb-3\">Learner Found!</h6>\r\n          \r\n          <div class=\"d-flex align-items-start gap-4\">\r\n            \r\n            <!-- New Idea to have Dynamic Image Display -->\r\n            <div class=\"profile-pic-container\">\r\n              <img \r\n                [src]=\"learner.studentPhotoUrl ? 'http://localhost:5215' + learner.studentPhotoUrl : 'assets/default-avatar.png'\"\r\n                alt=\"Student Photo\" \r\n                class=\"profile-pic\"\r\n                onerror=\"this.src='assets/default-avatar.png'\"\r\n              >\r\n            </div>\r\n\r\n            <!-- Learner Details -->\r\n            <div class=\"details-grid flex-grow-1\">\r\n              <div><strong>Name:</strong> {{ learner.firstName }} {{ learner.middleName }} {{ learner.lastName }}</div>\r\n              <div><strong>Grade:</strong> {{ learner.grade }}</div>\r\n              <div><strong>Current School:</strong> {{ learner.institutionName }}</div>\r\n              <div><strong>Location:</strong> {{ learner.subCounty }}, {{ learner.county }}</div>\r\n              <div><strong>Gender:</strong> {{ learner.gender }}</div>\r\n              <div><strong>ULI:</strong> {{ learner.uli }}</div>\r\n            </div>\r\n          </div>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"modal-footer\">\r\n        <button class=\"btn-outline-red\" (click)=\"closeSearchModal()\" [disabled]=\"isSearching() || isSubmitting()\">Close</button>\r\n        <button class=\"btn-primary\" (click)=\"requestTransfer()\" [disabled]=\"!foundLearner() || isSubmitting()\">\r\n          {{ isSubmitting() ? 'Submitting?' : 'Request Transfer' }}\r\n        </button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n", styles: ["/* --- Base --- */\r\n.page-container { padding: 2rem; background: #f8f9fa; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; background: #fff; padding: 1rem 2rem; border-radius: 8px;}\r\n.page-header h2 { font-size: 1.25rem; font-weight: 700; color: #00b4d8; margin: 0; }\r\n.table-section { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\r\n.content-area { background: #fff; padding: 3rem; text-align: center; border-radius: 8px; }\r\n\r\n/* --- Table --- */\r\n.table-search-row { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\r\n.search-input { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\r\n.table-responsive { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\r\n.custom-table { width: 100%; border-collapse: collapse; white-space: nowrap; }\r\n.custom-table thead { background-color: #00b4d8; color: white; }\r\n.custom-table th { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\r\n.custom-table td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; vertical-align: middle; }\r\n.table-footer { margin-top: 1rem; font-size: 0.9rem; color: #555; }\r\n.text-center { text-align: center; }\r\n\r\n/* --- Buttons & Icons --- */\r\n.btn-outline-red { background: #fff; border: 1px solid #dc3545; color: #dc3545; padding: 0.3rem 0.8rem; border-radius: 4px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }\r\n.btn-outline-red:hover { background: #dc3545; color: #fff; }\r\n.btn-primary { background: #00b4d8; border: none; color: white; padding: 0.6rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; }\r\n.btn-secondary { background: #f8f9fa; border: 1px solid #ccc; color: #333; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; }\r\n.btn-success { background: #198754; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-danger { background: #dc3545; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-chat { background: #00b4d8; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.6rem; font-size: 1.1rem; cursor: pointer; }\r\n\r\n/* --- Modal --- */\r\n.modal-backdrop { position: fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1050; }\r\n.modal-dialog { background:#fff; border-radius:8px; box-shadow:0 4px 20px rgba(0,0,0,0.15); display:flex; flex-direction:column; width:100%; overflow:hidden; }\r\n.modal-header { background: #00b4d8; color: white; padding: 1rem 1.5rem; display: flex; align-items: center; position: relative; }\r\n.modal-header h5 { margin: 0; font-size: 1.1rem; font-weight: 600; width: 100%; text-align: center; }\r\n.btn-close-white { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }\r\n.modal-body { padding: 2rem; overflow-y: auto; }\r\n.modal-footer { padding: 1rem 1.5rem; border-top: 1px solid #eee; display: flex; justify-content: flex-end; gap: 10px; }\r\n/* View Modal for learner */\r\n.learner-details-box {background: #f0fdf4; border: 1px solid #bbf7d0; padding: 1.5rem; border-radius: 8px; }\r\n.profile-pic-container {width: 100px;height: 100px;flex-shrink: 0;border-radius: 50%;overflow: hidden;border: 3px solid #10b981; /* Green border to match the success box */box-shadow: 0 4px 6px rgba(0,0,0,0.1);}\r\n.profile-pic {width: 100%;height: 100%;object-fit: cover;}\r\n.details-grid {display: grid;grid-template-columns: 1fr 1fr;gap: 0.75rem;font-size: 0.95rem;color: #333;}\r\n\r\n/* --- Modal Details (Screen 2) --- */\r\n.details-columns { display: flex; gap: 2rem; }\r\n.school-column { flex: 1; }\r\n.column-header { background: #e6f7ff; color: #1e40af; padding: 0.8rem 1rem; border-radius: 4px; font-weight: 700; margin-bottom: 1rem; }\r\n.detail-list { display: flex; flex-direction: column; gap: 0.8rem; }\r\n.detail-row { font-size: 0.95rem; color: #333; }\r\n.detail-row span { display: inline-block; width: 140px; color: #6c757d; }\r\n\r\n/* --- Modal Form (Screen 3) --- */\r\n.search-form label { font-size: 0.95rem; }\r\n.search-input-group { display: flex; gap: 10px; margin-top: 0.5rem; }\r\n.search-input-group .form-control { flex: 1; padding: 0.6rem; border: 1px solid #ccc; border-radius: 4px; }\r\n.learner-details-box { background: #f0fdf4; border: 1px solid #bbf7d0; padding: 1.5rem; border-radius: 8px; }\r\n.details-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-size: 0.95rem; }\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LearnerTransfer, { className: "LearnerTransfer", filePath: "app/pages/learner-transfer/learner-transfer.ts", lineNumber: 30 }); })();
