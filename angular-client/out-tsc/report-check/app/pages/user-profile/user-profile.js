import { UserMenu } from '../../components/user-menu/user-menu';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
function UserProfile_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
function UserProfile_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Profile updated.");
    i0.ɵɵelementEnd();
} }
function UserProfile_Conditional_6_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "form", 5, 0);
    i0.ɵɵlistener("ngSubmit", function UserProfile_Conditional_6_Conditional_0_Template_form_ngSubmit_0_listener() { const details_r3 = i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.save(details_r3)); });
    i0.ɵɵelementStart(2, "label");
    i0.ɵɵtext(3, "Full name ");
    i0.ɵɵelementStart(4, "input", 6);
    i0.ɵɵtwoWayListener("ngModelChange", function UserProfile_Conditional_6_Conditional_0_Template_input_ngModelChange_4_listener($event) { const details_r3 = i0.ɵɵrestoreView(_r2); i0.ɵɵtwoWayBindingSet(details_r3.fullName, $event) || (details_r3.fullName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(5, "label");
    i0.ɵɵtext(6, "Email address ");
    i0.ɵɵelementStart(7, "input", 7);
    i0.ɵɵtwoWayListener("ngModelChange", function UserProfile_Conditional_6_Conditional_0_Template_input_ngModelChange_7_listener($event) { const details_r3 = i0.ɵɵrestoreView(_r2); i0.ɵɵtwoWayBindingSet(details_r3.emailId, $event) || (details_r3.emailId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "label");
    i0.ɵɵtext(9, "Mobile number ");
    i0.ɵɵelementStart(10, "input", 8);
    i0.ɵɵtwoWayListener("ngModelChange", function UserProfile_Conditional_6_Conditional_0_Template_input_ngModelChange_10_listener($event) { const details_r3 = i0.ɵɵrestoreView(_r2); i0.ɵɵtwoWayBindingSet(details_r3.mobileNo, $event) || (details_r3.mobileNo = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 9)(12, "button", 10);
    i0.ɵɵtext(13, "Save changes");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "button", 11);
    i0.ɵɵlistener("click", function UserProfile_Conditional_6_Conditional_0_Template_button_click_14_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(2); ctx_r0.draft = null; return i0.ɵɵresetView(ctx_r0.error.set("")); });
    i0.ɵɵtext(15, "Cancel");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const details_r3 = ctx;
    const profileForm_r4 = i0.ɵɵreference(1);
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", details_r3.fullName);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", details_r3.emailId);
    i0.ɵɵadvance(3);
    i0.ɵɵtwoWayProperty("ngModel", details_r3.mobileNo);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", profileForm_r4.invalid || ctx_r0.busy());
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("disabled", ctx_r0.busy());
} }
function UserProfile_Conditional_6_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "dl")(1, "dt");
    i0.ɵɵtext(2, "Full name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "dd");
    i0.ɵɵtext(4);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "dt");
    i0.ɵɵtext(6, "Email address");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "dd");
    i0.ɵɵtext(8);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(9, "dt");
    i0.ɵɵtext(10, "Mobile number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "dd");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "dt");
    i0.ɵɵtext(14, "Role");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "dd");
    i0.ɵɵtext(16);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(17, "dt");
    i0.ɵɵtext(18, "User ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "dd");
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(21, "dt");
    i0.ɵɵtext(22, "National ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "dd");
    i0.ɵɵtext(24);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "dt");
    i0.ɵɵtext(26, "County");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "dd");
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "dt");
    i0.ɵɵtext(30, "Sub-county");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "dd");
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "dt");
    i0.ɵɵtext(34, "Constituency");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "dd");
    i0.ɵɵtext(36);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "dt");
    i0.ɵɵtext(38, "Institution ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "dd");
    i0.ɵɵtext(40);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "dt");
    i0.ɵɵtext(42, "Status");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "dd");
    i0.ɵɵtext(44);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(45, "dt");
    i0.ɵɵtext(46, "Created");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(47, "dd");
    i0.ɵɵtext(48);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(49, "dt");
    i0.ɵɵtext(50, "Last updated");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "dd");
    i0.ɵɵtext(52);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(53, "dt");
    i0.ɵɵtext(54, "Deleted");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "dd");
    i0.ɵɵtext(56);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(57, "button", 12);
    i0.ɵɵlistener("click", function UserProfile_Conditional_6_Conditional_1_Template_button_click_57_listener() { i0.ɵɵrestoreView(_r5); const user_r6 = i0.ɵɵnextContext(); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.edit(user_r6)); });
    i0.ɵɵtext(58, "Edit profile");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const user_r6 = i0.ɵɵnextContext();
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.fullName || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.emailId || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.mobileNo || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.role);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.userId);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.nationalId || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.county || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.subCounty || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.constituency || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.institutionId ?? "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.status);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.createdDate || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.updatedAt || "?");
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate(user_r6.deletedAt || "?");
} }
function UserProfile_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵconditionalCreate(0, UserProfile_Conditional_6_Conditional_0_Template, 16, 5, "form")(1, UserProfile_Conditional_6_Conditional_1_Template, 59, 14);
} if (rf & 2) {
    let tmp_2_0;
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional((tmp_2_0 = ctx_r0.draft) ? 0 : 1, tmp_2_0);
} }
function UserProfile_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Loading your profile?");
    i0.ɵɵelementEnd();
} }
function UserProfile_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 13);
    i0.ɵɵlistener("click", function UserProfile_Conditional_8_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r7); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.load()); });
    i0.ɵɵtext(1, "Try again");
    i0.ɵɵelementEnd();
} }
export class UserProfile {
    constructor() {
        this.http = inject(HttpClient);
        this.url = 'http://localhost:5215/api/User/me';
        this.profile = signal(null, ...(ngDevMode ? [{ debugName: "profile" }] : /* istanbul ignore next */ []));
        this.busy = signal(false, ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
        this.error = signal('', ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
        this.saved = signal(false, ...(ngDevMode ? [{ debugName: "saved" }] : /* istanbul ignore next */ []));
        this.draft = null;
        this.load();
    }
    load() {
        this.busy.set(true);
        this.error.set('');
        this.http.get(this.url).subscribe({
            next: profile => {
                this.profile.set(profile);
                this.busy.set(false);
            },
            error: error => this.handleError(error, 'Could not load your profile.'),
        });
    }
    edit(profile) {
        const { fullName, emailId, mobileNo } = profile;
        this.draft = { fullName, emailId, mobileNo };
        this.saved.set(false);
    }
    save(draft) {
        if (this.busy())
            return;
        this.busy.set(true);
        this.error.set('');
        this.http.put(this.url, draft).subscribe({
            next: profile => {
                this.profile.set(profile);
                this.draft = null;
                this.saved.set(true);
                this.busy.set(false);
            },
            error: error => this.handleError(error, 'Could not save your profile. Check your details and try again.'),
        });
    }
    handleError(error, fallback) {
        this.busy.set(false);
        this.error.set(error.status === 401
            ? 'Please log in to access your profile.'
            : error.error?.message || fallback);
    }
    static { this.ɵfac = function UserProfile_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || UserProfile)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: UserProfile, selectors: [["app-user-profile"]], decls: 9, vars: 3, consts: [["profileForm", "ngForm"], [1, "d-flex", "justify-content-end", "align-items-center", "bg-white", "px-3", "py-2"], ["role", "alert", 1, "text-danger"], ["role", "status"], ["type", "button", 1, "btn", "btn-outline-secondary"], [3, "ngSubmit"], ["name", "fullName", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "emailId", "type", "email", "required", "", "email", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "mobileNo", "type", "tel", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "actions"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click", "disabled"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"]], template: function UserProfile_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "header", 1);
            i0.ɵɵelement(1, "app-user-menu");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "h1");
            i0.ɵɵtext(3, "User profile");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(4, UserProfile_Conditional_4_Template, 2, 1, "p", 2);
            i0.ɵɵconditionalCreate(5, UserProfile_Conditional_5_Template, 2, 0, "p", 3);
            i0.ɵɵconditionalCreate(6, UserProfile_Conditional_6_Template, 2, 1)(7, UserProfile_Conditional_7_Template, 2, 0, "p", 3)(8, UserProfile_Conditional_8_Template, 2, 0, "button", 4);
        } if (rf & 2) {
            let tmp_2_0;
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(ctx.error() ? 4 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.saved() ? 5 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional((tmp_2_0 = ctx.profile()) ? 6 : ctx.busy() ? 7 : 8, tmp_2_0);
        } }, dependencies: [UserMenu, FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.EmailValidator, i1.NgModel, i1.NgForm], styles: ["[_nghost-%COMP%] { display: block; max-width: 46rem; margin: 2rem auto; padding: 0 1rem; }\n    dl[_ngcontent-%COMP%] { display: grid; grid-template-columns: minmax(7rem, 1fr) 2fr; gap: .5rem 1rem; }\n    dd[_ngcontent-%COMP%] { margin: 0; overflow-wrap: anywhere; }\n    form[_ngcontent-%COMP%] { display: grid; gap: .8rem; }\n    label[_ngcontent-%COMP%] { display: grid; gap: .25rem; }\n    .actions[_ngcontent-%COMP%] { display: flex; gap: .5rem; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(UserProfile, [{
        type: Component,
        args: [{ selector: 'app-user-profile', imports: [UserMenu, FormsModule], template: "<header class=\"d-flex justify-content-end align-items-center bg-white px-3 py-2\">\r\n  <app-user-menu></app-user-menu>\r\n</header>\r\n<h1>User profile</h1>\r\n@if (error()) {\r\n  <p role=\"alert\" class=\"text-danger\">{{ error() }}</p>\r\n}\r\n@if (saved()) {\r\n  <p role=\"status\">Profile updated.</p>\r\n}\r\n@if (profile(); as user) {\r\n  @if (draft; as details) {\r\n    <form #profileForm=\"ngForm\" (ngSubmit)=\"save(details)\">\r\n      <label>Full name\r\n        <input class=\"form-control\" name=\"fullName\" [(ngModel)]=\"details.fullName\" required>\r\n      </label>\r\n      <label>Email address\r\n        <input class=\"form-control\" name=\"emailId\" type=\"email\" [(ngModel)]=\"details.emailId\" required email>\r\n      </label>\r\n      <label>Mobile number\r\n        <input class=\"form-control\" name=\"mobileNo\" type=\"tel\" [(ngModel)]=\"details.mobileNo\" required>\r\n      </label>\r\n      <div class=\"actions\">\r\n        <button class=\"btn btn-primary\" type=\"submit\" [disabled]=\"profileForm.invalid || busy()\">Save changes</button>\r\n        <button class=\"btn btn-outline-secondary\" type=\"button\" [disabled]=\"busy()\" (click)=\"draft = null; error.set('')\">Cancel</button>\r\n      </div>\r\n    </form>\r\n  } @else {\r\n    <dl>\r\n      <dt>Full name</dt><dd>{{ user.fullName || '?' }}</dd>\r\n      <dt>Email address</dt><dd>{{ user.emailId || '?' }}</dd>\r\n      <dt>Mobile number</dt><dd>{{ user.mobileNo || '?' }}</dd>\r\n      <dt>Role</dt><dd>{{ user.role }}</dd>\r\n      <dt>User ID</dt><dd>{{ user.userId }}</dd>\r\n      <dt>National ID</dt><dd>{{ user.nationalId || '?' }}</dd>\r\n      <dt>County</dt><dd>{{ user.county || '?' }}</dd>\r\n      <dt>Sub-county</dt><dd>{{ user.subCounty || '?' }}</dd>\r\n      <dt>Constituency</dt><dd>{{ user.constituency || '?' }}</dd>\r\n      <dt>Institution ID</dt><dd>{{ user.institutionId ?? '?' }}</dd>\r\n      <dt>Status</dt><dd>{{ user.status }}</dd>\r\n      <dt>Created</dt><dd>{{ user.createdDate || '?' }}</dd>\r\n      <dt>Last updated</dt><dd>{{ user.updatedAt || '?' }}</dd>\r\n      <dt>Deleted</dt><dd>{{ user.deletedAt || '?' }}</dd>\r\n    </dl>\r\n    <button class=\"btn btn-primary\" type=\"button\" (click)=\"edit(user)\">Edit profile</button>\r\n  }\r\n} @else if (busy()) {\r\n  <p role=\"status\">Loading your profile?</p>\r\n} @else {\r\n  <button class=\"btn btn-outline-secondary\" type=\"button\" (click)=\"load()\">Try again</button>\r\n}\r\n", styles: ["\n    :host { display: block; max-width: 46rem; margin: 2rem auto; padding: 0 1rem; }\n    dl { display: grid; grid-template-columns: minmax(7rem, 1fr) 2fr; gap: .5rem 1rem; }\n    dd { margin: 0; overflow-wrap: anywhere; }\n    form { display: grid; gap: .8rem; }\n    label { display: grid; gap: .25rem; }\n    .actions { display: flex; gap: .5rem; }\n  "] }]
    }], () => [], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(UserProfile, { className: "UserProfile", filePath: "app/pages/user-profile/user-profile.ts", lineNumber: 39 }); })();
