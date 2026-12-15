import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
// import { DownloadFormatPicker } from '../../components/download-format-picker/download-format-picker';
// import { SearchPipe } from '../../pipes/search.pipe';
// import { RouterLink, RouterLinkActive } from '@angular/router';
import { NotificationService } from '../../services/notifications.service';
import * as i0 from "@angular/core";
export class LearnersRegisteredSubCounty {
    constructor() {
        this.http = inject(HttpClient);
        this.cdr = inject(ChangeDetectorRef);
        this.notification = inject(NotificationService);
        // --- Filter Options ---
        this.institutionLevels = ['All', 'Primary', 'Junior', 'Senior', 'Foundational', 'Intermediate', 'Pre-Vocational', 'Vocational'];
        this.genders = ['All', 'Male', 'Female'];
        this.grades = ['All', 'PP1', 'PP2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
        // --- Filter Model ---
        this.filter = {
            institutionLevel: 'All',
            county: 'Nairobi', // Fallback
            subCounty: 'Embakasi', // Will be overwritten dynamically
            gender: 'All',
            grade: 'All',
            fromDate: '',
            toDate: ''
        };
        this.tableSearch = '';
        // --- Live Data ---
        this.allLearners = [];
        this.learners = [];
    }
    ngOnInit() {
        // Get the SubCounty from LocalStorage || 'Embakasi'
        const subCounty = localStorage.getItem('subCounty');
        this.filter.subCounty = subCounty ?? 'Embakasi';
        this.fetchLearners();
    }
    fetchLearners() {
        //The issue all this time was a typo "subcounty" instead of "subCounty"
        const subCounty = localStorage.getItem('subCounty');
        const searchSubCounty = subCounty ? subCounty.trim() : 'Embakasi';
        console.log(' Logged in SCDE SubCounty:', searchSubCounty);
        //Maybe the issue is upeerlower case, let me retest
        const url = `http://localhost:5215/api/Learners/subCounty/${encodeURIComponent(searchSubCounty)}`;
        console.log(' Fetching from URL:', url);
        this.http.get(url).subscribe({
            next: (res) => {
                console.log(' Data received from backend:', res); //For error loggin on Inspect
                this.allLearners = res.map(learner => ({
                    ...learner,
                    age: this.calculateAge(learner.dateOfBirth)
                }));
                this.learners = [...this.allLearners];
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error(' Backend Error:', err);
                this.notification.showError(`Failed to load learners for ${searchSubCounty}.`);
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
        let filtered = this.allLearners;
        if (this.filter.gender !== 'All') {
            filtered = filtered.filter(l => l.gender === this.filter.gender);
        }
        if (this.filter.grade !== 'All') {
            filtered = filtered.filter(l => l.grade === this.filter.grade);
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
    static { this.ɵfac = function LearnersRegisteredSubCounty_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LearnersRegisteredSubCounty)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LearnersRegisteredSubCounty, selectors: [["app-learners-registered-sub-county"]], decls: 4, vars: 0, consts: [[1, "page-container"], [1, "page-header"]], template: function LearnersRegisteredSubCounty_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "div", 0)(1, "div", 1)(2, "h2");
            i0.ɵɵtext(3, "Learners Registered in Sub County");
            i0.ɵɵdomElementEnd()()();
        } }, dependencies: [CommonModule, FormsModule], styles: ["\n.page-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n.page-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LearnersRegisteredSubCounty, [{
        type: Component,
        args: [{ selector: 'app-learners-registered-sub-county', standalone: true, imports: [CommonModule, FormsModule,], template: "<div class=\"page-container\">\n\n  <!-- Page Title -->\n  <div class=\"page-header\">\n    <h2>Learners Registered in Sub County</h2>\n  </div>\n\n\n</div>\n", styles: ["/* BASE LAYOUT */\n.page-container {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n.page-header {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header h2 {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LearnersRegisteredSubCounty, { className: "LearnersRegisteredSubCounty", filePath: "app/pages/learners-registered-sub-county/learners-registered-sub-county.ts", lineNumber: 17 }); })();
