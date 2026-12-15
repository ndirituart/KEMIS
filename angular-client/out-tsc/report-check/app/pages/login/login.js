import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
function Login_span_46_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵtext(1, "Login");
    i0.ɵɵelementEnd();
} }
function Login_span_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "span");
    i0.ɵɵelement(1, "i", 32);
    i0.ɵɵtext(2, " Logging in...");
    i0.ɵɵelementEnd();
} }
export class Login {
    constructor() {
        this.notification = inject(NotificationService);
        this.router = inject(Router);
        this.http = inject(HttpClient);
        this.apiUrl = 'http://localhost:5215/api/User';
        this.isLoading = false;
        this.showLoginPasswordText = false;
        this.loginModel = {
            emailId: '',
            password: '',
            rememberMe: false,
        };
    }
    toggleLoginPasswordVisibility() {
        this.showLoginPasswordText = !this.showLoginPasswordText;
    }
    onLogin() {
        if (!this.loginModel.emailId || !this.loginModel.password) {
            this.notification.showError('Please enter email and password.');
            return;
        }
        this.isLoading = true;
        this.notification.showLoading('Logging in...');
        this.http.post(`${this.apiUrl}/Login`, this.loginModel).subscribe({
            next: (res) => {
                this.isLoading = false;
                localStorage.setItem('token', res.token);
                localStorage.setItem('userRole', res.role);
                localStorage.setItem('userId', res.userId.toString());
                if (res.institutionId) {
                    localStorage.setItem('institutionId', res.institutionId.toString());
                }
                this.notification.showSuccess('Login successful!');
                // Route based on Role
                const role = res.role?.trim();
                if (role === 'Admin')
                    this.router.navigate(['/super-admin']);
                else if (role === 'Head of Institution (HOI)')
                    this.router.navigate(['/hoi']);
                else if (role === 'County Director of Education (CDE)')
                    this.router.navigate(['/county-education']);
                else if (role === 'Sub-County Director of Education (SCDE)')
                    this.router.navigate(['/scde']);
                else if (role === 'Sub-County Quality Assurance and Standards Officer (SCQASO)')
                    this.router.navigate(['/sub-county-quality-assurance']);
                else
                    this.router.navigate(['/school-dashboard']);
            },
            error: (err) => {
                this.isLoading = false;
                this.notification.showError(err.error?.message || 'Invalid credentials.');
            },
        });
    }
    static { this.ɵfac = function Login_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Login)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Login, selectors: [["app-login"]], decls: 55, vars: 9, consts: [[1, "login-container"], [1, "left-panel"], [1, "brand-section"], [1, "crest"], ["src", "assets/ministry-logo.png", "alt", "Kenya coat of arms"], [1, "footer-text"], [1, "right-panel"], ["routerLink", "/", 1, "back-home-btn"], [1, "bi", "bi-chevron-left"], [1, "login-card"], [1, "card-header"], [3, "ngSubmit"], [1, "form-group"], ["for", "emailId"], [1, "input-wrapper"], [1, "bi", "bi-envelope-fill", "input-icon"], ["type", "email", "id", "emailId", "autocomplete", "username", "name", "emailId", "placeholder", "Enter your email", "required", "", 3, "ngModelChange", "ngModel"], ["for", "password"], [1, "bi", "bi-lock", "input-icon"], ["id", "password", "autocomplete", "current-password", "name", "password", "placeholder", "Enter your password", "required", "", 3, "ngModelChange", "type", "ngModel"], ["type", "button", 1, "password-toggle", 3, "click"], [1, "bi", 3, "ngClass"], [1, "form-options"], [1, "remember-me"], ["type", "checkbox", "name", "rememberMe", 3, "ngModelChange", "ngModel"], ["routerLink", "#", 1, "forgot-link"], ["type", "submit", 1, "login-btn", 3, "disabled"], [4, "ngIf"], [1, "card-footer"], ["routerLink", "/institution-onboarding", 1, "sign-up-link"], [1, "support-text"], ["routerLink", "#"], [1, "bi", "bi-arrow-repeat", "spin"]], template: function Login_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3);
            i0.ɵɵelement(4, "img", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "h1");
            i0.ɵɵtext(6, "Welcome Back");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(7, "p");
            i0.ɵɵtext(8, "Access your education management portal to streamline learning and administrative processes.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "div", 5)(10, "p");
            i0.ɵɵtext(11, "Ministry of Education");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(12, "p");
            i0.ɵɵtext(13, "Republic of Kenya");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(14, "div", 6)(15, "button", 7);
            i0.ɵɵelement(16, "i", 8);
            i0.ɵɵtext(17, " Back to Home ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(18, "div", 9)(19, "div", 10)(20, "h2");
            i0.ɵɵtext(21, "Login");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "p");
            i0.ɵɵtext(23, "Enter your credentials to continue");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(24, "form", 11);
            i0.ɵɵlistener("ngSubmit", function Login_Template_form_ngSubmit_24_listener() { return ctx.onLogin(); });
            i0.ɵɵelementStart(25, "div", 12)(26, "label", 13);
            i0.ɵɵtext(27, "Email ID");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(28, "div", 14);
            i0.ɵɵelement(29, "i", 15);
            i0.ɵɵelementStart(30, "input", 16);
            i0.ɵɵtwoWayListener("ngModelChange", function Login_Template_input_ngModelChange_30_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.loginModel.emailId, $event) || (ctx.loginModel.emailId = $event); return $event; });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(31, "div", 12)(32, "label", 17);
            i0.ɵɵtext(33, "Password");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(34, "div", 14);
            i0.ɵɵelement(35, "i", 18);
            i0.ɵɵelementStart(36, "input", 19);
            i0.ɵɵtwoWayListener("ngModelChange", function Login_Template_input_ngModelChange_36_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.loginModel.password, $event) || (ctx.loginModel.password = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(37, "button", 20);
            i0.ɵɵlistener("click", function Login_Template_button_click_37_listener() { return ctx.toggleLoginPasswordVisibility(); });
            i0.ɵɵelement(38, "i", 21);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(39, "div", 22)(40, "label", 23)(41, "input", 24);
            i0.ɵɵtwoWayListener("ngModelChange", function Login_Template_input_ngModelChange_41_listener($event) { i0.ɵɵtwoWayBindingSet(ctx.loginModel.rememberMe, $event) || (ctx.loginModel.rememberMe = $event); return $event; });
            i0.ɵɵelementEnd();
            i0.ɵɵtext(42, " Remember me ");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(43, "a", 25);
            i0.ɵɵtext(44, "Forgot password?");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(45, "button", 26);
            i0.ɵɵtemplate(46, Login_span_46_Template, 2, 0, "span", 27)(47, Login_span_47_Template, 3, 0, "span", 27);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "div", 28)(49, "a", 29);
            i0.ɵɵtext(50, "Institution Onboarding");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "p", 30);
            i0.ɵɵtext(52, "Need help? ");
            i0.ɵɵelementStart(53, "a", 31);
            i0.ɵɵtext(54, "Contact Support");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(30);
            i0.ɵɵtwoWayProperty("ngModel", ctx.loginModel.emailId);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("type", ctx.showLoginPasswordText ? "text" : "password");
            i0.ɵɵtwoWayProperty("ngModel", ctx.loginModel.password);
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", ctx.showLoginPasswordText ? "Hide password" : "Show password");
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngClass", ctx.showLoginPasswordText ? "bi-eye-slash" : "bi-eye");
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.loginModel.rememberMe);
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("disabled", ctx.isLoading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", !ctx.isLoading);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.isLoading);
        } }, dependencies: [CommonModule, i1.NgClass, i1.NgIf, FormsModule, i2.ɵNgNoValidate, i2.DefaultValueAccessor, i2.CheckboxControlValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.NgModel, i2.NgForm, RouterLink], styles: [".login-container[_ngcontent-%COMP%] {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  min-height: 100vh;\n  min-height: 100dvh;\n  color: #10192b;\n  font: 12px/1.45 \"Century Gothic\", \"Segoe UI\", sans-serif;\n}\n\n.left-panel[_ngcontent-%COMP%], .right-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 86px 16px 24px;\n}\n\n.left-panel[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #eff9ff, #e1f3ff);\n  text-align: center;\n  gap: 48px;\n  padding-top: 72px;\n}\n\n.crest[_ngcontent-%COMP%] {\n  width: 104px;\n  height: 92px;\n  overflow: hidden;\n  margin: 0 auto 18px;\n  mix-blend-mode: multiply;\n}\n\n.crest[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 500px;\n  max-width: none;\n  transform: translate(-186px, -90px);\n}\n\nh1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%], p[_ngcontent-%COMP%] { margin: 0; }\nh1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%] { font-size: 20px; line-height: 1.25; font-weight: 600; }\n.brand-section[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { max-width: 230px; margin-top: 12px; }\n.footer-text[_ngcontent-%COMP%] { color: #475569; }\n.footer-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]    + p[_ngcontent-%COMP%] { margin-top: 4px; font-size: 11px; color: #64748b; }\n\n.right-panel[_ngcontent-%COMP%] {\n  background: #bad6e6 url('/assets/login.png') center / cover no-repeat;\n}\n\nbutton[_ngcontent-%COMP%], input[_ngcontent-%COMP%] { font: inherit; }\nbutton[_ngcontent-%COMP%] { cursor: pointer; border: 0; }\n\n.back-home-btn[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 8%;\n  left: 7%;\n  padding: 8px;\n  background: white;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  box-shadow: 0 3px 6px #10203520;\n  font-size: 10px;\n}\n\n.login-card[_ngcontent-%COMP%] {\n  width: min(100%, 345px);\n  padding: 19px;\n  background: rgb(255 255 255 / 96%);\n  backdrop-filter: blur(10px);\n  border-radius: 6px;\n  box-shadow: 0 6px 18px #10203530;\n  font-size: 11px;\n}\n\n.card-header[_ngcontent-%COMP%], .card-footer[_ngcontent-%COMP%] { text-align: center; }\n.card-header[_ngcontent-%COMP%] { margin-bottom: 30px; }\n.card-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin-top: 5px; font-size: 12px; }\n.form-group[_ngcontent-%COMP%], .form-options[_ngcontent-%COMP%] { margin-bottom: 16px; }\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display: block; margin-bottom: 6px; font-weight: 500; }\n\n.input-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  background: white;\n  border: 1px solid #d5d9df;\n  height: 37px;\n}\n\n.input-wrapper[_ngcontent-%COMP%]:focus-within { outline: 2px solid #008fc4; }\n.input-icon[_ngcontent-%COMP%], .password-toggle[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  flex: 0 0 32px;\n  background: white;\n  color: #818b9b;\n  font-size: 13px;\n}\n\n.input-wrapper[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n  padding: 0 9px;\n  border: none;\n  background: #e9f1ff;\n  outline: none;\n}\n\n.password-toggle[_ngcontent-%COMP%] { border-left: 1px solid #d5d9df; }\n.form-options[_ngcontent-%COMP%], .remember-me[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.form-options[_ngcontent-%COMP%] { justify-content: space-between; }\n.remember-me[_ngcontent-%COMP%] { cursor: pointer; }\n.remember-me[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { margin: 0; width: 11px; height: 11px; }\na[_ngcontent-%COMP%] { color: #008bbc; text-decoration: none; font-weight: 600; }\na[_ngcontent-%COMP%]:hover { text-decoration: underline; }\n\n.login-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 37px;\n  background: #00afe6;\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 4px 8px #1020351a;\n}\n\n.login-btn[_ngcontent-%COMP%]:hover { background: #008bbc; }\n.login-btn[_ngcontent-%COMP%]:disabled { opacity: .7; cursor: wait; }\n.card-footer[_ngcontent-%COMP%] { margin-top: 18px; border-top: 1px solid #e5e8ec; padding-top: 13px; }\n.support-text[_ngcontent-%COMP%] { margin-top: 11px; }\n.spin[_ngcontent-%COMP%] { display: inline-block; animation: _ngcontent-%COMP%_spin 1s linear infinite; }\n@keyframes _ngcontent-%COMP%_spin { to { transform: rotate(360deg); } }\n\n@media (max-width: 760px) {\n  .login-container[_ngcontent-%COMP%] { grid-template-columns: 1fr; }\n  .left-panel[_ngcontent-%COMP%] { display: none; }\n  .back-home-btn[_ngcontent-%COMP%] { top: 20px; left: 16px; }\n  .login-card[_ngcontent-%COMP%] { font-size: 13px; }\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Login, [{
        type: Component,
        args: [{ selector: 'app-login', standalone: true, imports: [CommonModule, FormsModule, RouterLink], template: "<div class=\"login-container\">\n\n  <!-- LEFT PANEL: Welcome & Branding -->\n  <div class=\"left-panel\">\n    <div class=\"brand-section\">\n      <div class=\"crest\"><img src=\"assets/ministry-logo.png\" alt=\"Kenya coat of arms\" /></div>\n      <h1>Welcome Back</h1>\n      <p>Access your education management portal to streamline learning and administrative processes.</p>\n    </div>\n\n    <div class=\"footer-text\">\n      <p>Ministry of Education</p>\n      <p>Republic of Kenya</p>\n    </div>\n  </div>\n\n  <!-- RIGHT PANEL: Background Image & Login Card -->\n  <div class=\"right-panel\">\n    <button class=\"back-home-btn\" routerLink=\"/\">\n      <i class=\"bi bi-chevron-left\"></i> Back to Home\n    </button>\n\n    <div class=\"login-card\">\n      <div class=\"card-header\">\n        <h2>Login</h2>\n        <p>Enter your credentials to continue</p>\n      </div>\n\n      <form (ngSubmit)=\"onLogin()\">\n        <!-- Email Input -->\n        <div class=\"form-group\">\n          <label for=\"emailId\">Email ID</label>\n          <div class=\"input-wrapper\">\n            <i class=\"bi bi-envelope-fill input-icon\"></i>\n            <input type=\"email\" id=\"emailId\" autocomplete=\"username\" name=\"emailId\" [(ngModel)]=\"loginModel.emailId\" placeholder=\"Enter your email\" required />\n          </div>\n        </div>\n\n        <!-- Password Input -->\n        <div class=\"form-group\">\n          <label for=\"password\">Password</label>\n          <div class=\"input-wrapper\">\n            <i class=\"bi bi-lock input-icon\"></i>\n            <input [type]=\"showLoginPasswordText ? 'text' : 'password'\" id=\"password\" autocomplete=\"current-password\" name=\"password\" [(ngModel)]=\"loginModel.password\" placeholder=\"Enter your password\" required />\n            <button type=\"button\" class=\"password-toggle\" [attr.aria-label]=\"showLoginPasswordText ? 'Hide password' : 'Show password'\" (click)=\"toggleLoginPasswordVisibility()\">\n              <i class=\"bi\" [ngClass]=\"showLoginPasswordText ? 'bi-eye-slash' : 'bi-eye'\"></i>\n            </button>\n          </div>\n        </div>\n\n        <!-- Remember Me & Forgot Password -->\n        <div class=\"form-options\">\n          <label class=\"remember-me\">\n            <input type=\"checkbox\" name=\"rememberMe\" [(ngModel)]=\"loginModel.rememberMe\" /> Remember me\n          </label>\n          <a routerLink=\"#\" class=\"forgot-link\">Forgot password?</a>\n        </div>\n\n        <!-- Login Button -->\n        <button type=\"submit\" class=\"login-btn\" [disabled]=\"isLoading\">\n          <span *ngIf=\"!isLoading\">Login</span>\n          <span *ngIf=\"isLoading\"><i class=\"bi bi-arrow-repeat spin\"></i> Logging in...</span>\n        </button>\n      </form>\n\n      <div class=\"card-footer\">\n        <a routerLink=\"/institution-onboarding\" class=\"sign-up-link\">Institution Onboarding</a>\n        <p class=\"support-text\">Need help? <a routerLink=\"#\">Contact Support</a></p>\n      </div>\n    </div>\n  </div>\n\n</div>\n\n", styles: [".login-container {\n  position: relative;\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  min-height: 100vh;\n  min-height: 100dvh;\n  color: #10192b;\n  font: 12px/1.45 \"Century Gothic\", \"Segoe UI\", sans-serif;\n}\n\n.left-panel, .right-panel {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 86px 16px 24px;\n}\n\n.left-panel {\n  background: linear-gradient(135deg, #eff9ff, #e1f3ff);\n  text-align: center;\n  gap: 48px;\n  padding-top: 72px;\n}\n\n.crest {\n  width: 104px;\n  height: 92px;\n  overflow: hidden;\n  margin: 0 auto 18px;\n  mix-blend-mode: multiply;\n}\n\n.crest img {\n  width: 500px;\n  max-width: none;\n  transform: translate(-186px, -90px);\n}\n\nh1, h2, p { margin: 0; }\nh1, h2 { font-size: 20px; line-height: 1.25; font-weight: 600; }\n.brand-section p { max-width: 230px; margin-top: 12px; }\n.footer-text { color: #475569; }\n.footer-text p + p { margin-top: 4px; font-size: 11px; color: #64748b; }\n\n.right-panel {\n  background: #bad6e6 url('/assets/login.png') center / cover no-repeat;\n}\n\nbutton, input { font: inherit; }\nbutton { cursor: pointer; border: 0; }\n\n.back-home-btn {\n  position: absolute;\n  top: 8%;\n  left: 7%;\n  padding: 8px;\n  background: white;\n  border: 1px solid #ddd;\n  border-radius: 6px;\n  box-shadow: 0 3px 6px #10203520;\n  font-size: 10px;\n}\n\n.login-card {\n  width: min(100%, 345px);\n  padding: 19px;\n  background: rgb(255 255 255 / 96%);\n  backdrop-filter: blur(10px);\n  border-radius: 6px;\n  box-shadow: 0 6px 18px #10203530;\n  font-size: 11px;\n}\n\n.card-header, .card-footer { text-align: center; }\n.card-header { margin-bottom: 30px; }\n.card-header p { margin-top: 5px; font-size: 12px; }\n.form-group, .form-options { margin-bottom: 16px; }\n.form-group label { display: block; margin-bottom: 6px; font-weight: 500; }\n\n.input-wrapper {\n  display: flex;\n  background: white;\n  border: 1px solid #d5d9df;\n  height: 37px;\n}\n\n.input-wrapper:focus-within { outline: 2px solid #008fc4; }\n.input-icon, .password-toggle {\n  display: grid;\n  place-items: center;\n  flex: 0 0 32px;\n  background: white;\n  color: #818b9b;\n  font-size: 13px;\n}\n\n.input-wrapper input {\n  flex: 1;\n  min-width: 0;\n  padding: 0 9px;\n  border: none;\n  background: #e9f1ff;\n  outline: none;\n}\n\n.password-toggle { border-left: 1px solid #d5d9df; }\n.form-options, .remember-me {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n\n.form-options { justify-content: space-between; }\n.remember-me { cursor: pointer; }\n.remember-me input { margin: 0; width: 11px; height: 11px; }\na { color: #008bbc; text-decoration: none; font-weight: 600; }\na:hover { text-decoration: underline; }\n\n.login-btn {\n  width: 100%;\n  height: 37px;\n  background: #00afe6;\n  color: white;\n  font-weight: 600;\n  box-shadow: 0 4px 8px #1020351a;\n}\n\n.login-btn:hover { background: #008bbc; }\n.login-btn:disabled { opacity: .7; cursor: wait; }\n.card-footer { margin-top: 18px; border-top: 1px solid #e5e8ec; padding-top: 13px; }\n.support-text { margin-top: 11px; }\n.spin { display: inline-block; animation: spin 1s linear infinite; }\n@keyframes spin { to { transform: rotate(360deg); } }\n\n@media (max-width: 760px) {\n  .login-container { grid-template-columns: 1fr; }\n  .left-panel { display: none; }\n  .back-home-btn { top: 20px; left: 16px; }\n  .login-card { font-size: 13px; }\n}\r\n\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Login, { className: "Login", filePath: "app/pages/login/login.ts", lineNumber: 15 }); })();
