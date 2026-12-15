import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, computed, inject, input, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { dashboardPath } from '../../services/dashboard-path';
import * as i0 from "@angular/core";
function UserMenu_Conditional_0_Conditional_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵtext(0);
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵtextInterpolate1(" \u00B7 ", ctx_r2.location(), " ");
} }
function UserMenu_Conditional_0_Conditional_14_Conditional_1_Template(rf, ctx) { if (rf & 1) {
    const _r5 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "a", 17);
    i0.ɵɵlistener("click", function UserMenu_Conditional_0_Conditional_14_Conditional_1_Template_a_click_0_listener() { i0.ɵɵrestoreView(_r5); const ctx_r2 = i0.ɵɵnextContext(3); return i0.ɵɵresetView(ctx_r2.open.set(false)); });
    i0.ɵɵtext(1, "Dashboard");
    i0.ɵɵelementEnd();
} if (rf & 2) {
    i0.ɵɵproperty("routerLink", ctx);
} }
function UserMenu_Conditional_0_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    const _r4 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "nav", 12);
    i0.ɵɵconditionalCreate(1, UserMenu_Conditional_0_Conditional_14_Conditional_1_Template, 2, 1, "a", 13);
    i0.ɵɵelementStart(2, "a", 14);
    i0.ɵɵlistener("click", function UserMenu_Conditional_0_Conditional_14_Template_a_click_2_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.open.set(false)); });
    i0.ɵɵtext(3, "Profile");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "a", 15);
    i0.ɵɵlistener("click", function UserMenu_Conditional_0_Conditional_14_Template_a_click_4_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.open.set(false)); });
    i0.ɵɵtext(5, "Change Password");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "button", 16);
    i0.ɵɵlistener("click", function UserMenu_Conditional_0_Conditional_14_Template_button_click_6_listener() { i0.ɵɵrestoreView(_r4); const ctx_r2 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r2.logout()); });
    i0.ɵɵtext(7, "Logout");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    let tmp_3_0;
    const ctx_r2 = i0.ɵɵnextContext(2);
    i0.ɵɵadvance();
    i0.ɵɵconditional((tmp_3_0 = ctx_r2.dashboard) ? 1 : -1, tmp_3_0);
} }
function UserMenu_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 2);
    i0.ɵɵlistener("keydown.escape", function UserMenu_Conditional_0_Template_div_keydown_escape_0_listener() { i0.ɵɵrestoreView(_r1); const accountButton_r2 = i0.ɵɵreference(2); const ctx_r2 = i0.ɵɵnextContext(); ctx_r2.open.set(false); return i0.ɵɵresetView(accountButton_r2.focus()); });
    i0.ɵɵelementStart(1, "button", 3, 0);
    i0.ɵɵlistener("click", function UserMenu_Conditional_0_Template_button_click_1_listener() { i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.open.update(value => !value)); });
    i0.ɵɵelementStart(3, "span", 4);
    i0.ɵɵelement(4, "i", 5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(5, "span", 6)(6, "span", 7);
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "span", 8);
    i0.ɵɵtext(9);
    i0.ɵɵconditionalCreate(10, UserMenu_Conditional_0_Conditional_10_Template, 1, 1);
    i0.ɵɵelementEnd()();
    i0.ɵɵelement(11, "i", 9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(12, "button", 10);
    i0.ɵɵlistener("click", function UserMenu_Conditional_0_Template_button_click_12_listener() { i0.ɵɵrestoreView(_r1); const ctx_r2 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r2.logout()); });
    i0.ɵɵelement(13, "i", 11);
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(14, UserMenu_Conditional_0_Conditional_14_Template, 8, 1, "nav", 12);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r2 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵattribute("aria-expanded", ctx_r2.open());
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("with-location", ctx_r2.showLocation());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.label());
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(ctx_r2.roleLabel());
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r2.showLocation() && ctx_r2.location() ? 10 : -1);
    i0.ɵɵadvance(4);
    i0.ɵɵconditional(ctx_r2.open() ? 14 : -1);
} }
export class UserMenu {
    constructor() {
        this.router = inject(Router);
        this.http = inject(HttpClient);
        this.element = inject((ElementRef));
        this.showLocation = input(false, ...(ngDevMode ? [{ debugName: "showLocation" }] : /* istanbul ignore next */ []));
        this.location = signal('', ...(ngDevMode ? [{ debugName: "location" }] : /* istanbul ignore next */ []));
        this.open = signal(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
        this.signedIn = !!localStorage.getItem('token'); //The JWT Authentication Token
        this.role = signal(localStorage.getItem('userRole'), ...(ngDevMode ? [{ debugName: "role" }] : /* istanbul ignore next */ [])); //The user role is key because it affects routing after login
        this.label = signal('My account', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.roleLabel = computed(() => {
            const role = this.role();
            return role?.match(/\(([^()]+)\)$/)?.[1] ?? role;
        }, ...(ngDevMode ? [{ debugName: "roleLabel" }] : /* istanbul ignore next */ []));
        this.dashboard = dashboardPath(this.role(), localStorage.getItem('institutionId'));
        if (!this.signedIn)
            return;
        this.http.get('http://localhost:5215/api/User/me').subscribe({
            next: profile => {
                this.label.set(profile.fullName || 'My account');
                this.role.set(profile.role);
                const county = profile.county?.trim();
                const subCounty = profile.subCounty?.trim();
                this.location.set(this.roleLabel() === 'CDE' ? county || '' : [subCounty, county].filter(Boolean).join(', '));
                const schoolUser = ['HOI', 'Teacher', 'IT Officer', 'Deputy Principal'].includes(this.roleLabel() ?? '');
                if (profile.institutionId != null && (this.roleLabel() === 'HOI' || (this.showLocation() && schoolUser))) {
                    this.http.get(`http://localhost:5215/api/BasicEducation/GetSchool/${profile.institutionId}`).subscribe({
                        next: school => {
                            if (!school.institutionName)
                                return;
                            if (this.showLocation())
                                this.location.set(school.institutionName);
                            else
                                this.label.set(school.institutionName);
                        },
                        error: () => { },
                    });
                }
            },
            error: () => { },
        });
    }
    closeOutside(event) {
        if (this.open() && event.target instanceof Node && !this.element.nativeElement.contains(event.target)) {
            this.open.set(false);
        }
    }
    logout() {
        for (const key of ['token', 'userRole', 'userId', 'institutionId', 'user_session']) {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        }
        this.open.set(false);
        this.router.navigateByUrl('/login', { replaceUrl: true });
    }
    static { this.ɵfac = function UserMenu_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || UserMenu)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: UserMenu, selectors: [["app-user-menu"]], hostBindings: function UserMenu_HostBindings(rf, ctx) { if (rf & 1) {
            i0.ɵɵlistener("click", function UserMenu_click_HostBindingHandler($event) { return ctx.closeOutside($event); }, i0.ɵɵresolveDocument);
        } }, inputs: { showLocation: [1, "showLocation"] }, decls: 1, vars: 1, consts: [["accountButton", ""], [1, "account"], [1, "account", 3, "keydown.escape"], ["type", "button", "aria-label", "Account options", 1, "account-button", 3, "click"], ["aria-hidden", "true", 1, "avatar"], [1, "bi", "bi-person-fill"], [1, "account-details"], [1, "account-name"], [1, "account-role"], ["aria-hidden", "true", 1, "bi", "bi-caret-down-fill", "caret"], ["type", "button", "aria-label", "Log out", "title", "Log out", 1, "power", 3, "click"], ["aria-hidden", "true", 1, "bi", "bi-power"], ["aria-label", "Account", 1, "account-options"], [1, "dashboard-link", 3, "routerLink"], ["routerLink", "/user-profile", "routerLinkActive", "active", 3, "click"], ["routerLink", "/change-password", "routerLinkActive", "active", 3, "click"], ["type", "button", 3, "click"], [1, "dashboard-link", 3, "click", "routerLink"]], template: function UserMenu_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵconditionalCreate(0, UserMenu_Conditional_0_Template, 15, 7, "div", 1);
        } if (rf & 2) {
            i0.ɵɵconditional(ctx.signedIn ? 0 : -1);
        } }, dependencies: [RouterLink, RouterLinkActive], styles: [".account[_ngcontent-%COMP%] { position: relative; display: flex; align-items: center; color: #24292f; }\r\n.account-button[_ngcontent-%COMP%], .power[_ngcontent-%COMP%] {\r\n  display: flex;\r\n  align-items: center;\r\n  background: transparent;\r\n  border: 0;\r\n  color: inherit;\r\n  padding: .25rem;\r\n}\r\n.account-button[_ngcontent-%COMP%] { gap: .75rem; text-align: left; }\r\n.avatar[_ngcontent-%COMP%] {\r\n  display: grid;\r\n  place-items: center;\r\n  flex: 0 0 2.625rem;\r\n  height: 2.625rem;\r\n  border-radius: 50%;\r\n  color: #174875;\r\n  background: #f2f4f6;\r\n  font-size: 1.65rem;\r\n}\r\n.account-details[_ngcontent-%COMP%] { display: grid; max-width: min(12rem, 27vw); line-height: 1.4; }\r\n.account-name[_ngcontent-%COMP%], .account-role[_ngcontent-%COMP%] { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\r\n.account-name[_ngcontent-%COMP%] { color: #007dab; text-transform: uppercase; font-weight: 500; }\r\n.account-role[_ngcontent-%COMP%] { color: #62676d; font-size: .875rem; }\r\n.caret[_ngcontent-%COMP%] { font-size: .65rem; }\r\n.power[_ngcontent-%COMP%] { font-size: 1.35rem; padding-inline: .15rem; }\r\n.account-options[_ngcontent-%COMP%] {\r\n  position: absolute;\r\n  z-index: 1100;\r\n  inset: calc(100% + .4rem) 0 auto auto;\r\n  display: grid;\r\n  min-width: 12.25rem;\r\n  padding-block: .4rem;\r\n  border: 1px solid #d5d9dd;\r\n  border-radius: .55rem;\r\n  background: white;\r\n  box-shadow: 0 .4rem 1rem #0002;\r\n}\r\n.account-options[_ngcontent-%COMP%]::before {\r\n  content: '';\r\n  position: absolute;\r\n  right: 1rem;\r\n  top: -.35rem;\r\n  width: .65rem;\r\n  height: .65rem;\r\n  border-left: 1px solid #d5d9dd;\r\n  border-top: 1px solid #d5d9dd;\r\n  background: white;\r\n  transform: rotate(45deg);\r\n}\r\n.account-options[_ngcontent-%COMP%]   :is(a[_ngcontent-%COMP%], button[_ngcontent-%COMP%]) {\r\n  position: relative;\r\n  padding: .35rem 1.5rem;\r\n  color: inherit;\r\n  background: white;\r\n  border: 0;\r\n  text-align: left;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n.account-options[_ngcontent-%COMP%]   [_ngcontent-%COMP%]:is(a, button):hover, .account-options[_ngcontent-%COMP%]   .active[_ngcontent-%COMP%], .account-options[_ngcontent-%COMP%]   .dashboard-link[_ngcontent-%COMP%] {\r\n  background: #f5f6f7;\r\n}\r\n.account-options[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { margin-top: .5rem; border-top: 1px solid #d5d9dd; }\r\n\n.account-details.with-location[_ngcontent-%COMP%] { max-width: min(28rem, calc(100vw - 200px)); }\n.with-location[_ngcontent-%COMP%]   .account-role[_ngcontent-%COMP%] { white-space: normal; overflow-wrap: anywhere; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(UserMenu, [{
        type: Component,
        args: [{ selector: 'app-user-menu', imports: [RouterLink, RouterLinkActive], host: { '(document:click)': 'closeOutside($event)' }, template: "@if (signedIn) {\r\n  <div class=\"account\" (keydown.escape)=\"open.set(false); accountButton.focus()\">\r\n    <button #accountButton type=\"button\" class=\"account-button\" aria-label=\"Account options\"\r\n      [attr.aria-expanded]=\"open()\" (click)=\"open.update(value => !value)\">\r\n      <span class=\"avatar\" aria-hidden=\"true\"><i class=\"bi bi-person-fill\"></i></span>\r\n      <span class=\"account-details\" [class.with-location]=\"showLocation()\">\r\n        <span class=\"account-name\">{{ label() }}</span>\r\n        <span class=\"account-role\">{{ roleLabel() }}@if (showLocation() && location()) { &middot; {{ location() }} }</span>\r\n      </span>\r\n      <i class=\"bi bi-caret-down-fill caret\" aria-hidden=\"true\"></i>\r\n    </button>\r\n    <button type=\"button\" class=\"power\" aria-label=\"Log out\" title=\"Log out\" (click)=\"logout()\">\r\n      <i class=\"bi bi-power\" aria-hidden=\"true\"></i>\r\n    </button>\r\n    @if (open()) {\r\n      <nav class=\"account-options\" aria-label=\"Account\">\r\n        @if (dashboard; as path) {\r\n          <a [routerLink]=\"path\" (click)=\"open.set(false)\" class=\"dashboard-link\">Dashboard</a>\r\n        }\r\n        <a routerLink=\"/user-profile\" routerLinkActive=\"active\" (click)=\"open.set(false)\">Profile</a>\r\n        <a routerLink=\"/change-password\" routerLinkActive=\"active\" (click)=\"open.set(false)\">Change Password</a>\r\n        <button type=\"button\" (click)=\"logout()\">Logout</button>\r\n      </nav>\r\n    }\r\n  </div>\r\n}\r\n", styles: [".account { position: relative; display: flex; align-items: center; color: #24292f; }\r\n.account-button, .power {\r\n  display: flex;\r\n  align-items: center;\r\n  background: transparent;\r\n  border: 0;\r\n  color: inherit;\r\n  padding: .25rem;\r\n}\r\n.account-button { gap: .75rem; text-align: left; }\r\n.avatar {\r\n  display: grid;\r\n  place-items: center;\r\n  flex: 0 0 2.625rem;\r\n  height: 2.625rem;\r\n  border-radius: 50%;\r\n  color: #174875;\r\n  background: #f2f4f6;\r\n  font-size: 1.65rem;\r\n}\r\n.account-details { display: grid; max-width: min(12rem, 27vw); line-height: 1.4; }\r\n.account-name, .account-role { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\r\n.account-name { color: #007dab; text-transform: uppercase; font-weight: 500; }\r\n.account-role { color: #62676d; font-size: .875rem; }\r\n.caret { font-size: .65rem; }\r\n.power { font-size: 1.35rem; padding-inline: .15rem; }\r\n.account-options {\r\n  position: absolute;\r\n  z-index: 1100;\r\n  inset: calc(100% + .4rem) 0 auto auto;\r\n  display: grid;\r\n  min-width: 12.25rem;\r\n  padding-block: .4rem;\r\n  border: 1px solid #d5d9dd;\r\n  border-radius: .55rem;\r\n  background: white;\r\n  box-shadow: 0 .4rem 1rem #0002;\r\n}\r\n.account-options::before {\r\n  content: '';\r\n  position: absolute;\r\n  right: 1rem;\r\n  top: -.35rem;\r\n  width: .65rem;\r\n  height: .65rem;\r\n  border-left: 1px solid #d5d9dd;\r\n  border-top: 1px solid #d5d9dd;\r\n  background: white;\r\n  transform: rotate(45deg);\r\n}\r\n.account-options :is(a, button) {\r\n  position: relative;\r\n  padding: .35rem 1.5rem;\r\n  color: inherit;\r\n  background: white;\r\n  border: 0;\r\n  text-align: left;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n.account-options :is(a, button):hover, .account-options .active, .account-options .dashboard-link {\r\n  background: #f5f6f7;\r\n}\r\n.account-options button { margin-top: .5rem; border-top: 1px solid #d5d9dd; }\r\n\n.account-details.with-location { max-width: min(28rem, calc(100vw - 200px)); }\n.with-location .account-role { white-space: normal; overflow-wrap: anywhere; }\n"] }]
    }], () => [], { showLocation: [{ type: i0.Input, args: [{ isSignal: true, alias: "showLocation", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(UserMenu, { className: "UserMenu", filePath: "app/components/user-menu/user-menu.ts", lineNumber: 21 }); })();
