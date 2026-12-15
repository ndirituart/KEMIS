import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
const _c0 = (a0, a1, a2) => ({ "text-warning": a0, "text-success": a1, "text-danger": a2 });
function LearnerTransferApproval_tr_39_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 15);
    i0.ɵɵtext(2, "Loading transfer requests...");
    i0.ɵɵelementEnd()();
} }
function LearnerTransferApproval_tr_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 16);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.loadError());
} }
function LearnerTransferApproval_tr_41_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "tr")(1, "td", 15);
    i0.ɵɵtext(2);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1(" ", ctx_r0.search().trim() ? "No transfers match your search." : "No " + ctx_r0.view() + " transfer requests found.", " ");
} }
function LearnerTransferApproval_tr_42_div_23_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 24)(1, "button", 25);
    i0.ɵɵlistener("click", function LearnerTransferApproval_tr_42_div_23_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r4); const t_r3 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openDecisionModal(t_r3, "Approved")); });
    i0.ɵɵtext(2, "Approve");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "button", 26);
    i0.ɵɵlistener("click", function LearnerTransferApproval_tr_42_div_23_Template_button_click_3_listener() { i0.ɵɵrestoreView(_r4); const t_r3 = i0.ɵɵnextContext().$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openDecisionModal(t_r3, "Rejected")); });
    i0.ɵɵtext(4, "Reject");
    i0.ɵɵelementEnd()();
} }
function LearnerTransferApproval_tr_42_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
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
    i0.ɵɵelementStart(9, "td")(10, "button", 17);
    i0.ɵɵlistener("click", function LearnerTransferApproval_tr_42_Template_button_click_10_listener() { const t_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openDetailsModal(t_r3)); });
    i0.ɵɵelement(11, "i", 18);
    i0.ɵɵtext(12, " View ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(13, "td");
    i0.ɵɵtext(14);
    i0.ɵɵpipe(15, "date");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "td", 19)(17, "button", 20);
    i0.ɵɵlistener("click", function LearnerTransferApproval_tr_42_Template_button_click_17_listener() { const t_r3 = i0.ɵɵrestoreView(_r2).$implicit; const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.openCommentModal(t_r3)); });
    i0.ɵɵelement(18, "i", 21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(19, "td")(20, "span", 22);
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "td");
    i0.ɵɵtemplate(23, LearnerTransferApproval_tr_42_div_23_Template, 5, 0, "div", 23);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(t_r3.fromInstitutionName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(t_r3.toInstitutionName);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r0.learnerName(t_r3));
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(t_r3.uli);
    i0.ɵɵadvance(6);
    i0.ɵɵtextInterpolate(i0.ɵɵpipeBind2(15, 8, t_r3.requestedAt, "dd-MM-yyyy hh:mm a"));
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("ngClass", i0.ɵɵpureFunction3(11, _c0, t_r3.status === "Pending", t_r3.status === "Approved", t_r3.status === "Rejected"));
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(t_r3.status);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngIf", ctx_r0.view() === "incoming" && t_r3.status === "Pending");
} }
function LearnerTransferApproval_div_43_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 27);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate2("Showing ", ctx_r0.filteredTransfers().length, " of ", ctx_r0.transfers().length, " entries");
} }
function LearnerTransferApproval_div_44_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 28)(1, "div", 29)(2, "div", 30)(3, "h5", 31);
    i0.ɵɵtext(4, "Institution's Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 32);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_44_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeModals()); });
    i0.ɵɵtext(6, "\u2715");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 33)(8, "div", 34)(9, "div", 35)(10, "h6", 36);
    i0.ɵɵtext(11, "I. Releasing School");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "div", 37)(13, "div", 38)(14, "span");
    i0.ɵɵtext(15, "Institution Name");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "div", 38)(18, "span");
    i0.ɵɵtext(19, "Institution ID");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(21, "div", 35)(22, "h6", 36);
    i0.ɵɵtext(23, "II. Requesting School");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(24, "div", 37)(25, "div", 38)(26, "span");
    i0.ɵɵtext(27, "Institution Name");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "div", 38)(30, "span");
    i0.ɵɵtext(31, "Institution ID");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd()()()()();
    i0.ɵɵelementStart(33, "div", 39)(34, "button", 40);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_44_Template_button_click_34_listener() { i0.ɵɵrestoreView(_r5); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeModals()); });
    i0.ɵɵtext(35, "Close");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(16);
    i0.ɵɵtextInterpolate1(" : ", ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.fromInstitutionName);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" : ", ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.fromInstitutionId);
    i0.ɵɵadvance(8);
    i0.ɵɵtextInterpolate1(" : ", ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.toInstitutionName);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" : ", ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.toInstitutionId);
} }
function LearnerTransferApproval_div_45_div_13_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "div", 42)(1, "label", 43);
    i0.ɵɵtext(2, "Decision Comment:");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "p", 44);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.decisionComments);
} }
function LearnerTransferApproval_div_45_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 28)(1, "div", 41)(2, "div", 30)(3, "h5", 31);
    i0.ɵɵtext(4, "Transfer Comments");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 32);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_45_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeModals()); });
    i0.ɵɵtext(6, "\u2715");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 33)(8, "div", 42)(9, "label", 43);
    i0.ɵɵtext(10, "Requesting Institution Comment:");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p", 44);
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd()();
    i0.ɵɵtemplate(13, LearnerTransferApproval_div_45_div_13_Template, 5, 1, "div", 45);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "div", 39)(15, "button", 40);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_45_Template_button_click_15_listener() { i0.ɵɵrestoreView(_r6); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeModals()); });
    i0.ɵɵtext(16, "Close");
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(12);
    i0.ɵɵtextInterpolate((ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.requestComments) || "No comment provided by requesting school.");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", ctx_r0.selectedTransfer == null ? null : ctx_r0.selectedTransfer.decisionComments);
} }
function LearnerTransferApproval_div_46_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 28)(1, "div", 41)(2, "div", 46)(3, "h5", 31);
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "button", 32);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_46_Template_button_click_5_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeModals()); });
    i0.ɵɵtext(6, "\u2715");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(7, "div", 33)(8, "p");
    i0.ɵɵtext(9, "Are you sure you want to ");
    i0.ɵɵelementStart(10, "strong");
    i0.ɵɵtext(11);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(12, " the transfer request for ");
    i0.ɵɵelementStart(13, "strong");
    i0.ɵɵtext(14);
    i0.ɵɵelementEnd();
    i0.ɵɵtext(15, "?");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "div", 42)(17, "label", 47);
    i0.ɵɵtext(18, "Add a comment (Optional)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "textarea", 48);
    i0.ɵɵtwoWayListener("ngModelChange", function LearnerTransferApproval_div_46_Template_textarea_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.decisionComment, $event) || (ctx_r0.decisionComment = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(20, "div", 39)(21, "button", 40);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_46_Template_button_click_21_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.closeModals()); });
    i0.ɵɵtext(22, "Cancel");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "button", 49);
    i0.ɵɵlistener("click", function LearnerTransferApproval_div_46_Template_button_click_23_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.submitDecision()); });
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd()()()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngClass", ctx_r0.status === "Approved" ? "bg-success" : "bg-danger");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", ctx_r0.status, " Transfer");
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate(ctx_r0.status === "Approved" ? "approve" : "reject");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.selectedTransfer ? ctx_r0.learnerName(ctx_r0.selectedTransfer) : "");
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.decisionComment);
    i0.ɵɵproperty("disabled", ctx_r0.isSubmitting());
    i0.ɵɵadvance(4);
    i0.ɵɵproperty("ngClass", ctx_r0.status === "Approved" ? "btn-success" : "btn-danger")("disabled", ctx_r0.isSubmitting());
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1(" ", ctx_r0.isSubmitting() ? "Saving?" : ctx_r0.status === "Approved" ? "Confirm approval" : "Confirm rejection", " ");
} }
export class LearnerTransferApproval {
    constructor() {
        this.http = inject(HttpClient);
        this.route = inject(ActivatedRoute);
        this.notification = inject(NotificationService);
        this.url = 'http://localhost:5215/api/LearnerTransfers';
        this.view = signal('incoming', ...(ngDevMode ? [{ debugName: "view" }] : /* istanbul ignore next */ []));
        this.transfers = signal([], ...(ngDevMode ? [{ debugName: "transfers" }] : /* istanbul ignore next */ []));
        this.isLoading = signal(false, ...(ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []));
        this.isSubmitting = signal(false, ...(ngDevMode ? [{ debugName: "isSubmitting" }] : /* istanbul ignore next */ []));
        this.loadError = signal('', ...(ngDevMode ? [{ debugName: "loadError" }] : /* istanbul ignore next */ []));
        this.search = signal('', ...(ngDevMode ? [{ debugName: "search" }] : /* istanbul ignore next */ []));
        this.filteredTransfers = computed(() => {
            const term = this.search().trim().toLowerCase();
            return this.transfers().filter(transfer => [transfer.uli, this.learnerName(transfer), transfer.fromInstitutionName, transfer.toInstitutionName]
                .some(value => value.toLowerCase().includes(term)));
        }, ...(ngDevMode ? [{ debugName: "filteredTransfers" }] : /* istanbul ignore next */ []));
        this.showDetailsModal = false;
        this.showCommentModal = false;
        this.showDecisionModal = false;
        this.selectedTransfer = null;
        this.status = null;
        this.decisionComment = '';
    }
    ngOnInit() {
        this.loadTransfers(this.route.snapshot.queryParamMap.get('view') === 'outgoing' ? 'outgoing' : 'incoming');
    }
    loadTransfers(view) {
        if (this.isLoading() || this.isSubmitting())
            return;
        if (this.view() !== view)
            this.search.set('');
        this.view.set(view);
        this.transfers.set([]);
        this.loadError.set('');
        this.isLoading.set(true);
        const endpoint = view === 'incoming' ? 'Incoming?includeDecided=true' : 'Outgoing';
        this.http.get(`${this.url}/${endpoint}`).subscribe({
            next: transfers => {
                this.transfers.set(transfers);
                this.isLoading.set(false);
            },
            error: (error) => {
                this.loadError.set(this.errorMessage(error, 'Could not load transfer requests. Try refreshing.'));
                this.isLoading.set(false);
            }
        });
    }
    learnerName(transfer) {
        return [transfer.firstName, transfer.middleName, transfer.lastName].filter(Boolean).join(' ');
    }
    openDetailsModal(transfer) {
        this.selectedTransfer = transfer;
        this.showDetailsModal = true;
    }
    openCommentModal(transfer) {
        this.selectedTransfer = transfer;
        this.showCommentModal = true;
    }
    openDecisionModal(transfer, decision) {
        this.selectedTransfer = transfer;
        this.status = decision;
        this.decisionComment = '';
        this.showDecisionModal = true;
    }
    closeModals() {
        if (this.isSubmitting())
            return;
        this.showDetailsModal = false;
        this.showCommentModal = false;
        this.showDecisionModal = false;
        this.selectedTransfer = null;
        this.status = null;
    }
    submitDecision() {
        const transfer = this.selectedTransfer;
        const decision = this.status;
        if (!transfer || !decision || this.view() !== 'incoming' || this.isSubmitting())
            return;
        this.isSubmitting.set(true);
        this.http.post(`${this.url}/${transfer.transferId}/Decision`, {
            decision,
            comments: this.decisionComment.trim(),
        }).subscribe({
            next: updated => {
                this.transfers.update(rows => rows.map(row => row.transferId === updated.transferId ? updated : row));
                this.isSubmitting.set(false);
                this.closeModals();
                this.notification.showSuccess(`Transfer ${decision.toLowerCase()} successfully!`);
            },
            error: (error) => {
                this.isSubmitting.set(false);
                this.notification.showError(this.errorMessage(error, 'Could not save your decision.'));
            }
        });
    }
    errorMessage(error, fallback) {
        if (error.status === 0 || error.status >= 500)
            return fallback;
        if (error.status === 401)
            return 'Sign in with an active Head of Institution account.';
        if (error.status === 403)
            return 'Only the learner?s current institution can decide this request.';
        return typeof error.error === 'string' ? error.error : error.error?.message || fallback;
    }
    static { this.ɵfac = function LearnerTransferApproval_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LearnerTransferApproval)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LearnerTransferApproval, selectors: [["app-learner-transfer-approval"]], decls: 47, vars: 23, consts: [[1, "page-container"], [1, "page-header"], [1, "text-primary"], ["aria-label", "Transfer views", 1, "d-flex", "flex-wrap", "gap-2", "mb-2"], ["type", "button", 1, "btn", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click", "disabled"], [1, "table-section"], [1, "table-search-row"], ["type", "text", "placeholder", "Search by learner, ULI or school", "aria-label", "Search transfer requests", 1, "form-control", "search-input", 3, "ngModelChange", "ngModel"], [1, "table-responsive"], [1, "custom-table"], [4, "ngIf"], [4, "ngFor", "ngForOf"], ["class", "table-footer", 4, "ngIf"], ["class", "modal-backdrop", 4, "ngIf"], ["colspan", "9", 1, "text-center", "py-4"], ["colspan", "9", "role", "alert", 1, "text-center", "py-4", "text-danger"], [1, "btn-outline-red", 3, "click"], [1, "bi", "bi-eye-fill", "text-danger"], [1, "text-center"], ["aria-label", "View transfer comments", 1, "btn-chat", 3, "click"], [1, "bi", "bi-chat-fill"], [1, "fw-bold", 3, "ngClass"], ["class", "d-flex gap-2", 4, "ngIf"], [1, "d-flex", "gap-2"], [1, "btn-success", "btn-sm", 3, "click"], [1, "btn-danger", "btn-sm", 3, "click"], [1, "table-footer"], [1, "modal-backdrop"], [1, "modal-dialog", 2, "max-width", "800px"], [1, "modal-header", "bg-info", "text-white"], [1, "modal-title"], ["type", "button", 1, "btn-close-white", 3, "click"], [1, "modal-body"], [1, "details-columns"], [1, "school-column"], [1, "column-header"], [1, "detail-list"], [1, "detail-row"], [1, "modal-footer"], [1, "btn-secondary", 3, "click"], [1, "modal-dialog", 2, "max-width", "500px"], [1, "mb-3"], [1, "fw-bold"], [1, "p-2", "bg-light", "border", "rounded"], ["class", "mb-3", 4, "ngIf"], [1, "modal-header", 2, "color", "white", 3, "ngClass"], [1, "form-label", "fw-bold"], ["rows", "3", "maxlength", "2000", "placeholder", "Enter reason for decision...", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], [1, "btn", 3, "click", "ngClass", "disabled"]], template: function LearnerTransferApproval_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "h2", 2);
            i0.ɵɵtext(3, "Learner Transfer Approval");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(4, "div", 3)(5, "button", 4);
            i0.ɵɵlistener("click", function LearnerTransferApproval_Template_button_click_5_listener() { return ctx.loadTransfers("incoming"); });
            i0.ɵɵtext(6, "Incoming");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "button", 4);
            i0.ɵɵlistener("click", function LearnerTransferApproval_Template_button_click_7_listener() { return ctx.loadTransfers("outgoing"); });
            i0.ɵɵtext(8, "Outgoing");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "button", 5);
            i0.ɵɵlistener("click", function LearnerTransferApproval_Template_button_click_9_listener() { return ctx.loadTransfers(ctx.view()); });
            i0.ɵɵtext(10, "Refresh");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(11, "p");
            i0.ɵɵtext(12);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(13, "div", 6)(14, "div", 7)(15, "input", 8);
            i0.ɵɵlistener("ngModelChange", function LearnerTransferApproval_Template_input_ngModelChange_15_listener($event) { return ctx.search.set($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(16, "div", 9)(17, "table", 10)(18, "thead")(19, "tr")(20, "th");
            i0.ɵɵtext(21, "Releasing Institution");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "th");
            i0.ɵɵtext(23, "Requested Institution");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(24, "th");
            i0.ɵɵtext(25, "Learner Full Name");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "th");
            i0.ɵɵtext(27, "Unique Learner Identifier (ULI)");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "th");
            i0.ɵɵtext(29, "Institution Details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(30, "th");
            i0.ɵɵtext(31, "Transfer Requested Date");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "th");
            i0.ɵɵtext(33, "Comments");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "th");
            i0.ɵɵtext(35, "Status");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(36, "th");
            i0.ɵɵtext(37, "Action");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(38, "tbody");
            i0.ɵɵtemplate(39, LearnerTransferApproval_tr_39_Template, 3, 0, "tr", 11)(40, LearnerTransferApproval_tr_40_Template, 3, 1, "tr", 11)(41, LearnerTransferApproval_tr_41_Template, 3, 1, "tr", 11)(42, LearnerTransferApproval_tr_42_Template, 24, 15, "tr", 12);
            i0.ɵɵelementEnd()()();
            i0.ɵɵtemplate(43, LearnerTransferApproval_div_43_Template, 2, 2, "div", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵtemplate(44, LearnerTransferApproval_div_44_Template, 36, 4, "div", 14)(45, LearnerTransferApproval_div_45_Template, 17, 2, "div", 14)(46, LearnerTransferApproval_div_46_Template, 25, 9, "div", 14);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(5);
            i0.ɵɵclassProp("btn-primary", ctx.view() === "incoming")("btn-outline-secondary", ctx.view() !== "incoming");
            i0.ɵɵproperty("disabled", ctx.isLoading());
            i0.ɵɵattribute("aria-pressed", ctx.view() === "incoming");
            i0.ɵɵadvance(2);
            i0.ɵɵclassProp("btn-primary", ctx.view() === "outgoing")("btn-outline-secondary", ctx.view() !== "outgoing");
            i0.ɵɵproperty("disabled", ctx.isLoading());
            i0.ɵɵattribute("aria-pressed", ctx.view() === "outgoing");
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.isLoading());
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.view() === "incoming" ? "Requests from other schools for learners enrolled at your institution." : "Requests your institution sent to the learners? current schools.");
            i0.ɵɵadvance(3);
            i0.ɵɵproperty("ngModel", ctx.search());
            i0.ɵɵadvance(24);
            i0.ɵɵproperty("ngIf", ctx.isLoading());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.loadError());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isLoading() && !ctx.loadError() && ctx.filteredTransfers().length === 0);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngForOf", ctx.filteredTransfers());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isLoading() && !ctx.loadError());
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showDetailsModal);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showCommentModal);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.showDecisionModal);
        } }, dependencies: [CommonModule, i1.NgClass, i1.NgForOf, i1.NgIf, FormsModule, i2.DefaultValueAccessor, i2.NgControlStatus, i2.MaxLengthValidator, i2.NgModel, i1.DatePipe], styles: ["\r\n.page-container[_ngcontent-%COMP%] { padding: 2rem; background: #f8f9fa; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header[_ngcontent-%COMP%] { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; background: #fff; padding: 1rem 2rem; border-radius: 8px;}\r\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.25rem; font-weight: 700; color: #00b4d8; margin: 0; }\r\n.table-section[_ngcontent-%COMP%] { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\r\n\r\n\r\n.table-search-row[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\r\n.search-input[_ngcontent-%COMP%] { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\r\n.table-responsive[_ngcontent-%COMP%] { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\r\n.custom-table[_ngcontent-%COMP%] { width: 100%; border-collapse: collapse; white-space: nowrap; }\r\n.custom-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] { background-color: #00b4d8; color: white; }\r\n.custom-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\r\n.custom-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; vertical-align: middle; }\r\n.table-footer[_ngcontent-%COMP%] { margin-top: 1rem; font-size: 0.9rem; color: #555; }\r\n.text-center[_ngcontent-%COMP%] { text-align: center; }\r\n\r\n\r\n.btn-outline-red[_ngcontent-%COMP%] { background: #fff; border: 1px solid #dc3545; color: #dc3545; padding: 0.3rem 0.8rem; border-radius: 4px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }\r\n.btn-outline-red[_ngcontent-%COMP%]:hover { background: #dc3545; color: #fff; }\r\n.btn-secondary[_ngcontent-%COMP%] { background: #f8f9fa; border: 1px solid #ccc; color: #333; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; }\r\n.btn-success[_ngcontent-%COMP%] { background: #198754; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-danger[_ngcontent-%COMP%] { background: #dc3545; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-chat[_ngcontent-%COMP%] { background: #00b4d8; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.6rem; font-size: 1.1rem; cursor: pointer; }\r\n.btn-sm[_ngcontent-%COMP%] { padding: 0.3rem 0.8rem; font-size: 0.85rem; }\r\n.gap-2[_ngcontent-%COMP%] { gap: 0.5rem; }\r\n.d-flex[_ngcontent-%COMP%] { display: flex; }\r\n.text-warning[_ngcontent-%COMP%] { color: #ffc107; }\r\n.text-success[_ngcontent-%COMP%] { color: #198754; }\r\n.text-danger[_ngcontent-%COMP%] { color: #dc3545; }\r\n\r\n\r\n.modal-backdrop[_ngcontent-%COMP%] { position: fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1050; }\r\n.modal-dialog[_ngcontent-%COMP%] { background:#fff; border-radius:8px; box-shadow:0 4px 20px rgba(0,0,0,0.15); display:flex; flex-direction:column; width:100%; overflow:hidden; }\r\n.modal-header[_ngcontent-%COMP%] { background: #00b4d8; color: white; padding: 1rem 1.5rem; display: flex; align-items: center; position: relative; }\r\n.modal-header[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] { margin: 0; font-size: 1.1rem; font-weight: 600; width: 100%; text-align: center; }\r\n.btn-close-white[_ngcontent-%COMP%] { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }\r\n.modal-body[_ngcontent-%COMP%] { padding: 2rem; overflow-y: auto; }\r\n.modal-footer[_ngcontent-%COMP%] { padding: 1rem 1.5rem; border-top: 1px solid #eee; display: flex; justify-content: flex-end; gap: 10px; }\r\n\r\n\r\n.details-columns[_ngcontent-%COMP%] { display: flex; gap: 2rem; }\r\n.school-column[_ngcontent-%COMP%] { flex: 1; }\r\n.column-header[_ngcontent-%COMP%] { background: #e6f7ff; color: #1e40af; padding: 0.8rem 1rem; border-radius: 4px; font-weight: 700; margin-bottom: 1rem; }\r\n.detail-list[_ngcontent-%COMP%] { display: flex; flex-direction: column; gap: 0.8rem; }\r\n.detail-row[_ngcontent-%COMP%] { font-size: 0.95rem; color: #333; }\r\n.detail-row[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { display: inline-block; width: 140px; color: #6c757d; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LearnerTransferApproval, [{
        type: Component,
        args: [{ selector: 'app-learner-transfer-approval', imports: [CommonModule, FormsModule], template: "<div class=\"page-container\">\n  <div class=\"page-header\">\n    <h2 class=\"text-primary\">Learner Transfer Approval</h2>\n  </div>\n\n  <div class=\"d-flex flex-wrap gap-2 mb-2\" aria-label=\"Transfer views\">\n    <button type=\"button\" class=\"btn\" [class.btn-primary]=\"view() === 'incoming'\"\n      [class.btn-outline-secondary]=\"view() !== 'incoming'\" [attr.aria-pressed]=\"view() === 'incoming'\"\n      [disabled]=\"isLoading()\" (click)=\"loadTransfers('incoming')\">Incoming</button>\n    <button type=\"button\" class=\"btn\" [class.btn-primary]=\"view() === 'outgoing'\"\n      [class.btn-outline-secondary]=\"view() !== 'outgoing'\" [attr.aria-pressed]=\"view() === 'outgoing'\"\n      [disabled]=\"isLoading()\" (click)=\"loadTransfers('outgoing')\">Outgoing</button>\n    <button type=\"button\" class=\"btn btn-outline-secondary\" [disabled]=\"isLoading()\"\n      (click)=\"loadTransfers(view())\">Refresh</button>\n  </div>\n  <p>{{ view() === 'incoming'\n    ? 'Requests from other schools for learners enrolled at your institution.'\n    : 'Requests your institution sent to the learners? current schools.' }}</p>\n\n  <div class=\"table-section\">\n    <div class=\"table-search-row\">\n      <input type=\"text\" class=\"form-control search-input\" placeholder=\"Search by learner, ULI or school\" aria-label=\"Search transfer requests\"\n        [ngModel]=\"search()\" (ngModelChange)=\"search.set($event)\">\n    </div>\n\n    <div class=\"table-responsive\">\n      <table class=\"custom-table\">\n        <thead>\n          <tr>\n            <th>Releasing Institution</th>\n            <th>Requested Institution</th>\n            <th>Learner Full Name</th>\n            <th>Unique Learner Identifier (ULI)</th>\n            <th>Institution Details</th>\n            <th>Transfer Requested Date</th>\n            <th>Comments</th>\n            <th>Status</th>\n            <th>Action</th>\n          </tr>\n        </thead>\n        <tbody>\n          <tr *ngIf=\"isLoading()\">\n            <td colspan=\"9\" class=\"text-center py-4\">Loading transfer requests...</td>\n          </tr>\n          <tr *ngIf=\"loadError()\">\n            <td colspan=\"9\" class=\"text-center py-4 text-danger\" role=\"alert\">{{ loadError() }}</td>\n          </tr>\n          <tr *ngIf=\"!isLoading() && !loadError() && filteredTransfers().length === 0\">\n            <td colspan=\"9\" class=\"text-center py-4\">\n              {{ search().trim() ? 'No transfers match your search.' : 'No ' + view() + ' transfer requests found.' }}\n            </td>\n          </tr>\n\n          <tr *ngFor=\"let t of filteredTransfers()\">\n            <td>{{ t.fromInstitutionName }}</td>\n            <td>{{ t.toInstitutionName }}</td>\n            <td>{{ learnerName(t) }}</td>\n            <td>{{ t.uli }}</td>\n            <td>\n              <button class=\"btn-outline-red\" (click)=\"openDetailsModal(t)\">\n                <i class=\"bi bi-eye-fill text-danger\"></i> View\n              </button>\n            </td>\n            <td>{{ t.requestedAt | date:'dd-MM-yyyy hh:mm a' }}</td>\n            <td class=\"text-center\">\n              <!-- Comments Button -->\n              <button class=\"btn-chat\" aria-label=\"View transfer comments\" (click)=\"openCommentModal(t)\">\n                <i class=\"bi bi-chat-fill\"></i>\n              </button>\n            </td>\n            <td>\n              <span class=\"fw-bold\" [ngClass]=\"{\n                'text-warning': t.status === 'Pending',\n                'text-success': t.status === 'Approved',\n                'text-danger': t.status === 'Rejected'\n              }\">{{ t.status }}</span>\n            </td>\n            <td>\n              <!-- If pending, show Approve/Reject. -->\n              <div *ngIf=\"view() === 'incoming' && t.status === 'Pending'\" class=\"d-flex gap-2\">\n                <button class=\"btn-success btn-sm\" (click)=\"openDecisionModal(t, 'Approved')\">Approve</button>\n                <button class=\"btn-danger btn-sm\" (click)=\"openDecisionModal(t, 'Rejected')\">Reject</button>\n              </div>\n            </td>\n          </tr>\n        </tbody>\n      </table>\n    </div>\n    <div class=\"table-footer\" *ngIf=\"!isLoading() && !loadError()\">Showing {{ filteredTransfers().length }} of {{ transfers().length }} entries</div>\n  </div>\n\n  <!-- ========================================== -->\n  <!-- MODAL 1: VIEW INSTITUTION DETAILS          -->\n  <!-- ========================================== -->\n  <div class=\"modal-backdrop\" *ngIf=\"showDetailsModal\">\n    <div class=\"modal-dialog\" style=\"max-width: 800px;\">\n      <div class=\"modal-header bg-info text-white\">\n        <h5 class=\"modal-title\">Institution's Details</h5>\n        <button type=\"button\" class=\"btn-close-white\" (click)=\"closeModals()\">\u2715</button>\n      </div>\n\n      <div class=\"modal-body\">\n        <div class=\"details-columns\">\n          <!-- Releasing School -->\n          <div class=\"school-column\">\n            <h6 class=\"column-header\">I. Releasing School</h6>\n            <div class=\"detail-list\">\n              <div class=\"detail-row\"><span>Institution Name</span> : {{ selectedTransfer?.fromInstitutionName }}</div>\n              <div class=\"detail-row\"><span>Institution ID</span> : {{ selectedTransfer?.fromInstitutionId }}</div>\n            </div>\n          </div>\n\n          <!-- Requesting School -->\n          <div class=\"school-column\">\n            <h6 class=\"column-header\">II. Requesting School</h6>\n            <div class=\"detail-list\">\n              <div class=\"detail-row\"><span>Institution Name</span> : {{ selectedTransfer?.toInstitutionName }}</div>\n              <div class=\"detail-row\"><span>Institution ID</span> : {{ selectedTransfer?.toInstitutionId }}</div>\n            </div>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"modal-footer\">\n        <button class=\"btn-secondary\" (click)=\"closeModals()\">Close</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- ========================================== -->\n  <!-- MODAL 2: VIEW COMMENTS                     -->\n  <!-- ========================================== -->\n  <div class=\"modal-backdrop\" *ngIf=\"showCommentModal\">\n    <div class=\"modal-dialog\" style=\"max-width: 500px;\">\n      <div class=\"modal-header bg-info text-white\">\n        <h5 class=\"modal-title\">Transfer Comments</h5>\n        <button type=\"button\" class=\"btn-close-white\" (click)=\"closeModals()\">\u2715</button>\n      </div>\n      <div class=\"modal-body\">\n        <div class=\"mb-3\">\n          <label class=\"fw-bold\">Requesting Institution Comment:</label>\n          <p class=\"p-2 bg-light border rounded\">{{ selectedTransfer?.requestComments || 'No comment provided by requesting school.' }}</p>\n        </div>\n        <div class=\"mb-3\" *ngIf=\"selectedTransfer?.decisionComments\">\n          <label class=\"fw-bold\">Decision Comment:</label>\n          <p class=\"p-2 bg-light border rounded\">{{ selectedTransfer?.decisionComments }}</p>\n        </div>\n      </div>\n      <div class=\"modal-footer\">\n        <button class=\"btn-secondary\" (click)=\"closeModals()\">Close</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- ========================================== -->\n  <!-- MODAL 3: APPROVE / REJECT DECISION         -->\n  <!-- ========================================== -->\n  <div class=\"modal-backdrop\" *ngIf=\"showDecisionModal\">\n    <div class=\"modal-dialog\" style=\"max-width: 500px;\">\n      <div class=\"modal-header\" [ngClass]=\"status === 'Approved' ? 'bg-success' : 'bg-danger'\" style=\"color: white;\">\n        <h5 class=\"modal-title\">{{ status }} Transfer</h5>\n        <button type=\"button\" class=\"btn-close-white\" (click)=\"closeModals()\">\u2715</button>\n      </div>\n      <div class=\"modal-body\">\n        <p>Are you sure you want to <strong>{{ status === 'Approved' ? 'approve' : 'reject' }}</strong> the transfer request for <strong>{{ selectedTransfer ? learnerName(selectedTransfer) : '' }}</strong>?</p>\n        <div class=\"mb-3\">\n          <label class=\"form-label fw-bold\">Add a comment (Optional)</label>\n          <textarea class=\"form-control\" rows=\"3\" [(ngModel)]=\"decisionComment\" maxlength=\"2000\" [disabled]=\"isSubmitting()\" placeholder=\"Enter reason for decision...\"></textarea>\n        </div>\n      </div>\n      <div class=\"modal-footer\">\n        <button class=\"btn-secondary\" (click)=\"closeModals()\">Cancel</button>\n        <button class=\"btn\" [ngClass]=\"status === 'Approved' ? 'btn-success' : 'btn-danger'\" (click)=\"submitDecision()\" [disabled]=\"isSubmitting()\">\n          {{ isSubmitting() ? 'Saving?' : (status === 'Approved' ? 'Confirm approval' : 'Confirm rejection') }}\n        </button>\n      </div>\n    </div>\n  </div>\n</div>", styles: ["/* --- Base --- */\r\n.page-container { padding: 2rem; background: #f8f9fa; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header { border-bottom: 1px solid #e0e0e0; padding-bottom: 1rem; margin-bottom: 2rem; background: #fff; padding: 1rem 2rem; border-radius: 8px;}\r\n.page-header h2 { font-size: 1.25rem; font-weight: 700; color: #00b4d8; margin: 0; }\r\n.table-section { background: #fff; border-radius: 8px; padding: 1.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.05); }\r\n\r\n/* --- Table --- */\r\n.table-search-row { display: flex; justify-content: flex-end; margin-bottom: 1rem; }\r\n.search-input { width: 300px; border-radius: 6px; border: 1px solid #ccc; padding: 0.5rem 1rem; font-size: 0.9rem; }\r\n.table-responsive { width: 100%; overflow-x: auto; border: 1px solid #ddd; border-radius: 8px; }\r\n.custom-table { width: 100%; border-collapse: collapse; white-space: nowrap; }\r\n.custom-table thead { background-color: #00b4d8; color: white; }\r\n.custom-table th { padding: 0.8rem 1rem; text-align: left; font-size: 0.85rem; border-right: 1px solid rgba(255,255,255,0.2); }\r\n.custom-table td { padding: 0.8rem 1rem; border-bottom: 1px solid #eee; border-right: 1px solid #eee; font-size: 0.9rem; vertical-align: middle; }\r\n.table-footer { margin-top: 1rem; font-size: 0.9rem; color: #555; }\r\n.text-center { text-align: center; }\r\n\r\n/* --- Buttons & Icons --- */\r\n.btn-outline-red { background: #fff; border: 1px solid #dc3545; color: #dc3545; padding: 0.3rem 0.8rem; border-radius: 4px; font-size: 0.85rem; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; }\r\n.btn-outline-red:hover { background: #dc3545; color: #fff; }\r\n.btn-secondary { background: #f8f9fa; border: 1px solid #ccc; color: #333; padding: 0.5rem 1.5rem; border-radius: 4px; font-weight: 600; cursor: pointer; }\r\n.btn-success { background: #198754; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-danger { background: #dc3545; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.8rem; cursor: pointer; }\r\n.btn-chat { background: #00b4d8; color: white; border: none; border-radius: 4px; padding: 0.3rem 0.6rem; font-size: 1.1rem; cursor: pointer; }\r\n.btn-sm { padding: 0.3rem 0.8rem; font-size: 0.85rem; }\r\n.gap-2 { gap: 0.5rem; }\r\n.d-flex { display: flex; }\r\n.text-warning { color: #ffc107; }\r\n.text-success { color: #198754; }\r\n.text-danger { color: #dc3545; }\r\n\r\n/* --- Modal --- */\r\n.modal-backdrop { position: fixed; top:0; left:0; width:100vw; height:100vh; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1050; }\r\n.modal-dialog { background:#fff; border-radius:8px; box-shadow:0 4px 20px rgba(0,0,0,0.15); display:flex; flex-direction:column; width:100%; overflow:hidden; }\r\n.modal-header { background: #00b4d8; color: white; padding: 1rem 1.5rem; display: flex; align-items: center; position: relative; }\r\n.modal-header h5 { margin: 0; font-size: 1.1rem; font-weight: 600; width: 100%; text-align: center; }\r\n.btn-close-white { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; }\r\n.modal-body { padding: 2rem; overflow-y: auto; }\r\n.modal-footer { padding: 1rem 1.5rem; border-top: 1px solid #eee; display: flex; justify-content: flex-end; gap: 10px; }\r\n\r\n/* --- Modal Details --- */\r\n.details-columns { display: flex; gap: 2rem; }\r\n.school-column { flex: 1; }\r\n.column-header { background: #e6f7ff; color: #1e40af; padding: 0.8rem 1rem; border-radius: 4px; font-weight: 700; margin-bottom: 1rem; }\r\n.detail-list { display: flex; flex-direction: column; gap: 0.8rem; }\r\n.detail-row { font-size: 0.95rem; color: #333; }\r\n.detail-row span { display: inline-block; width: 140px; color: #6c757d; }"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LearnerTransferApproval, { className: "LearnerTransferApproval", filePath: "app/pages/learner-transfer-approval/learner-transfer-approval.ts", lineNumber: 33 }); })();
