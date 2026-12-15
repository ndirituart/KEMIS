import { dashboardPath } from '../../services/dashboard-path';
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/forms";
const _forTrack0 = ($index, $item) => $item.code;
function SignUp_For_33_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const role_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", role_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(role_r3);
} }
function SignUp_For_40_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r4.county);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r4.county);
} }
function SignUp_For_47_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 11);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const area_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", area_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(area_r5);
} }
export class SignUp {
    constructor() {
        this.notification = inject(NotificationService);
        this.router = inject(Router);
        this.http = inject(HttpClient);
        this.apiUrl = 'http://localhost:5215/api/User';
        this.dashboard = dashboardPath(localStorage.getItem('userRole'), localStorage.getItem('institutionId')) ?? '/login';
        this.roles = [
            'Sub-County Director of Education (SCDE)',
            'Sub-County Quality Assurance and Standards Officer (SCQASO)',
            'IT Officer',
            'Teacher',
            'Deputy Principal',
        ];
        this.saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
        this.showPassword = false;
        this.showConfirmation = false;
        this.registerModel = {
            fullName: '',
            emailId: '',
            password: '',
            confirmPassword: '',
            mobileNo: '',
            role: '',
            nationalId: '',
            county: '',
            subCounty: '',
            constituency: '',
        };
        this.countiesData = [
            {
                county: "Baringo",
                capital: "Kabarnet",
                code: 30,
                subCounty: [
                    "Baringo central",
                    "Baringo north",
                    "Baringo south",
                    "Eldama ravine",
                    "Mogotio",
                    "Tiaty"
                ]
            },
            {
                county: "Bomet",
                capital: "Bomet",
                code: 36,
                subCounty: [
                    "Bomet central",
                    "Bomet east",
                    "Chepalungu",
                    "Konoin",
                    "Sotik"
                ]
            },
            {
                county: "Bungoma",
                capital: "Bungoma",
                code: 39,
                subCounty: [
                    "Bumula",
                    "Kabuchai",
                    "Kanduyi",
                    "Kimilil",
                    "Mt Elgon",
                    "Sirisia",
                    "Tongaren",
                    "Webuye east",
                    "Webuye west"
                ]
            },
            {
                county: "Busia",
                capital: "Busia",
                code: 40,
                subCounty: [
                    "Budalangi",
                    "Butula",
                    "Funyula",
                    "Nambele",
                    "Teso North",
                    "Teso South"
                ]
            },
            {
                county: "Elgeyo-Marakwet",
                capital: "Iten",
                code: 28,
                subCounty: [
                    "Keiyo north",
                    "Keiyo south",
                    "Marakwet east",
                    "Marakwet west"
                ]
            },
            {
                county: "Embu",
                capital: "Embu",
                code: 14,
                subCounty: [
                    "Manyatta",
                    "Mbeere north",
                    "Mbeere south",
                    "Runyenjes"
                ]
            },
            {
                county: "Garissa",
                capital: "Garissa",
                code: 7,
                subCounty: [
                    "Daadab",
                    "Fafi",
                    "Garissa",
                    "Hulugho",
                    "Ijara",
                    "Lagdera balambala"
                ]
            },
            {
                county: "Homa Bay",
                capital: "Homa Bay",
                code: 43,
                subCounty: [
                    "Homabay town",
                    "Kabondo",
                    "Karachwonyo",
                    "Kasipul",
                    "Mbita",
                    "Ndhiwa",
                    "Rangwe",
                    "Suba"
                ]
            },
            {
                county: "Isiolo",
                capital: "Isiolo",
                code: 11,
                subCounty: [
                    "Isiolo",
                    "Garba tula",
                    "Merit"
                ]
            },
            {
                county: "Kajiado",
                code: 34,
                subCounty: [
                    "Isinya",
                    "Kajiado Central",
                    "Kajiado North",
                    "Loitokitok",
                    "Mashuuru"
                ]
            },
            {
                county: "Kakamega",
                capital: "Kakamega",
                code: 37,
                subCounty: [
                    "Butere",
                    "Kakamega central",
                    "Kakamega east",
                    "Kakamega north",
                    "Kakamega south",
                    "Khwisero",
                    "Lugari",
                    "Lukuyani",
                    "Lurambi",
                    "Matete",
                    "Mumias",
                    "Mutungu",
                    "Navakholo"
                ]
            },
            {
                county: "Kericho",
                capital: "Kericho",
                code: 35,
                subCounty: [
                    "Ainamoi",
                    "Belgut",
                    "Bureti",
                    "Kipkelion east",
                    "Kipkelion west",
                    "Soin sigowet"
                ]
            },
            {
                county: "Kiambu",
                capital: "Kiambu",
                code: 22,
                subCounty: [
                    "Gatundu north",
                    "Gatundu south",
                    "Githunguri",
                    "Juja",
                    "Kabete",
                    "Kiambaa",
                    "Kiambu",
                    "Kikuyu",
                    "Limuru",
                    "Ruiru",
                    "Thika town",
                    "lari"
                ]
            },
            {
                county: "Kilifi",
                capital: "Kilifi",
                code: 3,
                subCounty: [
                    "Genzw",
                    "Kaloleni",
                    "Kilifi north",
                    "Kilifi south",
                    "Magarini",
                    "Malindi",
                    "Rabai"
                ]
            },
            {
                county: "Kirinyaga",
                capital: "Kerugoya/Kutus",
                code: 20,
                subCounty: [
                    "Kirinyaga central",
                    "Kirinyaga east",
                    "Kirinyaga west",
                    "Mwea east",
                    "Mwea west"
                ]
            },
            {
                county: "Kisii",
                capital: "Kisii",
                code: 45,
                subCounty: [
                    'Etago',
                    'Gucha',
                    'Gucha South',
                    'Kenyenya',
                    'Kisii Central',
                    'Kisii South ',
                    'Kitutu Central',
                    'Marani',
                    'Masaba South',
                    'Nyamache',
                    'Sameta '
                ]
            },
            {
                county: "Kisumu",
                capital: "Kisumu",
                code: 42,
                subCounty: [
                    "Kisumu central",
                    "Kisumu east ",
                    "Kisumu west",
                    "Mohoroni",
                    "Nyakach",
                    "Nyando",
                    "Seme"
                ]
            },
            {
                county: "Kitui",
                capital: "Kitui",
                code: 15,
                subCounty: [
                    "Ikutha",
                    "Katulani",
                    "Kisasi",
                    "Kitui central",
                    "Kitui west ",
                    "Lower yatta",
                    "Matiyani",
                    "Migwani",
                    "Mutitu",
                    "Mutomo",
                    "Muumonikyusu",
                    "Mwingi central",
                    "Mwingi east",
                    "Nzambani",
                    "Tseikuru"
                ]
            },
            {
                county: "Kwale",
                capital: "Kwale",
                code: 2,
                subCounty: [
                    "Kinango",
                    "Lungalunga",
                    "Msambweni",
                    "Mutuga"
                ]
            },
            {
                county: "Laikipia",
                capital: "Rumuruti",
                code: 31,
                subCounty: [
                    "Laikipia central",
                    "Laikipia east",
                    "Laikipia north",
                    "Laikipia west ",
                    "Nyahururu"
                ]
            },
            {
                county: "Lamu",
                capital: "Lamu",
                code: 5,
                subCounty: [
                    "Lamu East",
                    "Lamu West"
                ]
            },
            {
                county: "Machakos",
                capital: "Machakos",
                code: 16,
                subCounty: [
                    "Kathiani",
                    "Machakos town",
                    "Masinga",
                    "Matungulu",
                    "Mavoko",
                    "Mwala",
                    "Yatta"
                ]
            },
            {
                county: "Makueni",
                capital: "Wote",
                code: 17,
                subCounty: [
                    "Kaiti",
                    "Kibwei west",
                    "Kibwezi east",
                    "Kilome",
                    "Makueni",
                    "Mbooni"
                ]
            },
            {
                county: "Mandera",
                capital: "Mandera",
                code: 9,
                subCounty: [
                    "Banissa",
                    "Lafey",
                    "Mandera East",
                    "Mandera North",
                    "Mandera South",
                    "Mandera West"
                ]
            },
            {
                county: "Marsabit",
                capital: "Marsabit",
                code: 10,
                subCounty: [
                    "Laisamis",
                    "Moyale",
                    "North hor",
                    "Saku"
                ]
            },
            {
                county: "Meru",
                capital: "Meru",
                code: 12,
                subCounty: [
                    "Buuri",
                    "Igembe central",
                    "Igembe north",
                    "Igembe south",
                    "Imenti central",
                    "Imenti north",
                    "Imenti south",
                    "Tigania east",
                    "Tigania west"
                ]
            },
            {
                county: "Migori",
                capital: "Migori",
                code: 44,
                subCounty: [
                    "Awendo",
                    "Kuria east",
                    "Kuria west",
                    "Mabera",
                    "Ntimaru",
                    "Rongo",
                    "Suna east",
                    "Suna west",
                    "Uriri"
                ]
            },
            {
                county: "Mombasa",
                capital: "Mombasa City",
                code: 1,
                subCounty: [
                    "Changamwe",
                    "Jomvu",
                    "Kisauni",
                    "Likoni",
                    "Mvita",
                    "Nyali"
                ]
            },
            {
                county: "Murang'a",
                capital: "Murang'a",
                code: 21,
                subCounty: [
                    "Gatanga",
                    "Kahuro",
                    "Kandara",
                    "Kangema",
                    "Kigumo",
                    "Kiharu",
                    "Mathioya",
                    "Murang’a south"
                ]
            },
            {
                county: "Nairobi",
                capital: "Nairobi City",
                code: 47,
                subCounty: [
                    "Dagoretti North Sub County",
                    "Dagoretti South Sub County ",
                    "Embakasi Central Sub Count",
                    "Embakasi Sub County",
                    "Embakasi North Sub County ",
                    "Embakasi South Sub County",
                    "Embakasi West Sub County",
                    "Kamukunji Sub County",
                    "Kasarani Sub County ",
                    "Kibra Sub County ",
                    "Lang'ata Sub County ",
                    "Makadara Sub County",
                    "Mathare Sub County ",
                    "Roysambu Sub County ",
                    "Ruaraka Sub County ",
                    "Starehe Sub County ",
                    "Westlands Sub County "
                ]
            },
            {
                county: "Nakuru",
                capital: "Nakuru",
                code: 32,
                subCounty: [
                    "Bahati",
                    "Gilgil",
                    "Kuresoi north",
                    "Kuresoi south",
                    "Molo",
                    "Naivasha",
                    "Nakuru town east",
                    "Nakuru town west",
                    "Njoro",
                    "Rongai",
                    "Subukia"
                ]
            },
            {
                county: "Nandi",
                capital: "Kapsabet",
                code: 29,
                subCounty: [
                    "Aldai",
                    "Chesumei",
                    "Emgwen",
                    "Mosop",
                    "Namdi hills",
                    "Tindiret"
                ]
            },
            {
                county: "Narok",
                capital: "Narok",
                code: 33,
                subCounty: [
                    "Narok east",
                    "Narok north",
                    "Narok south",
                    "Narok west",
                    "Transmara east",
                    "Transmara west"
                ]
            },
            {
                county: "Nyamira",
                capital: "Nyamira",
                code: 46,
                subCounty: [
                    "Borabu",
                    "Manga",
                    "Masaba north",
                    "Nyamira north",
                    "Nyamira south"
                ]
            },
            {
                county: "Nyandarua",
                capital: "Ol Kalou",
                code: 18,
                subCounty: [
                    "Kinangop",
                    "Kipipiri",
                    "Ndaragwa",
                    "Ol Kalou",
                    "Ol joro orok"
                ]
            },
            {
                county: "Nyeri",
                capital: "Nyeri",
                code: 19,
                subCounty: [
                    "Kieni east",
                    "Kieni west",
                    "Mathira east",
                    "Mathira west",
                    "Mkurweni",
                    "Nyeri town",
                    "Othaya",
                    "Tetu"
                ]
            },
            {
                county: "Samburu",
                capital: "Maralal",
                code: 25,
                subCounty: [
                    "Samburu east",
                    "Samburu north",
                    "Samburu west"
                ]
            },
            {
                county: "Siaya",
                capital: "Siaya",
                code: 41,
                subCounty: [
                    "Alego usonga",
                    "Bondo",
                    "Gem",
                    "Rarieda",
                    "Ugenya",
                    "Unguja"
                ]
            },
            {
                county: "Taita-Taveta",
                capital: "Voi",
                code: 6,
                subCounty: [
                    "Mwatate",
                    "Taveta",
                    "Voi",
                    "Wundanyi"
                ]
            },
            {
                county: "Tana River",
                capital: "Hola",
                code: 4,
                subCounty: [
                    "Bura",
                    "Galole",
                    "Garsen"
                ]
            },
            {
                county: "Tharaka-Nithi",
                capital: "Chuka",
                code: 13,
                subCounty: [
                    "Chuka",
                    "Igambangobe",
                    "Maara",
                    "Muthambi",
                    "Tharak north",
                    "Tharaka south"
                ]
            },
            {
                county: "Trans-Nzoia",
                capital: "Kitale",
                code: 26,
                subCounty: [
                    "Cherangany",
                    "Endebess",
                    "Kiminini",
                    "Kwanza",
                    "Saboti"
                ]
            },
            {
                county: "Turkana",
                capital: "Lodwar",
                code: 23,
                subCounty: [
                    "Loima",
                    "Turkana central",
                    "Turkana east",
                    "Turkana north",
                    "Turkana south"
                ]
            },
            {
                county: "Uasin Gishu",
                capital: "Eldoret",
                code: 27,
                subCounty: [
                    "Ainabkoi",
                    "Kapseret",
                    "Kesses",
                    "Moiben",
                    "Soy",
                    "Turbo"
                ]
            },
            {
                county: 'Vihiga',
                capital: 'Mbale',
                code: 38, subCounty: ['Emuhaya', 'Hamisi', 'Luanda', 'Sabatia', 'Vihiga']
            },
            {
                county: "Wajir",
                capital: "Wajir",
                code: 8,
                subCounty: [
                    "Eldas",
                    "Tarbaj",
                    "Wajir East",
                    "Wajir North",
                    "Wajir South",
                    "Wajir West"
                ]
            },
            {
                county: "West Pokot",
                capital: "Kapenguria",
                code: 24,
                subCounty: [
                    "Central Pokot",
                    "North Pokot",
                    "Pokot South",
                    "West Pokot"
                ]
            }
        ];
        this.availableSubCounty = [];
    }
    onRegister(valid) {
        if (this.saving())
            return;
        const error = this.validateRegister();
        if (!valid || error) {
            this.notification.showError(error || 'Complete all required fields.');
            return;
        }
        this.saving.set(true);
        const { confirmPassword, ...payload } = this.registerModel;
        this.http.post(this.apiUrl + '/CreateNewUser', payload).subscribe({
            next: () => {
                this.notification.showSuccess('User created successfully.');
                this.router.navigateByUrl(this.dashboard);
            },
            error: err => {
                this.saving.set(false);
                if (err.status === 401 || err.status === 403)
                    this.notification.showError('Please sign in again to create a user.');
                else
                    this.notification.showError(err.error?.message || 'Unable to create the user. Please try again.');
            }
        });
    }
    onCountyChange() {
        const selected = this.countiesData.find(c => c.county === this.registerModel.county);
        if (selected) {
            this.availableSubCounty = selected.subCounty;
            this.registerModel.subCounty = '';
        }
        else {
            this.availableSubCounty = [];
            this.registerModel.subCounty = '';
        }
    }
    // --- Enforce Strict Registration Validation ---
    validateRegister() {
        if (!this.registerModel.fullName || this.registerModel.fullName.length < 3) {
            return 'Full name must be at least 3 characters.';
        }
        if (!/\S+@\S+\.\S+/.test(this.registerModel.emailId)) {
            return 'Please enter a valid email address.';
        }
        if (!this.registerModel.mobileNo) {
            return 'Mobile Number is required.';
        }
        if (!this.registerModel.role) {
            return 'Please select a role.';
        }
        // Password Enforcement: Minimum 8 chars, letters, numbers, special character
        const pwd = this.registerModel.password;
        if (pwd.length < 8) {
            return 'Password must be at least 8 characters long.';
        }
        if (!/[a-zA-Z]/.test(pwd)) {
            return 'Password must contain at least one letter.';
        }
        if (!/[0-9]/.test(pwd)) {
            return 'Password must contain at least one number.';
        }
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(pwd)) {
            return 'Password must contain at least one special character.';
        }
        if (this.registerModel.password !== this.registerModel.confirmPassword) {
            return 'Passwords do not match.';
        }
        return null;
    }
    static { this.ɵfac = function SignUp_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SignUp)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SignUp, selectors: [["app-sign-up"]], decls: 77, vars: 21, consts: [["form", "ngForm"], ["autocomplete", "off", 3, "ngSubmit"], [1, "bi", "bi-person"], ["name", "fullName", "minlength", "3", "required", "", 3, "ngModelChange", "ngModel"], ["inputmode", "numeric", "name", "nationalId", "required", "", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "emailId", "email", "", "required", "", 3, "ngModelChange", "ngModel"], ["type", "tel", "name", "mobileNo", "required", "", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-building"], [1, "wide"], ["name", "role", "required", "", 3, "ngModelChange", "ngModel"], ["value", "", "disabled", ""], [3, "value"], ["name", "county", "required", "", 3, "ngModelChange", "change", "ngModel"], ["name", "subCounty", "required", "", 3, "ngModelChange", "ngModel"], ["name", "constituency", "required", "", 3, "ngModelChange", "ngModel"], [1, "bi", "bi-lock"], ["for", "password"], [1, "password"], ["id", "password", "name", "password", "autocomplete", "new-password", "required", "", 3, "ngModelChange", "type", "ngModel"], ["type", "button", "aria-label", "Toggle password visibility", 3, "click"], ["for", "confirmPassword"], ["id", "confirmPassword", "name", "confirmPassword", "autocomplete", "new-password", "required", "", 3, "ngModelChange", "type", "ngModel"], ["type", "button", "aria-label", "Toggle confirmation visibility", 3, "click"], [3, "routerLink"], ["type", "submit", 3, "disabled"], [1, "bi", "bi-person-plus"]], template: function SignUp_Template(rf, ctx) { if (rf & 1) {
            const _r1 = i0.ɵɵgetCurrentView();
            i0.ɵɵelementStart(0, "main")(1, "h1");
            i0.ɵɵtext(2, "User Registration");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "p");
            i0.ɵɵtext(4, "Enter the new user's details and assign their role. All fields are required.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "form", 1, 0);
            i0.ɵɵlistener("ngSubmit", function SignUp_Template_form_ngSubmit_5_listener() { i0.ɵɵrestoreView(_r1); const form_r2 = i0.ɵɵreference(6); return i0.ɵɵresetView(ctx.onRegister(form_r2.valid)); });
            i0.ɵɵelementStart(7, "section")(8, "h2");
            i0.ɵɵelement(9, "i", 2);
            i0.ɵɵtext(10, " Personal details");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "label");
            i0.ɵɵtext(12, "Full name");
            i0.ɵɵelementStart(13, "input", 3);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_13_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.fullName, $event) || (ctx.registerModel.fullName = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(14, "label");
            i0.ɵɵtext(15, "National ID");
            i0.ɵɵelementStart(16, "input", 4);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_16_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.nationalId, $event) || (ctx.registerModel.nationalId = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(17, "label");
            i0.ɵɵtext(18, "Email address");
            i0.ɵɵelementStart(19, "input", 5);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_19_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.emailId, $event) || (ctx.registerModel.emailId = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(20, "label");
            i0.ɵɵtext(21, "Mobile number");
            i0.ɵɵelementStart(22, "input", 6);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_22_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.mobileNo, $event) || (ctx.registerModel.mobileNo = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(23, "section")(24, "h2");
            i0.ɵɵelement(25, "i", 7);
            i0.ɵɵtext(26, " Role and work location");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(27, "label", 8);
            i0.ɵɵtext(28, "Role ");
            i0.ɵɵelementStart(29, "select", 9);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_select_ngModelChange_29_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.role, $event) || (ctx.registerModel.role = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementStart(30, "option", 10);
            i0.ɵɵtext(31, "Select a role");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(32, SignUp_For_33_Template, 2, 2, "option", 11, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(34, "label");
            i0.ɵɵtext(35, "County ");
            i0.ɵɵelementStart(36, "select", 12);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_select_ngModelChange_36_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.county, $event) || (ctx.registerModel.county = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵlistener("change", function SignUp_Template_select_change_36_listener() { return ctx.onCountyChange(); });
            i0.ɵɵelementStart(37, "option", 10);
            i0.ɵɵtext(38, "Select county");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(39, SignUp_For_40_Template, 2, 2, "option", 11, _forTrack0);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(41, "label");
            i0.ɵɵtext(42, "Sub-county ");
            i0.ɵɵelementStart(43, "select", 13);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_select_ngModelChange_43_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.subCounty, $event) || (ctx.registerModel.subCounty = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementStart(44, "option", 10);
            i0.ɵɵtext(45, "Select sub-county");
            i0.ɵɵelementEnd();
            i0.ɵɵrepeaterCreate(46, SignUp_For_47_Template, 2, 2, "option", 11, i0.ɵɵrepeaterTrackByIdentity);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(48, "label", 8);
            i0.ɵɵtext(49, "Constituency");
            i0.ɵɵelementStart(50, "input", 14);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_50_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.constituency, $event) || (ctx.registerModel.constituency = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(51, "section")(52, "h2");
            i0.ɵɵelement(53, "i", 15);
            i0.ɵɵtext(54, " Account password");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(55, "div")(56, "label", 16);
            i0.ɵɵtext(57, "Password");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(58, "div", 17)(59, "input", 18);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_59_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.password, $event) || (ctx.registerModel.password = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(60, "button", 19);
            i0.ɵɵlistener("click", function SignUp_Template_button_click_60_listener() { return ctx.showPassword = !ctx.showPassword; });
            i0.ɵɵelement(61, "i");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(62, "div")(63, "label", 20);
            i0.ɵɵtext(64, "Confirm password");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(65, "div", 17)(66, "input", 21);
            i0.ɵɵtwoWayListener("ngModelChange", function SignUp_Template_input_ngModelChange_66_listener($event) { i0.ɵɵrestoreView(_r1); i0.ɵɵtwoWayBindingSet(ctx.registerModel.confirmPassword, $event) || (ctx.registerModel.confirmPassword = $event); return i0.ɵɵresetView($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(67, "button", 22);
            i0.ɵɵlistener("click", function SignUp_Template_button_click_67_listener() { return ctx.showConfirmation = !ctx.showConfirmation; });
            i0.ɵɵelement(68, "i");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(69, "small", 8);
            i0.ɵɵtext(70, "Use at least 8 characters, including a letter, a number and a special character.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(71, "footer")(72, "a", 23);
            i0.ɵɵtext(73, "Cancel");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(74, "button", 24);
            i0.ɵɵelement(75, "i", 25);
            i0.ɵɵtext(76);
            i0.ɵɵelementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(13);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.fullName);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.nationalId);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.emailId);
            i0.ɵɵadvance(3);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.mobileNo);
            i0.ɵɵadvance(7);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.role);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.roles);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.county);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.countiesData);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.subCounty);
            i0.ɵɵadvance(3);
            i0.ɵɵrepeater(ctx.availableSubCounty);
            i0.ɵɵadvance(4);
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.constituency);
            i0.ɵɵadvance(9);
            i0.ɵɵproperty("type", ctx.showPassword ? "text" : "password");
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.password);
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.showPassword);
            i0.ɵɵadvance();
            i0.ɵɵclassMap(ctx.showPassword ? "bi bi-eye-slash" : "bi bi-eye");
            i0.ɵɵadvance(5);
            i0.ɵɵproperty("type", ctx.showConfirmation ? "text" : "password");
            i0.ɵɵtwoWayProperty("ngModel", ctx.registerModel.confirmPassword);
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-pressed", ctx.showConfirmation);
            i0.ɵɵadvance();
            i0.ɵɵclassMap(ctx.showConfirmation ? "bi bi-eye-slash" : "bi bi-eye");
            i0.ɵɵadvance(4);
            i0.ɵɵproperty("routerLink", ctx.dashboard);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("disabled", ctx.saving());
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate1(" ", ctx.saving() ? "Creating..." : "Create user");
        } }, dependencies: [CommonModule, FormsModule, i1.ɵNgNoValidate, i1.NgSelectOption, i1.ɵNgSelectMultipleOption, i1.DefaultValueAccessor, i1.SelectControlValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MinLengthValidator, i1.EmailValidator, i1.NgModel, i1.NgForm, RouterLink], styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: #f4f7f9;\n  color: #17283e;\n  font-size: 14px;\n}\n.top-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 80px;\n  padding: 12px clamp(12px, 3vw, 32px);\n  background: var(--kemis-white);\n  border-bottom: 1px solid var(--kemis-border);\n}\n.back-btn[_ngcontent-%COMP%] { color: var(--kemis-red); font-size: 1.5rem; padding: 6px; }\nmain[_ngcontent-%COMP%] { width: min(840px, 92%); margin: auto; }\nfooter[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 20px; }\nh2[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { color: var(--kemis-sky-blue); margin-right: 6px; }\na[_ngcontent-%COMP%] { color: #036891; font-weight: 600; text-decoration: none; }\na[_ngcontent-%COMP%]:hover { text-decoration: underline; }\nmain[_ngcontent-%COMP%] { padding: 32px 0 52px; }\nh1[_ngcontent-%COMP%] { margin: 0; font-size: 26px; }\np[_ngcontent-%COMP%], small[_ngcontent-%COMP%] { color: #52657a; line-height: 1.5; }\np[_ngcontent-%COMP%] { margin: 6px 0 22px; }\nform[_ngcontent-%COMP%] {\n  background: white;\n  border-radius: 12px;\n  border: 1px solid var(--kemis-border);\n  box-shadow: var(--kemis-shadow);\n  overflow: hidden;\n}\nsection[_ngcontent-%COMP%], footer[_ngcontent-%COMP%] { padding: 24px 28px; }\nform[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 22px; }\nsection[_ngcontent-%COMP%]    + section[_ngcontent-%COMP%], footer[_ngcontent-%COMP%] { border-top: 1px solid #e6edf2; }\nh2[_ngcontent-%COMP%], .wide[_ngcontent-%COMP%] { grid-column: 1 / -1; }\nh2[_ngcontent-%COMP%] { margin: 0; font-size: 17px; }\nlabel[_ngcontent-%COMP%] { display: block; font-weight: 600; min-width: 0; }\ninput[_ngcontent-%COMP%], select[_ngcontent-%COMP%], button[_ngcontent-%COMP%] { font: inherit; border-radius: var(--border-radius); }\ninput[_ngcontent-%COMP%], select[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 42px;\n  margin-top: 6px;\n  padding: 0 12px;\n  color: inherit;\n  background: white;\n  border: 1px solid #cbd6e0;\n  font-weight: 400;\n}\ninput[_ngcontent-%COMP%]:focus, select[_ngcontent-%COMP%]:focus { outline: 2px solid var(--kemis-primary); }\n.ng-submitted[_ngcontent-%COMP%]   .ng-invalid[_ngcontent-%COMP%] { border-color: var(--kemis-red); }\n.password[_ngcontent-%COMP%] { position: relative; }\n.password[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] { padding-right: 44px; }\nbutton[_ngcontent-%COMP%] { cursor: pointer; font-weight: 600; padding: 12px 20px; background: #007ca8; color: white; border: 0; }\nbutton[_ngcontent-%COMP%]:hover { background: #02648a; }\nbutton[_ngcontent-%COMP%]:disabled { opacity: .65; }\n.password[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] { position: absolute; right: 0; top: 0; background: transparent; color: #52657a; padding: 12px; }\nfooter[_ngcontent-%COMP%] { justify-content: flex-end; background: #f9fbfd; }\n@media (max-width: 620px) {\n  form[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] { grid-template-columns: minmax(0, 1fr); }\n  section[_ngcontent-%COMP%], footer[_ngcontent-%COMP%] { padding: 18px; }\n  .top-header[_ngcontent-%COMP%] { min-height: 68px; }\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SignUp, [{
        type: Component,
        args: [{ selector: 'app-sign-up', imports: [CommonModule, FormsModule, RouterLink], template: "\n<main>\n  <h1>User Registration</h1>\n  <p>Enter the new user's details and assign their role. All fields are required.</p>\n  <form #form=\"ngForm\" (ngSubmit)=\"onRegister(form.valid)\" autocomplete=\"off\">\n    <section>\n      <h2><i class=\"bi bi-person\"></i> Personal details</h2>\n      <label>Full name<input name=\"fullName\" [(ngModel)]=\"registerModel.fullName\" minlength=\"3\" required></label>\n      <label>National ID<input inputmode=\"numeric\" name=\"nationalId\" [(ngModel)]=\"registerModel.nationalId\" required></label>\n      <label>Email address<input type=\"email\" name=\"emailId\" [(ngModel)]=\"registerModel.emailId\" email required></label>\n      <label>Mobile number<input type=\"tel\" name=\"mobileNo\" [(ngModel)]=\"registerModel.mobileNo\" required></label>\n    </section>\n    <section>\n      <h2><i class=\"bi bi-building\"></i> Role and work location</h2>\n      <label class=\"wide\">Role\n        <select name=\"role\" [(ngModel)]=\"registerModel.role\" required>\n          <option value=\"\" disabled>Select a role</option>\n          @for (role of roles; track role) { <option [value]=\"role\">{{ role }}</option> }\n        </select>\n      </label>\n      <label>County\n        <select name=\"county\" [(ngModel)]=\"registerModel.county\" (change)=\"onCountyChange()\" required>\n          <option value=\"\" disabled>Select county</option>\n          @for (c of countiesData; track c.code) { <option [value]=\"c.county\">{{ c.county }}</option> }\n        </select>\n      </label>\n      <label>Sub-county\n        <select name=\"subCounty\" [(ngModel)]=\"registerModel.subCounty\" required>\n          <option value=\"\" disabled>Select sub-county</option>\n          @for (area of availableSubCounty; track area) { <option [value]=\"area\">{{ area }}</option> }\n        </select>\n      </label>\n      <label class=\"wide\">Constituency<input name=\"constituency\" [(ngModel)]=\"registerModel.constituency\" required></label>\n    </section>\n    <section>\n      <h2><i class=\"bi bi-lock\"></i> Account password</h2>\n      <div>\n        <label for=\"password\">Password</label>\n        <div class=\"password\">\n          <input id=\"password\" [type]=\"showPassword ? 'text' : 'password'\" name=\"password\" autocomplete=\"new-password\" [(ngModel)]=\"registerModel.password\" required>\n          <button type=\"button\" aria-label=\"Toggle password visibility\" [attr.aria-pressed]=\"showPassword\" (click)=\"showPassword = !showPassword\">\n            <i [class]=\"showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'\"></i>\n          </button>\n        </div>\n      </div>\n      <div>\n        <label for=\"confirmPassword\">Confirm password</label>\n        <div class=\"password\">\n          <input id=\"confirmPassword\" [type]=\"showConfirmation ? 'text' : 'password'\" name=\"confirmPassword\" autocomplete=\"new-password\" [(ngModel)]=\"registerModel.confirmPassword\" required>\n          <button type=\"button\" aria-label=\"Toggle confirmation visibility\" [attr.aria-pressed]=\"showConfirmation\" (click)=\"showConfirmation = !showConfirmation\">\n            <i [class]=\"showConfirmation ? 'bi bi-eye-slash' : 'bi bi-eye'\"></i>\n          </button>\n        </div>\n      </div>\n      <small class=\"wide\">Use at least 8 characters, including a letter, a number and a special character.</small>\n    </section>\n    <footer>\n      <a [routerLink]=\"dashboard\">Cancel</a>\n      <button type=\"submit\" [disabled]=\"saving()\"><i class=\"bi bi-person-plus\"></i> {{ saving() ? 'Creating...' : 'Create user' }}</button>\n    </footer>\n  </form>\n</main>\n", styles: [":host {\n  display: block;\n  min-height: 100dvh;\n  background: #f4f7f9;\n  color: #17283e;\n  font-size: 14px;\n}\n.top-header {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  min-height: 80px;\n  padding: 12px clamp(12px, 3vw, 32px);\n  background: var(--kemis-white);\n  border-bottom: 1px solid var(--kemis-border);\n}\n.back-btn { color: var(--kemis-red); font-size: 1.5rem; padding: 6px; }\nmain { width: min(840px, 92%); margin: auto; }\nfooter { display: flex; align-items: center; gap: 20px; }\nh2 i { color: var(--kemis-sky-blue); margin-right: 6px; }\na { color: #036891; font-weight: 600; text-decoration: none; }\na:hover { text-decoration: underline; }\nmain { padding: 32px 0 52px; }\nh1 { margin: 0; font-size: 26px; }\np, small { color: #52657a; line-height: 1.5; }\np { margin: 6px 0 22px; }\nform {\n  background: white;\n  border-radius: 12px;\n  border: 1px solid var(--kemis-border);\n  box-shadow: var(--kemis-shadow);\n  overflow: hidden;\n}\nsection, footer { padding: 24px 28px; }\nform section { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 22px; }\nsection + section, footer { border-top: 1px solid #e6edf2; }\nh2, .wide { grid-column: 1 / -1; }\nh2 { margin: 0; font-size: 17px; }\nlabel { display: block; font-weight: 600; min-width: 0; }\ninput, select, button { font: inherit; border-radius: var(--border-radius); }\ninput, select {\n  display: block;\n  width: 100%;\n  height: 42px;\n  margin-top: 6px;\n  padding: 0 12px;\n  color: inherit;\n  background: white;\n  border: 1px solid #cbd6e0;\n  font-weight: 400;\n}\ninput:focus, select:focus { outline: 2px solid var(--kemis-primary); }\n.ng-submitted .ng-invalid { border-color: var(--kemis-red); }\n.password { position: relative; }\n.password input { padding-right: 44px; }\nbutton { cursor: pointer; font-weight: 600; padding: 12px 20px; background: #007ca8; color: white; border: 0; }\nbutton:hover { background: #02648a; }\nbutton:disabled { opacity: .65; }\n.password button { position: absolute; right: 0; top: 0; background: transparent; color: #52657a; padding: 12px; }\nfooter { justify-content: flex-end; background: #f9fbfd; }\n@media (max-width: 620px) {\n  form section { grid-template-columns: minmax(0, 1fr); }\n  section, footer { padding: 18px; }\n  .top-header { min-height: 68px; }\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SignUp, { className: "SignUp", filePath: "app/pages/sign-up/sign-up.ts", lineNumber: 15 }); })();
