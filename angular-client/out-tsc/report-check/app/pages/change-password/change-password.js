import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserMenu } from '../../components/user-menu/user-menu';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
function ChangePassword_Conditional_5_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 2);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r1.error());
} }
function ChangePassword_Conditional_6_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 3);
    i0.ɵɵtext(1, "Password changed successfully.");
    i0.ɵɵelementEnd();
} }
export class ChangePassword {
    constructor() {
        this.http = inject(HttpClient);
        this.busy = signal(false, ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
        this.error = signal('', ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
        this.saved = signal(false, ...(ngDevMode ? [{ debugName: "saved" }] : /* istanbul ignore next */ []));
        this.currentPassword = '';
        this.newPassword = '';
        this.confirmation = '';
    }
    save(form) {
        if (form.invalid || this.busy())
            return;
        this.saved.set(false);
        this.error.set('');
        if (this.newPassword !== this.confirmation) {
            this.error.set('The new passwords do not match.');
            return;
        }
        this.busy.set(true);
        this.http.put('http://localhost:5215/api/User/me/password', {
            currentPassword: this.currentPassword,
            newPassword: this.newPassword,
        }).subscribe({
            next: () => {
                form.resetForm({ currentPassword: '', newPassword: '', confirmation: '' });
                this.saved.set(true);
                this.busy.set(false);
            },
            error: (error) => {
                this.error.set(error.status === 401
                    ? 'Please log in to change your password.'
                    : error.error?.message || 'Could not change your password. Try again.');
                this.busy.set(false);
            },
        });
    }
    static { this.ɵfac = function ChangePassword_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ChangePassword)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ChangePassword, selectors: [["app-change-password"]], decls: 22, vars: 7, consts: [["passwordForm", "ngForm"], [1, "d-flex", "justify-content-end", "align-items-center", "bg-white", "px-3", "py-2"], ["role", "alert", 1, "text-danger"], ["role", "status", 1, "text-success"], [3, "ngSubmit"], ["type", "password", "name", "currentPassword", "autocomplete", "current-password", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "newPassword", "autocomplete", "new-password", "required", "", "minlength", "8", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "password", "name", "confirmation", "autocomplete", "new-password", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"]], template: function ChangePassword_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "header", 1);
            i0.ɵɵelement(1, "app-user-menu");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "main")(3, "h1");
            i0.ɵɵtext(4, "Change Password");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(5, ChangePassword_Conditional_5_Template, 2, 1, "p", 2);
            i0.ɵɵconditionalCreate(6, ChangePassword_Conditional_6_Template, 2, 0, "p", 3);
            i0.ɵɵelementStart(7, "form", 4, 0);
            i0.ɵɵlistener("ngSubmit", function ChangePassword_Template_form_ngSubmit_7_listener() { i0.ɵɵrestoreView(_r1); const passwordForm_r3 = i0.ɵɵreference(8); return i0.ɵɵresetView(ctx.save(passwordForm_r3)); });
            i0.ɵɵelementStart(9, "label");
            i0.ɵɵtext(10, "Current password ");
            i0.ɵɵelementStart(11, "input", 5);
            i0.ɵɵtwoWayListener("ngModelChange", function ChangePassword_Template_input_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.currentPassword, $event) || (ctx.currentPassword = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(12, "label");
            i0.ɵɵtext(13, "New password ");
            i0.ɵɵelementStart(14, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function ChangePassword_Template_input_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.newPassword, $event) || (ctx.newPassword = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(15, "small");
            i0.ɵɵtext(16, "Use at least 8 characters.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "label");
            i0.ɵɵtext(18, "Confirm new password ");
            i0.ɵɵelementStart(19, "input", 7);
            i0.ɵɵtwoWayListener("ngModelChange", function ChangePassword_Template_input_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.confirmation, $event) || (ctx.confirmation = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "button", 8);
            i0.ɵɵtext(21);
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            const passwordForm_r3 = i0.ɵɵreference(8);
            i0.ɵɵadvance(5);
            i0.ɵɵconditional(ctx.error() ? 5 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.saved() ? 6 : -1);
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.currentPassword);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.newPassword);
            i0.ɵɵadvance(5);
            i0.ɵɵtwoWayProperty("ngModel", ctx.confirmation);
            i0.ɵɵadvance();
            i0.ɵɵproperty("disabled", passwordForm_r3.invalid || ctx.busy());
            i0.ɵɵadvance();
            i0.ɵɵtextInterpolate1(" ", ctx.busy() ? "Saving?" : "Change password", " ");
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinLengthValidator, i1.NgModel, i1.NgForm, UserMenu], styles: ["main[_ngcontent-%COMP%] { max-width: 30rem; margin: 2rem auto; padding: 0 1rem; }\n    form[_ngcontent-%COMP%], label[_ngcontent-%COMP%] { display: grid; gap: .5rem; }\n    form[_ngcontent-%COMP%] { gap: 1rem; }\n    form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { justify-self: start; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ChangePassword, [{
        type: Component,
        args: [{ selector: 'app-change-password', imports: [FormsModule, UserMenu], template: "<header class=\"d-flex justify-content-end align-items-center bg-white px-3 py-2\">\r\n  <app-user-menu></app-user-menu>\r\n</header>\r\n<main>\r\n  <h1>Change Password</h1>\r\n  @if (error()) {\r\n    <p class=\"text-danger\" role=\"alert\">{{ error() }}</p>\r\n  }\r\n  @if (saved()) {\r\n    <p class=\"text-success\" role=\"status\">Password changed successfully.</p>\r\n  }\r\n  <form #passwordForm=\"ngForm\" (ngSubmit)=\"save(passwordForm)\">\r\n    <label>Current password\r\n      <input class=\"form-control\" type=\"password\" name=\"currentPassword\" autocomplete=\"current-password\"\r\n        [(ngModel)]=\"currentPassword\" required>\r\n    </label>\r\n    <label>New password\r\n      <input class=\"form-control\" type=\"password\" name=\"newPassword\" autocomplete=\"new-password\"\r\n        [(ngModel)]=\"newPassword\" required minlength=\"8\">\r\n      <small>Use at least 8 characters.</small>\r\n    </label>\r\n    <label>Confirm new password\r\n      <input class=\"form-control\" type=\"password\" name=\"confirmation\" autocomplete=\"new-password\"\r\n        [(ngModel)]=\"confirmation\" required>\r\n    </label>\r\n    <button class=\"btn btn-primary\" type=\"submit\" [disabled]=\"passwordForm.invalid || busy()\">\r\n      {{ busy() ? 'Saving?' : 'Change password' }}\r\n    </button>\r\n  </form>\r\n</main>\r\n", styles: ["\n    main { max-width: 30rem; margin: 2rem auto; padding: 0 1rem; }\n    form, label { display: grid; gap: .5rem; }\n    form { gap: 1rem; }\n    form button { justify-self: start; }\n  "] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ChangePassword, { className: "ChangePassword", filePath: "app/pages/change-password/change-password.ts", lineNumber: 17 }); })();
