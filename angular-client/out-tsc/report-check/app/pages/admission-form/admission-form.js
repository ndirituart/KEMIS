import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/common";
import * as i2 from "@angular/forms";
function AdmissionForm_div_25_option_10_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 57);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const grade_r3 = ctx.$implicit;
    i0.ɵɵproperty("value", grade_r3);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(grade_r3);
} }
function AdmissionForm_div_25_option_72_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 57);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const c_r4 = ctx.$implicit;
    i0.ɵɵproperty("value", c_r4.county);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(c_r4.county);
} }
function AdmissionForm_div_25_option_79_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 57);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const sub_r5 = ctx.$implicit;
    i0.ɵɵproperty("value", sub_r5);
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(sub_r5);
} }
function AdmissionForm_div_25_option_93_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 58);
    i0.ɵɵtext(1, "Male");
    i0.ɵɵelementEnd();
} }
function AdmissionForm_div_25_option_94_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "option", 59);
    i0.ɵɵtext(1, "Female");
    i0.ɵɵelementEnd();
} }
function AdmissionForm_div_25_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 9)(1, "h4", 10);
    i0.ɵɵtext(2, "Grade Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 11)(4, "div", 12)(5, "label");
    i0.ɵɵtext(6, "Grade Level *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "select", 13);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.grade, $event) || (ctx_r1.formData.grade = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(8, "option", 14);
    i0.ɵɵtext(9, "Select");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(10, AdmissionForm_div_25_option_10_Template, 2, 2, "option", 15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "div", 12)(12, "label");
    i0.ɵɵtext(13, "KNEC Assessment Number *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "input", 16);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_14_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.knecAssessmentNumber, $event) || (ctx_r1.formData.knecAssessmentNumber = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "small", 17);
    i0.ɵɵtext(16, "The learner ULI is generated automatically after admission.");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(17, "h4", 18);
    i0.ɵɵtext(18, "Name (As per Birth Certificate):");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "div", 11)(20, "div", 12)(21, "label");
    i0.ɵɵtext(22, "First Name *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "input", 19);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_23_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.firstName, $event) || (ctx_r1.formData.firstName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(24, "div", 12)(25, "label");
    i0.ɵɵtext(26, "Middle Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "input", 20);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_27_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.middleName, $event) || (ctx_r1.formData.middleName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(28, "div", 12)(29, "label");
    i0.ɵɵtext(30, "Last Name *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(31, "input", 21);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_31_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.lastName, $event) || (ctx_r1.formData.lastName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(32, "div", 22)(33, "div", 12)(34, "label");
    i0.ɵɵtext(35, "Learner Interests");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(36, "select", 23);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_36_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.learnerInterest, $event) || (ctx_r1.formData.learnerInterest = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(37, "option", 14);
    i0.ɵɵtext(38, "Select");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(39, "option", 24);
    i0.ɵɵtext(40, "Science");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(41, "option", 25);
    i0.ɵɵtext(42, "Arts");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(43, "option", 26);
    i0.ɵɵtext(44, "Sports");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(45, "div", 12)(46, "label");
    i0.ɵɵtext(47, "Medical Condition");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(48, "select", 27);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_48_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.medicalCondition, $event) || (ctx_r1.formData.medicalCondition = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(49, "option", 14);
    i0.ɵɵtext(50, "Select");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "option", 28);
    i0.ɵɵtext(52, "None");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(53, "option", 29);
    i0.ɵɵtext(54, "Asthma");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(55, "option", 30);
    i0.ɵɵtext(56, "Diabetes");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(57, "h4", 18);
    i0.ɵɵtext(58, "Address");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(59, "div", 11)(60, "div", 12)(61, "label");
    i0.ɵɵtext(62, "Country of Birth *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(63, "select", 31);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_63_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.countryOfBirth, $event) || (ctx_r1.formData.countryOfBirth = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(64, "option", 32);
    i0.ɵɵtext(65, "Kenya");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(66, "div", 12)(67, "label");
    i0.ɵɵtext(68, "County of Birth *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(69, "select", 33);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_69_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.countyOfBirth, $event) || (ctx_r1.formData.countyOfBirth = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵlistener("change", function AdmissionForm_div_25_Template_select_change_69_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onCountyOfBirthChange()); });
    i0.ɵɵelementStart(70, "option", 14);
    i0.ɵɵtext(71, "Select County");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(72, AdmissionForm_div_25_option_72_Template, 2, 2, "option", 15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(73, "div", 12)(74, "label");
    i0.ɵɵtext(75, "Sub County of Birth *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(76, "select", 34);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_76_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.subCountyOfBirth, $event) || (ctx_r1.formData.subCountyOfBirth = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(77, "option", 14);
    i0.ɵɵtext(78, "Select Sub County");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(79, AdmissionForm_div_25_option_79_Template, 2, 2, "option", 15);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(80, "div", 12)(81, "label");
    i0.ɵɵtext(82, "Location of Birth");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(83, "input", 35);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_83_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.locationOfBirth, $event) || (ctx_r1.formData.locationOfBirth = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(84, "h4", 18);
    i0.ɵɵtext(85, "Biographical Information");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(86, "div", 11)(87, "div", 12)(88, "label");
    i0.ɵɵtext(89, "Sex *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(90, "select", 36);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_90_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.gender, $event) || (ctx_r1.formData.gender = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(91, "option", 14);
    i0.ɵɵtext(92, "Select");
    i0.ɵɵelementEnd();
    i0.ɵɵtemplate(93, AdmissionForm_div_25_option_93_Template, 2, 0, "option", 37)(94, AdmissionForm_div_25_option_94_Template, 2, 0, "option", 38);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(95, "div", 12)(96, "label");
    i0.ɵɵtext(97, "Date of Birth *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(98, "input", 39);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_98_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.dateOfBirth, $event) || (ctx_r1.formData.dateOfBirth = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(99, "div", 12)(100, "label");
    i0.ɵɵtext(101, "Orphan *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(102, "select", 40);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_102_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.isOrphan, $event) || (ctx_r1.formData.isOrphan = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(103, "option", 41);
    i0.ɵɵtext(104, "No");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(105, "option", 41);
    i0.ɵɵtext(106, "Yes");
    i0.ɵɵelementEnd()()()();
    i0.ɵɵelementStart(107, "div", 22)(108, "div", 12)(109, "label");
    i0.ɵɵtext(110, "Education Pathway *");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(111, "input", 42);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(112, "div", 43)(113, "label");
    i0.ɵɵtext(114, "Special School/Disability *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(115, "div", 44)(116, "label")(117, "input", 45);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_117_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.isSne, $event) || (ctx_r1.formData.isSne = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵtext(118, " No");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(119, "label")(120, "input", 45);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_120_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.isSne, $event) || (ctx_r1.formData.isSne = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵtext(121, " Yes");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(122, "div", 46)(123, "label");
    i0.ɵɵtext(124, "Upload Photo (JPG or PNG only)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(125, "input", 47);
    i0.ɵɵlistener("change", function AdmissionForm_div_25_Template_input_change_125_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onFileSelected($event, "photo")); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(126, "h4", 18);
    i0.ɵɵtext(127, "Citizenship Information");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(128, "div", 11)(129, "div", 12)(130, "label");
    i0.ɵɵtext(131, "Nationality *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(132, "select", 48);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_132_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.nationality, $event) || (ctx_r1.formData.nationality = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(133, "option", 49);
    i0.ɵɵtext(134, "Kenyan");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(135, "div", 12)(136, "label");
    i0.ɵɵtext(137, "Identification Document Type");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(138, "select", 50);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_select_ngModelChange_138_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.identificationDocumentType, $event) || (ctx_r1.formData.identificationDocumentType = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(139, "option", 51);
    i0.ɵɵtext(140, "Birth Certificate");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(141, "option", 52);
    i0.ɵɵtext(142, "National ID");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(143, "div", 12)(144, "label");
    i0.ɵɵtext(145, "Identification Number");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(146, "input", 53);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_25_Template_input_ngModelChange_146_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.birthCertificateNumber, $event) || (ctx_r1.formData.birthCertificateNumber = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(147, "div", 46)(148, "label");
    i0.ɵɵtext(149, "Upload Birth Certificate / ID (PDF only)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(150, "input", 54);
    i0.ɵɵlistener("change", function AdmissionForm_div_25_Template_input_change_150_listener($event) { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onFileSelected($event, "cert")); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(151, "h4", 18);
    i0.ɵɵtext(152, "Academic Information");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(153, "div", 11)(154, "div", 12)(155, "label");
    i0.ɵɵtext(156, "Boarding Status *");
    i0.ɵɵelementEnd();
    i0.ɵɵelement(157, "input", 42);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(158, "div", 55)(159, "button", 56);
    i0.ɵɵlistener("click", function AdmissionForm_div_25_Template_button_click_159_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.nextStep()); });
    i0.ɵɵtext(160, "Next");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.grade);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.availableGrades);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.knecAssessmentNumber);
    i0.ɵɵadvance(9);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.firstName);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.middleName);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.lastName);
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.learnerInterest);
    i0.ɵɵadvance(12);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.medicalCondition);
    i0.ɵɵadvance(15);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.countryOfBirth);
    i0.ɵɵadvance(6);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.countyOfBirth);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.countiesData);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.subCountyOfBirth);
    i0.ɵɵproperty("disabled", !ctx_r1.formData.countyOfBirth);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngForOf", ctx_r1.availableSubCountiesOfBirth);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.locationOfBirth);
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.gender);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("ngIf", (ctx_r1.schoolDetails == null ? null : ctx_r1.schoolDetails.institutionType) !== "Girls School");
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngIf", (ctx_r1.schoolDetails == null ? null : ctx_r1.schoolDetails.institutionType) !== "Boys School");
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.dateOfBirth);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.isOrphan);
    i0.ɵɵadvance();
    i0.ɵɵproperty("ngValue", false);
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("ngValue", true);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", ctx_r1.educationPathway);
    i0.ɵɵadvance(6);
    i0.ɵɵproperty("value", false);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.isSne);
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("value", true);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.isSne);
    i0.ɵɵadvance(12);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.nationality);
    i0.ɵɵadvance(6);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.identificationDocumentType);
    i0.ɵɵadvance(8);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.birthCertificateNumber);
    i0.ɵɵadvance(11);
    i0.ɵɵproperty("value", ctx_r1.boardingStatus);
} }
function AdmissionForm_div_26_Template(rf, ctx) { if (rf & 1) {
    const _r6 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 9)(1, "h4", 10);
    i0.ɵɵtext(2, "Parent/Guardian Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 11)(4, "div", 12)(5, "label");
    i0.ɵɵtext(6, "First Name *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(7, "input", 60);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_input_ngModelChange_7_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentFirstName, $event) || (ctx_r1.formData.parentFirstName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "div", 12)(9, "label");
    i0.ɵɵtext(10, "Middle Name");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "input", 61);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_input_ngModelChange_11_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentMiddleName, $event) || (ctx_r1.formData.parentMiddleName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(12, "div", 12)(13, "label");
    i0.ɵɵtext(14, "Last Name *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(15, "input", 62);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_input_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentLastName, $event) || (ctx_r1.formData.parentLastName = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(16, "div", 22)(17, "div", 12)(18, "label");
    i0.ɵɵtext(19, "Relationship *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(20, "select", 63);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_select_ngModelChange_20_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentRelationship, $event) || (ctx_r1.formData.parentRelationship = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(21, "option", 14);
    i0.ɵɵtext(22, "Select");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "option", 64);
    i0.ɵɵtext(24, "Mother");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "option", 65);
    i0.ɵɵtext(26, "Father");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "option", 66);
    i0.ɵɵtext(28, "Guardian");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(29, "div", 12)(30, "label");
    i0.ɵɵtext(31, "Type of ID *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(32, "select", 67);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_select_ngModelChange_32_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentIdType, $event) || (ctx_r1.formData.parentIdType = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(33, "option", 14);
    i0.ɵɵtext(34, "Select");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(35, "option", 52);
    i0.ɵɵtext(36, "National ID");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "option", 68);
    i0.ɵɵtext(38, "Passport");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(39, "div", 12)(40, "label");
    i0.ɵɵtext(41, "ID No. *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(42, "input", 69);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_input_ngModelChange_42_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentNationalId, $event) || (ctx_r1.formData.parentNationalId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(43, "div", 46)(44, "label");
    i0.ɵɵtext(45, "Parent/Guardian ID Document (PDF only)");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(46, "input", 54);
    i0.ɵɵlistener("change", function AdmissionForm_div_26_Template_input_change_46_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onFileSelected($event, "parentId")); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(47, "div", 22)(48, "div", 12)(49, "label");
    i0.ɵɵtext(50, "Country of Residence *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(51, "select", 70);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_select_ngModelChange_51_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentCountry, $event) || (ctx_r1.formData.parentCountry = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementStart(52, "option", 32);
    i0.ɵɵtext(53, "Kenya");
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(54, "div", 12)(55, "label");
    i0.ɵɵtext(56, "Parent/Guardian Tel No. *");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(57, "input", 71);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_input_ngModelChange_57_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentMobileNo, $event) || (ctx_r1.formData.parentMobileNo = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(58, "div", 12)(59, "label");
    i0.ɵɵtext(60, "Parent/Guardian Email");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(61, "input", 72);
    i0.ɵɵtwoWayListener("ngModelChange", function AdmissionForm_div_26_Template_input_ngModelChange_61_listener($event) { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r1.formData.parentEmailId, $event) || (ctx_r1.formData.parentEmailId = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()()();
    i0.ɵɵelementStart(62, "div", 55)(63, "button", 73);
    i0.ɵɵlistener("click", function AdmissionForm_div_26_Template_button_click_63_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.prevStep()); });
    i0.ɵɵtext(64, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(65, "button", 56);
    i0.ɵɵlistener("click", function AdmissionForm_div_26_Template_button_click_65_listener() { i0.ɵɵrestoreView(_r6); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.nextStep()); });
    i0.ɵɵtext(66, "Review");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentFirstName);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentMiddleName);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentLastName);
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentRelationship);
    i0.ɵɵadvance(12);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentIdType);
    i0.ɵɵadvance(10);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentNationalId);
    i0.ɵɵadvance(9);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentCountry);
    i0.ɵɵadvance(6);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentMobileNo);
    i0.ɵɵadvance(4);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r1.formData.parentEmailId);
} }
function AdmissionForm_div_27_Template(rf, ctx) { if (rf & 1) {
    const _r7 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "div", 9)(1, "h4", 10);
    i0.ɵɵtext(2, "Review Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(3, "div", 74)(4, "h5");
    i0.ɵɵtext(5, "Personal Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "p")(7, "strong");
    i0.ɵɵtext(8, "Name:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(9);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(10, "p")(11, "strong");
    i0.ɵɵtext(12, "Grade:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(13);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(14, "p")(15, "strong");
    i0.ɵɵtext(16, "Gender:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(17);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(18, "p")(19, "strong");
    i0.ɵɵtext(20, "DOB:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(21);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(22, "div", 75)(23, "h5");
    i0.ɵɵtext(24, "Parent/Guardian Details");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(25, "p")(26, "strong");
    i0.ɵɵtext(27, "Name:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(28);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(29, "p")(30, "strong");
    i0.ɵɵtext(31, "Relationship:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(32);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(33, "p")(34, "strong");
    i0.ɵɵtext(35, "Phone:");
    i0.ɵɵelementEnd();
    i0.ɵɵtext(36);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(37, "div", 76)(38, "button", 73);
    i0.ɵɵlistener("click", function AdmissionForm_div_27_Template_button_click_38_listener() { i0.ɵɵrestoreView(_r7); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.prevStep()); });
    i0.ɵɵtext(39, "Previous");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(40, "button", 77);
    i0.ɵɵtext(41, "Confirm & Proceed");
    i0.ɵɵelementEnd()()();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance(9);
    i0.ɵɵtextInterpolate3(" ", ctx_r1.formData.firstName, " ", ctx_r1.formData.middleName, " ", ctx_r1.formData.lastName);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.formData.grade);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.formData.gender);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.formData.dateOfBirth);
    i0.ɵɵadvance(7);
    i0.ɵɵtextInterpolate2(" ", ctx_r1.formData.parentFirstName, " ", ctx_r1.formData.parentLastName);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.formData.parentRelationship);
    i0.ɵɵadvance(4);
    i0.ɵɵtextInterpolate1(" ", ctx_r1.formData.parentMobileNo);
} }
export class AdmissionForm {
    constructor() {
        this.http = inject(HttpClient);
        this.router = inject(Router);
        this.cdr = inject(ChangeDetectorRef);
        this.notification = inject(NotificationService);
        this.currentStep = 1; // 1: Personal Information Student , 2: Guardian Information, 3: Review before Sending
        // Dynamic Options
        this.availableGrades = [];
        this.educationPathway = 'Age Based';
        this.boardingStatus = 'Day Scholar';
        this.schoolDetails = null;
        // Form Data (Combined for final submission)
        this.formData = {
            // Personal
            grade: '',
            knecAssessmentNumber: '',
            firstName: '',
            middleName: '',
            lastName: '',
            learnerInterest: '',
            medicalCondition: '',
            religion: '',
            countryOfBirth: 'Kenya',
            countyOfBirth: '',
            subCountyOfBirth: '',
            locationOfBirth: '',
            gender: '',
            dateOfBirth: '',
            isOrphan: false,
            isSne: false,
            assistiveDeviceRequired: false,
            nationality: 'Kenyan',
            identificationDocumentType: '',
            birthCertificateNumber: '',
            // Parent
            parentFirstName: '',
            parentMiddleName: '',
            parentLastName: '',
            parentRelationship: '',
            parentIdType: '',
            parentNationalId: '',
            parentCountry: 'Kenya',
            parentMobileNo: '',
            parentEmailId: ''
        };
        // 1. Replacing static counties with array for county and subscounty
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
                county: 'Nairobi',
                capital: 'Mbale',
                code: 38,
                subCounty: []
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
        // 2. Variable to hold the subcounties for the selected birth county
        this.availableSubCountiesOfBirth = [];
        // Add these to your formData object
        this.selectedPhoto = null;
        this.selectedCert = null;
        this.selectedParentId = null;
    }
    // 3. The change handler for the dropdown
    onCountyOfBirthChange() {
        const selectedCounty = this.formData.countyOfBirth;
        const countyData = this.countiesData.find(c => c.county === selectedCounty);
        if (countyData) {
            this.availableSubCountiesOfBirth = countyData.subCounty;
        }
        else {
            this.availableSubCountiesOfBirth = [];
        }
        // Reset the sub-county selection when the county changes
        this.formData.subCountyOfBirth = '';
    }
    ngOnInit() {
        this.loadSchoolConfig();
    }
    loadSchoolConfig() {
        const instId = localStorage.getItem('institutionId');
        if (!instId) {
            this.notification.showError('Institution ID not found. Please log in again.');
            return;
        }
        // Fetch school data to configure the form dynamically
        this.http.get(`http://localhost:5215/api/BasicEducation/GetSchool/${instId}`).subscribe({
            next: (school) => {
                this.configureFormBasedOnSchool(school);
            },
            error: () => this.notification.showError('Failed to load school configuration.')
        });
    }
    configureFormBasedOnSchool(school) {
        this.schoolDetails = school;
        // 1. Configure Grades based on School Level
        if (school.institutionLevel === 'Primary') {
            this.availableGrades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6'];
        }
        else if (school.institutionLevel === 'Junior School') {
            this.availableGrades = ['Grade 7', 'Grade 8', 'Grade 9'];
        }
        else if (school.institutionLevel === 'Secondary') {
            this.availableGrades = ['Grade 10', 'Grade 11', 'Grade 12'];
        }
        else if (school.institutionLevel === 'Pre-Primary') {
            this.availableGrades = ['PP1', 'PP2'];
        }
        else {
            // Comprehensive/Vocational
            this.availableGrades = ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
        }
        // 2. Configure Boarding Status
        if (school.accomodationType === 'Day') {
            this.boardingStatus = 'Day Scholar';
        }
        else if (school.accomodationType === 'Boarding') {
            this.boardingStatus = 'Boarder';
        }
        else {
            this.boardingStatus = 'Day or Boarder';
        }
    }
    //3. Validation Logic
    validateAge() {
        if (!this.formData.dateOfBirth || !this.formData.grade)
            return null;
        const dob = new Date(this.formData.dateOfBirth);
        const today = new Date();
        let age = today.getFullYear() - dob.getFullYear();
        const m = today.getMonth() - dob.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
            age--;
        }
        //The child must be at least 3 years (PP1/2)
        if (age < 3) {
            return 'Learner must be at least 3 years old.';
        }
        // Again, I only put minimum lower age because repeaters exist,
        //  so the upper age is not strictly enforced. But we can add a warning if needed.
        const isJunior = ['Grade 7', 'Grade 8', 'Grade 9'].includes(this.formData.grade);
        const isSenior = ['Grade 10', 'Grade 11', 'Grade 12'].includes(this.formData.grade);
        // If they are in PP1/PP2 or Grade 1-6, the absolute minimum (3) applies, 
        // but usually Primary is 6+
        const isPrimary = this.formData.grade.includes('Grade');
        if (isPrimary && age < 6) {
            return `Learner must be at least 6 years old for ${this.formData.grade}.`;
        }
        //Kids in JSS are around 11-15, and in SSS around 15-18. So we can enforce minimums.
        if (isJunior && age < 11) {
            return `Learner must be at least 12 years old for ${this.formData.grade}.`;
        }
        if (isSenior && age < 14) {
            return `Learner must be at least 15 years old for ${this.formData.grade}.`;
        }
        // Optional: Strict Primary check, but I won't go by this.
        //  I assume a primary school also offers PP1 and PP2
        if (this.formData.grade.includes('Primary') && age < 6) {
            return 'Learner must be at least 6 years old for Primary school.';
        }
        return null;
    }
    validateGender() {
        if (!this.formData.gender || !this.schoolDetails)
            return null;
        const schoolType = this.schoolDetails.institutionType; // e.g., 'Boys School', 'Girls School', 'Mixed School'
        if (schoolType === 'Boys School' && this.formData.gender === 'Female') {
            return 'This is a Boys School. You cannot enroll a female learner.';
        }
        if (schoolType === 'Girls School' && this.formData.gender === 'Male') {
            return 'This is a Girls School. You cannot enroll a male learner.';
        }
        return null;
    }
    nextStep() {
        if (this.currentStep === 1) {
            // Enforces Age Check and Gender Check before moving to Guardian Information
            const ageError = this.validateAge();
            if (ageError) {
                this.notification.showError(ageError);
                return;
            }
            const genderError = this.validateGender();
            if (genderError) {
                this.notification.showError(genderError);
                return;
            }
        }
        if (this.currentStep < 3) {
            this.currentStep++;
        }
    }
    prevStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
        }
    }
    onFileSelected(event, type) {
        const file = event.target.files[0];
        if (!file)
            return;
        if (type === 'photo' && (file.type === 'image/jpeg' || file.type === 'image/png')) {
            this.selectedPhoto = file;
        }
        else if ((type === 'cert' || type === 'parentId') && file.type === 'application/pdf') {
            if (type === 'cert')
                this.selectedCert = file;
            if (type === 'parentId')
                this.selectedParentId = file;
        }
        else {
            this.notification.showError('Invalid file type selected.');
        }
    }
    //Had to update the subission function to also take the PDF and PNG uploads
    submitAdmission() {
        // Enforce Sex and Age
        const ageError = this.validateAge();
        if (ageError)
            return this.notification.showError(ageError);
        const genderError = this.validateGender();
        if (genderError)
            return this.notification.showError(genderError);
        const instId = localStorage.getItem('institutionId');
        if (!instId || !/^[1-9]\d*$/.test(instId)) {
            this.notification.showError('Institution ID not found. Please log in again.');
            return;
        }
        // 1. Create FormData
        const formData = new FormData();
        // 2. Append all text fields
        formData.append('institutionId', instId);
        formData.append('firstName', this.formData.firstName);
        formData.append('middleName', this.formData.middleName || '');
        formData.append('lastName', this.formData.lastName);
        formData.append('knecAssessmentNumber', this.formData.knecAssessmentNumber || '');
        formData.append('countyOfBirth', this.formData.countyOfBirth || '');
        formData.append('subCountyOfBirth', this.formData.subCountyOfBirth || '');
        formData.append('locationOfBirth', this.formData.locationOfBirth || '');
        formData.append('gender', this.formData.gender || '');
        formData.append('dateOfBirth', this.formData.dateOfBirth || '');
        formData.append('isOrphan', String(this.formData.isOrphan));
        formData.append('isSne', String(this.formData.isSne));
        formData.append('grade', this.formData.grade || '');
        formData.append('identificationDocumentType', this.formData.identificationDocumentType || '');
        formData.append('birthCertificateNumber', this.formData.birthCertificateNumber || '');
        // Parent Details
        formData.append('parentFirstName', this.formData.parentFirstName || '');
        formData.append('parentLastName', this.formData.parentLastName || '');
        formData.append('parentRelationship', this.formData.parentRelationship || '');
        formData.append('parentNationalId', this.formData.parentNationalId || '');
        formData.append('parentMobileNo', this.formData.parentMobileNo || '');
        formData.append('parentEmailId', this.formData.parentEmailId || '');
        // 3. Append the Files
        if (this.selectedPhoto)
            formData.append('studentPhoto', this.selectedPhoto);
        if (this.selectedCert)
            formData.append('studentBirthCert', this.selectedCert);
        if (this.selectedParentId)
            formData.append('parentIdFile', this.selectedParentId);
        // 4. Post to API
        this.http.post('http://localhost:5215/api/Learners/CreateALearner', formData).subscribe({
            next: (response) => {
                const uli = response.learner?.uli;
                if (uli) {
                    this.notification.showSuccess(`Learner admitted successfully! ULI: ${uli}`, 10000);
                }
                else {
                    this.notification.showError('Learner admitted, but the API did not return the ULI.');
                }
                this.router.navigate(['/learner-admission']);
            },
            error: (err) => {
                let message = `Failed to admit learner (HTTP ${err.status}).`;
                if (err.status === 0) {
                    message = 'Could not reach the admissions API.';
                }
                else if (err.status === 404 && err.error === 'Institution not found.') {
                    message = 'Your institution was not found. Please check your school account.';
                }
                else if (err.status === 400) {
                    message = 'The admissions API rejected the form. Check the submitted details.';
                }
                this.notification.showError(message);
            }
        });
    }
    static { this.ɵfac = function AdmissionForm_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || AdmissionForm)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: AdmissionForm, selectors: [["app-admission-form"]], decls: 28, vars: 9, consts: [[1, "page-container"], [1, "page-header"], [1, "stepper"], [1, "step"], [1, "step-icon"], [1, "step-label"], [1, "step-line"], [3, "ngSubmit"], ["class", "form-step", 4, "ngIf"], [1, "form-step"], [1, "text-orange"], [1, "form-row"], [1, "form-group", "col-4"], ["name", "grade", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["type", "text", "name", "knec", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-text", "text-muted"], [1, "text-orange", "mt-4"], ["type", "text", "name", "firstName", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "middleName", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "lastName", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], [1, "form-row", "mt-2"], ["name", "interest", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Science"], ["value", "Arts"], ["value", "Sports"], ["name", "medical", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "None"], ["value", "Asthma"], ["value", "Diabetes"], ["name", "countryOfBirth", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Kenya"], ["name", "countyOfBirth", "required", "", 1, "form-control", 3, "ngModelChange", "change", "ngModel"], ["name", "subCountyOfBirth", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel", "disabled"], ["type", "text", "name", "locationOfBirth", "placeholder", "e.g. Nairobi Hospital", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "gender", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Male", 4, "ngIf"], ["value", "Female", 4, "ngIf"], ["type", "date", "name", "dob", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "orphan", 1, "form-control", 3, "ngModelChange", "ngModel"], [3, "ngValue"], ["type", "text", "readonly", "", 1, "form-control", 3, "value"], [1, "form-group", "col-6"], [1, "radio-group"], ["type", "radio", "name", "isSne", 3, "ngModelChange", "value", "ngModel"], [1, "form-group", "col-12", "mt-3"], ["type", "file", "accept", ".jpg, .jpeg, .png", 1, "form-control", 3, "change"], ["name", "nationality", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Kenyan"], ["name", "idType", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Birth Certificate"], ["value", "National ID"], ["type", "text", "name", "idNumber", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "file", "accept", ".pdf", 1, "form-control", 3, "change"], [1, "form-footer"], ["type", "button", 1, "btn-outline-red", 3, "click"], [3, "value"], ["value", "Male"], ["value", "Female"], ["type", "text", "name", "pFirst", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "pMiddle", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "pLast", "required", "", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "relationship", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Mother"], ["value", "Father"], ["value", "Guardian"], ["name", "pIdType", 1, "form-control", 3, "ngModelChange", "ngModel"], ["value", "Passport"], ["type", "text", "name", "pIdNo", 1, "form-control", 3, "ngModelChange", "ngModel"], ["name", "pCountry", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "text", "name", "pMobile", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "email", "name", "pEmail", 1, "form-control", 3, "ngModelChange", "ngModel"], ["type", "button", 1, "btn-secondary", 3, "click"], [1, "review-box"], [1, "review-box", "mt-3"], [1, "form-footer", "mt-4"], ["type", "submit", 1, "btn-primary"]], template: function AdmissionForm_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "p");
            i0.ɵɵtext(1, "admission-form works!");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(2, "div", 0)(3, "div", 1)(4, "h2");
            i0.ɵɵtext(5, "Learner Admission Form");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(6, "div", 2)(7, "div", 3)(8, "div", 4);
            i0.ɵɵtext(9, "1");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "div", 5);
            i0.ɵɵtext(11, "Personal Information");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(12, "div", 6);
            i0.ɵɵelementStart(13, "div", 3)(14, "div", 4);
            i0.ɵɵtext(15, "2");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(16, "div", 5);
            i0.ɵɵtext(17, "Parent/Guardian Details");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(18, "div", 6);
            i0.ɵɵelementStart(19, "div", 3)(20, "div", 4);
            i0.ɵɵtext(21, "3");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(22, "div", 5);
            i0.ɵɵtext(23, "Review");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(24, "form", 7);
            i0.ɵɵlistener("ngSubmit", function AdmissionForm_Template_form_ngSubmit_24_listener() { return ctx.submitAdmission(); });
            i0.ɵɵtemplate(25, AdmissionForm_div_25_Template, 161, 31, "div", 8)(26, AdmissionForm_div_26_Template, 67, 9, "div", 8)(27, AdmissionForm_div_27_Template, 42, 10, "div", 8);
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵclassProp("active", ctx.currentStep >= 1);
            i0.ɵɵadvance(6);
            i0.ɵɵclassProp("active", ctx.currentStep >= 2);
            i0.ɵɵadvance(6);
            i0.ɵɵclassProp("active", ctx.currentStep >= 3);
            i0.ɵɵadvance(6);
            i0.ɵɵproperty("ngIf", ctx.currentStep === 1);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.currentStep === 2);
            i0.ɵɵadvance();
            i0.ɵɵproperty("ngIf", ctx.currentStep === 3);
        } }, dependencies: [CommonModule, i1.NgForOf, i1.NgIf, FormsModule, i2.ɵNgNoValidate, i2.NgSelectOption, i2.ɵNgSelectMultipleOption, i2.DefaultValueAccessor, i2.SelectControlValueAccessor, i2.RadioControlValueAccessor, i2.NgControlStatus, i2.NgControlStatusGroup, i2.RequiredValidator, i2.NgModel, i2.NgForm], styles: ["\r\n.page-container[_ngcontent-%COMP%] { padding: 2rem; background: #f4f7f9; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header[_ngcontent-%COMP%] { margin-bottom: 2rem; }\r\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] { font-size: 1.5rem; font-weight: 700; color: #1a1a1a; }\r\n\r\n\r\n.stepper[_ngcontent-%COMP%] { display: flex; align-items: center; justify-content: center; margin-bottom: 3rem; }\r\n.step[_ngcontent-%COMP%] { display: flex; flex-direction: column; align-items: center; opacity: 0.4; transition: 0.3s; }\r\n.step.active[_ngcontent-%COMP%] { opacity: 1; }\r\n.step-icon[_ngcontent-%COMP%] { width: 40px; height: 40px; border-radius: 50%; background: #00b4d8; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem; margin-bottom: 0.5rem; }\r\n.step.active[_ngcontent-%COMP%]   .step-icon[_ngcontent-%COMP%] { background: #ff7f50;  }\r\n.step-label[_ngcontent-%COMP%] { font-size: 0.85rem; font-weight: 600; color: #555; }\r\n.step-line[_ngcontent-%COMP%] { flex-grow: 1; height: 2px; background: #e0e0e0; margin: 0 1rem; max-width: 150px; }\r\n\r\n\r\n.form-step[_ngcontent-%COMP%] { background: #fff; border-radius: 8px; padding: 2rem; box-shadow: 0 2px 10px rgba(0,0,0,0.05); max-width: 1100px; margin: 0 auto; }\r\n.form-row[_ngcontent-%COMP%] { display: flex; gap: 1.5rem; margin-bottom: 1rem; flex-wrap: wrap; }\r\n.form-group[_ngcontent-%COMP%] { display: flex; flex-direction: column; flex: 1; min-width: 250px; }\r\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { font-size: 0.9rem; font-weight: 600; color: #333; margin-bottom: 0.4rem; }\r\n.form-control[_ngcontent-%COMP%] { padding: 0.7rem; border: 1px solid #ddd; border-radius: 6px; font-size: 0.95rem; background: #f8f9fa; }\r\n.form-control[_ngcontent-%COMP%]:focus { background: #fff; border-color: #00b4d8; outline: none; }\r\n.form-control[readonly][_ngcontent-%COMP%] { background: #e9ecef; color: #666; cursor: not-allowed; }\r\n\r\n\r\n.col-4[_ngcontent-%COMP%] { flex: 0 0 calc(33.333% - 1rem); }\r\n.col-6[_ngcontent-%COMP%] { flex: 0 0 calc(50% - 1rem); }\r\n\r\n\r\n.text-orange[_ngcontent-%COMP%] { color: #ff7f50; font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }\r\n\r\n\r\n.radio-group[_ngcontent-%COMP%] { display: flex; gap: 1rem; padding-top: 0.5rem; }\r\n.radio-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] { display: flex; align-items: center; gap: 0.5rem; font-size: 0.95rem; cursor: pointer; }\r\n\r\n\r\n.form-footer[_ngcontent-%COMP%] { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 3rem; border-top: 1px solid #eee; padding-top: 1.5rem; }\r\n.btn-outline-red[_ngcontent-%COMP%] { background: white; border: 1px solid #dc3545; color: #dc3545; padding: 0.6rem 2rem; border-radius: 6px; font-weight: 600; cursor: pointer; transition: 0.2s; }\r\n.btn-outline-red[_ngcontent-%COMP%]:hover { background: #dc3545; color: white; }\r\n.btn-primary[_ngcontent-%COMP%] { background: #00b4d8; color: white; border: none; padding: 0.6rem 2rem; border-radius: 6px; font-weight: 600; cursor: pointer; }\r\n.btn-secondary[_ngcontent-%COMP%] { background: #6c757d; color: white; border: none; padding: 0.6rem 2rem; border-radius: 6px; font-weight: 600; cursor: pointer; }\r\n\r\n\r\n.review-box[_ngcontent-%COMP%] { background: #f8f9fa; padding: 1.5rem; border-radius: 8px; border: 1px solid #eee; }\r\n.review-box[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] { color: #00b4d8; margin-bottom: 1rem; font-size: 1rem; font-weight: 700; }\r\n.review-box[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] { margin-bottom: 0.5rem; font-size: 0.95rem; color: #333; }"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AdmissionForm, [{
        type: Component,
        args: [{ selector: 'app-admission-form', standalone: true, imports: [CommonModule, FormsModule], template: "<p>admission-form works!</p>\n<div class=\"page-container\">\n  <div class=\"page-header\">\n    <h2>Learner Admission Form</h2>\n  </div>\n\n  <!-- Stepper -->\n  <div class=\"stepper\">\n    <div class=\"step\" [class.active]=\"currentStep >= 1\">\n      <div class=\"step-icon\">1</div>\n      <div class=\"step-label\">Personal Information</div>\n    </div>\n    <div class=\"step-line\"></div>\n    <div class=\"step\" [class.active]=\"currentStep >= 2\">\n      <div class=\"step-icon\">2</div>\n      <div class=\"step-label\">Parent/Guardian Details</div>\n    </div>\n    <div class=\"step-line\"></div>\n    <div class=\"step\" [class.active]=\"currentStep >= 3\">\n      <div class=\"step-icon\">3</div>\n      <div class=\"step-label\">Review</div>\n    </div>\n  </div>\n\n  <form (ngSubmit)=\"submitAdmission()\">\n    \n    <!-- ========================================== -->\n    <!-- STEP 1: PERSONAL INFORMATION               -->\n    <!-- ========================================== -->\n    <div *ngIf=\"currentStep === 1\" class=\"form-step\">\n      \n      <h4 class=\"text-orange\">Grade Details</h4>\n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>Grade Level *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.grade\" name=\"grade\" required>\n            <option value=\"\">Select</option>\n            <option *ngFor=\"let grade of availableGrades\" [value]=\"grade\">{{ grade }}</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>KNEC Assessment Number *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.knecAssessmentNumber\" name=\"knec\">\n          <small class=\"form-text text-muted\">The learner ULI is generated automatically after admission.</small>\n        </div>\n      </div>\n\n      <h4 class=\"text-orange mt-4\">Name (As per Birth Certificate):</h4>\n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>First Name *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.firstName\" name=\"firstName\" required>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Middle Name</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.middleName\" name=\"middleName\">\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Last Name *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.lastName\" name=\"lastName\" required>\n        </div>\n      </div>\n\n      <div class=\"form-row mt-2\">\n        <div class=\"form-group col-4\">\n          <label>Learner Interests</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.learnerInterest\" name=\"interest\">\n            <option value=\"\">Select</option>\n            <option value=\"Science\">Science</option>\n            <option value=\"Arts\">Arts</option>\n            <option value=\"Sports\">Sports</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Medical Condition</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.medicalCondition\" name=\"medical\">\n            <option value=\"\">Select</option>\n            <option value=\"None\">None</option>\n            <option value=\"Asthma\">Asthma</option>\n            <option value=\"Diabetes\">Diabetes</option>\n          </select>\n        </div>\n      </div>\n\n            <h4 class=\"text-orange mt-4\">Address</h4>\n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>Country of Birth *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.countryOfBirth\" name=\"countryOfBirth\">\n            <option value=\"Kenya\">Kenya</option>\n          </select>\n        </div>\n        \n        <!-- Dynamic County of Birth -->\n        <div class=\"form-group col-4\">\n          <label>County of Birth *</label>\n          <select class=\"form-control\" \n                  [(ngModel)]=\"formData.countyOfBirth\" \n                  (change)=\"onCountyOfBirthChange()\" \n                  name=\"countyOfBirth\" \n                  required>\n            <option value=\"\">Select County</option>\n            <option *ngFor=\"let c of countiesData\" [value]=\"c.county\">{{ c.county }}</option>\n          </select>\n        </div>\n\n        <!--  Dynamic Sub County of Birth -->\n        <div class=\"form-group col-4\">\n          <label>Sub County of Birth *</label>\n          <select class=\"form-control\" \n                  [(ngModel)]=\"formData.subCountyOfBirth\" \n                  name=\"subCountyOfBirth\" \n                  [disabled]=\"!formData.countyOfBirth\" \n                  required>\n            <option value=\"\">Select Sub County</option>\n            <option *ngFor=\"let sub of availableSubCountiesOfBirth\" [value]=\"sub\">{{ sub }}</option>\n          </select>\n        </div>\n        <!--Location of Birth-->\n        <div class=\"form-group col-4\">\n          <label>Location of Birth</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.locationOfBirth\" name=\"locationOfBirth\" placeholder=\"e.g. Nairobi Hospital\">\n        </div>\n      </div>\n\n      <h4 class=\"text-orange mt-4\">Biographical Information</h4>\n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>Sex *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.gender\" name=\"gender\" required>\n            <option value=\"\">Select</option>\n            <!-- To prevent selection of inappropriate gender based on school type -->\n            <option *ngIf=\"schoolDetails?.institutionType !== 'Girls School'\" value=\"Male\">Male</option>\n            <option *ngIf=\"schoolDetails?.institutionType !== 'Boys School'\" value=\"Female\">Female</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Date of Birth *</label>\n          <input type=\"date\" class=\"form-control\" [(ngModel)]=\"formData.dateOfBirth\" name=\"dob\" required>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Orphan *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.isOrphan\" name=\"orphan\">\n            <option [ngValue]=\"false\">No</option>\n            <option [ngValue]=\"true\">Yes</option>\n          </select>\n        </div>\n      </div>\n\n      <div class=\"form-row mt-2\">\n        <div class=\"form-group col-4\">\n          <label>Education Pathway *</label>\n          <input type=\"text\" class=\"form-control\" [value]=\"educationPathway\" readonly>\n        </div>\n        <div class=\"form-group col-6\">\n          <label>Special School/Disability *</label>\n          <div class=\"radio-group\">\n            <label><input type=\"radio\" [value]=\"false\" [(ngModel)]=\"formData.isSne\" name=\"isSne\"> No</label>\n            <label><input type=\"radio\" [value]=\"true\" [(ngModel)]=\"formData.isSne\" name=\"isSne\"> Yes</label>\n          </div>\n        </div>\n                <div class=\"form-group col-12 mt-3\">\n          <label>Upload Photo (JPG or PNG only)</label>\n          <input type=\"file\" class=\"form-control\" (change)=\"onFileSelected($event, 'photo')\" accept=\".jpg, .jpeg, .png\">\n        </div>\n\n      </div>\n\n      <h4 class=\"text-orange mt-4\">Citizenship Information</h4>\n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>Nationality *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.nationality\" name=\"nationality\">\n            <option value=\"Kenyan\">Kenyan</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Identification Document Type</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.identificationDocumentType\" name=\"idType\">\n            <option value=\"Birth Certificate\">Birth Certificate</option>\n            <option value=\"National ID\">National ID</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Identification Number</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.birthCertificateNumber\" name=\"idNumber\">\n        </div>\n        <!-- Student Birth Certificate Upload -->\n        <div class=\"form-group col-12 mt-3\">\n          <label>Upload Birth Certificate / ID (PDF only)</label>\n          <input type=\"file\" class=\"form-control\" (change)=\"onFileSelected($event, 'cert')\" accept=\".pdf\">\n        </div>\n      </div>\n\n      <h4 class=\"text-orange mt-4\">Academic Information</h4>\n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>Boarding Status *</label>\n          <input type=\"text\" class=\"form-control\" [value]=\"boardingStatus\" readonly>\n        </div>\n      </div>\n\n      <div class=\"form-footer\">\n        <button type=\"button\" class=\"btn-outline-red\" (click)=\"nextStep()\">Next</button>\n      </div>\n    </div>\n\n    <!-- ========================================== -->\n    <!-- STEP 2: PARENT / GUARDIAN DETAILS          -->\n    <!-- ========================================== -->\n    <div *ngIf=\"currentStep === 2\" class=\"form-step\">\n      <h4 class=\"text-orange\">Parent/Guardian Details</h4>\n      \n      <div class=\"form-row\">\n        <div class=\"form-group col-4\">\n          <label>First Name *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.parentFirstName\" name=\"pFirst\" required>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Middle Name</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.parentMiddleName\" name=\"pMiddle\">\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Last Name *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.parentLastName\" name=\"pLast\" required>\n        </div>\n      </div>\n\n      <div class=\"form-row mt-2\">\n        <div class=\"form-group col-4\">\n          <label>Relationship *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.parentRelationship\" name=\"relationship\">\n            <option value=\"\">Select</option>\n            <option value=\"Mother\">Mother</option>\n            <option value=\"Father\">Father</option>\n            <option value=\"Guardian\">Guardian</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Type of ID *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.parentIdType\" name=\"pIdType\">\n            <option value=\"\">Select</option>\n            <option value=\"National ID\">National ID</option>\n            <option value=\"Passport\">Passport</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>ID No. *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.parentNationalId\" name=\"pIdNo\">\n        </div>\n                <!-- Parent ID Upload -->\n        <div class=\"form-group col-12 mt-3\">\n          <label>Parent/Guardian ID Document (PDF only)</label>\n          <input type=\"file\" class=\"form-control\" (change)=\"onFileSelected($event, 'parentId')\" accept=\".pdf\">\n        </div>\n      </div>\n\n      <div class=\"form-row mt-2\">\n        <div class=\"form-group col-4\">\n          <label>Country of Residence *</label>\n          <select class=\"form-control\" [(ngModel)]=\"formData.parentCountry\" name=\"pCountry\">\n            <option value=\"Kenya\">Kenya</option>\n          </select>\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Parent/Guardian Tel No. *</label>\n          <input type=\"text\" class=\"form-control\" [(ngModel)]=\"formData.parentMobileNo\" name=\"pMobile\">\n        </div>\n        <div class=\"form-group col-4\">\n          <label>Parent/Guardian Email</label>\n          <input type=\"email\" class=\"form-control\" [(ngModel)]=\"formData.parentEmailId\" name=\"pEmail\">\n        </div>\n      </div>\n\n      <div class=\"form-footer\">\n        <button type=\"button\" class=\"btn-secondary\" (click)=\"prevStep()\">Previous</button>\n        <button type=\"button\" class=\"btn-outline-red\" (click)=\"nextStep()\">Review</button>\n      </div>\n    </div>\n\n    <!-- ========================================== -->\n    <!-- STEP 3: REVIEW & SUBMIT                    -->\n    <!-- ========================================== -->\n    <div *ngIf=\"currentStep === 3\" class=\"form-step\">\n      <h4 class=\"text-orange\">Review Details</h4>\n      \n      <div class=\"review-box\">\n        <h5>Personal Details</h5>\n        <p><strong>Name:</strong> {{ formData.firstName }} {{ formData.middleName }} {{ formData.lastName }}</p>\n        <p><strong>Grade:</strong> {{ formData.grade }}</p>\n        <p><strong>Gender:</strong> {{ formData.gender }}</p>\n        <p><strong>DOB:</strong> {{ formData.dateOfBirth }}</p>\n      </div>\n\n      <div class=\"review-box mt-3\">\n        <h5>Parent/Guardian Details</h5>\n        <p><strong>Name:</strong> {{ formData.parentFirstName }} {{ formData.parentLastName }}</p>\n        <p><strong>Relationship:</strong> {{ formData.parentRelationship }}</p>\n        <p><strong>Phone:</strong> {{ formData.parentMobileNo }}</p>\n      </div>\n\n      <div class=\"form-footer mt-4\">\n        <button type=\"button\" class=\"btn-secondary\" (click)=\"prevStep()\">Previous</button>\n        <button type=\"submit\" class=\"btn-primary\">Confirm & Proceed</button>\n      </div>\n    </div>\n\n  </form>\n</div>", styles: ["/* --- Base --- */\r\n.page-container { padding: 2rem; background: #f4f7f9; min-height: 100vh; font-family: system-ui, sans-serif; }\r\n.page-header { margin-bottom: 2rem; }\r\n.page-header h2 { font-size: 1.5rem; font-weight: 700; color: #1a1a1a; }\r\n\r\n/* --- Stepper --- */\r\n.stepper { display: flex; align-items: center; justify-content: center; margin-bottom: 3rem; }\r\n.step { display: flex; flex-direction: column; align-items: center; opacity: 0.4; transition: 0.3s; }\r\n.step.active { opacity: 1; }\r\n.step-icon { width: 40px; height: 40px; border-radius: 50%; background: #00b4d8; color: white; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 1.2rem; margin-bottom: 0.5rem; }\r\n.step.active .step-icon { background: #ff7f50; /* Orange for active */ }\r\n.step-label { font-size: 0.85rem; font-weight: 600; color: #555; }\r\n.step-line { flex-grow: 1; height: 2px; background: #e0e0e0; margin: 0 1rem; max-width: 150px; }\r\n\r\n/* --- Form Layout --- */\r\n.form-step { background: #fff; border-radius: 8px; padding: 2rem; box-shadow: 0 2px 10px rgba(0,0,0,0.05); max-width: 1100px; margin: 0 auto; }\r\n.form-row { display: flex; gap: 1.5rem; margin-bottom: 1rem; flex-wrap: wrap; }\r\n.form-group { display: flex; flex-direction: column; flex: 1; min-width: 250px; }\r\n.form-group label { font-size: 0.9rem; font-weight: 600; color: #333; margin-bottom: 0.4rem; }\r\n.form-control { padding: 0.7rem; border: 1px solid #ddd; border-radius: 6px; font-size: 0.95rem; background: #f8f9fa; }\r\n.form-control:focus { background: #fff; border-color: #00b4d8; outline: none; }\r\n.form-control[readonly] { background: #e9ecef; color: #666; cursor: not-allowed; }\r\n\r\n/* --- Col widths --- */\r\n.col-4 { flex: 0 0 calc(33.333% - 1rem); }\r\n.col-6 { flex: 0 0 calc(50% - 1rem); }\r\n\r\n/* --- Headings & Colors --- */\r\n.text-orange { color: #ff7f50; font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem; }\r\n\r\n/* --- Radios --- */\r\n.radio-group { display: flex; gap: 1rem; padding-top: 0.5rem; }\r\n.radio-group label { display: flex; align-items: center; gap: 0.5rem; font-size: 0.95rem; cursor: pointer; }\r\n\r\n/* --- Buttons --- */\r\n.form-footer { display: flex; justify-content: flex-end; gap: 1rem; margin-top: 3rem; border-top: 1px solid #eee; padding-top: 1.5rem; }\r\n.btn-outline-red { background: white; border: 1px solid #dc3545; color: #dc3545; padding: 0.6rem 2rem; border-radius: 6px; font-weight: 600; cursor: pointer; transition: 0.2s; }\r\n.btn-outline-red:hover { background: #dc3545; color: white; }\r\n.btn-primary { background: #00b4d8; color: white; border: none; padding: 0.6rem 2rem; border-radius: 6px; font-weight: 600; cursor: pointer; }\r\n.btn-secondary { background: #6c757d; color: white; border: none; padding: 0.6rem 2rem; border-radius: 6px; font-weight: 600; cursor: pointer; }\r\n\r\n/* --- Review Box --- */\r\n.review-box { background: #f8f9fa; padding: 1.5rem; border-radius: 8px; border: 1px solid #eee; }\r\n.review-box h5 { color: #00b4d8; margin-bottom: 1rem; font-size: 1rem; font-weight: 700; }\r\n.review-box p { margin-bottom: 0.5rem; font-size: 0.95rem; color: #333; }"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(AdmissionForm, { className: "AdmissionForm", filePath: "app/pages/admission-form/admission-form.ts", lineNumber: 15 }); })();
