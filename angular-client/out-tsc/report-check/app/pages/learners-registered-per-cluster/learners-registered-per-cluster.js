import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as i0 from "@angular/core";
// import { SearchPipe } from '../../pipes/search.pipe'; // for filtering
export class LearnersRegisteredPerCluster {
    constructor() {
        // --- Filter Options ---
        this.institutionLevels = ['All', 'Pre-Primary', 'Primary', 'Junior School', 'Pre-Vocational', 'Vocational'];
        this.clusters = ['All', 'Cluster 1', 'Cluster 2', 'Cluster 3', 'Cluster 4'];
        this.counties = ['Nairobi',];
        this.subCounties = ['All',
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
        ];
        // --- Filter Model ---
        this.filter = {
            institutionLevel: 'Pre-Vocational',
            cluster: 'All',
            fromDate: '',
            toDate: '',
            county: 'Nairobi',
            subCounty: 'All'
        };
        this.tableSearch = '';
        //Empty array to hold learners data fetched from backend
        this.learners = [];
    }
    onSearch() {
        console.log('Searching with filters:', this.filter);
        // TODO: Fetch from backend using this.filter
    }
    static { this.ɵfac = function LearnersRegisteredPerCluster_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || LearnersRegisteredPerCluster)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: LearnersRegisteredPerCluster, selectors: [["app-learners-registered-per-cluster"]], decls: 90, vars: 0, consts: [[1, "dashboard-wrapper"], [1, "sidebar"], [1, "sidebar-nav"], [1, "nav-item", "active"], [1, "bi", "bi-grid-fill"], [1, "nav-item"], [1, "bi", "bi-search"], [1, "nav-parent", "has-children"], [1, "bi", "bi-clipboard-check"], [1, "nav-children"], ["href", "/institution-registered-county"], ["href", "/learners-registered-county"], ["href", "/learners-per-grade-county"], ["href", "/pending-institution-county"], ["href", "/institutions-onboarded-per-cluster"], ["href", "/learners-registered-per-cluster"], [1, "bi", "bi-pencil-square"], ["href", "#"], ["routerLink", "/sign-up"], [1, "nav-item", "text-danger", "mt-4"], [1, "bi", "bi-book"], [1, "main-content"], [1, "page-container"], [1, "page-header"]], template: function LearnersRegisteredPerCluster_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "div", 0)(1, "aside", 1)(2, "nav", 2)(3, "a", 3);
            i0.ɵɵdomElement(4, "i", 4);
            i0.ɵɵdomElementStart(5, "span");
            i0.ɵɵtext(6, "Dashboard");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(7, "a", 5);
            i0.ɵɵdomElement(8, "i", 6);
            i0.ɵɵdomElementStart(9, "span");
            i0.ɵɵtext(10, "Menu Search");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(11, "div", 7)(12, "a", 5);
            i0.ɵɵdomElement(13, "i", 8);
            i0.ɵɵdomElementStart(14, "span");
            i0.ɵɵtext(15, "KEMIS Reports");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(16, "ul", 9)(17, "li")(18, "a", 10);
            i0.ɵɵtext(19, "Institutions onboarded in the County");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(20, "li")(21, "a", 11);
            i0.ɵɵtext(22, "Learner list in the County");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(23, "li")(24, "a", 12);
            i0.ɵɵtext(25, "Learners Per Grade in the County");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(26, "li")(27, "a", 13);
            i0.ɵɵtext(28, "Pending Institutions onboarding");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(29, "li")(30, "a", 14);
            i0.ɵɵtext(31, "Institution Onboarding per Cluster");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(32, "li")(33, "a", 15);
            i0.ɵɵtext(34, "Learners Registered Per Cluster");
            i0.ɵɵdomElementEnd()()()();
            i0.ɵɵdomElementStart(35, "div", 7)(36, "a", 5);
            i0.ɵɵdomElement(37, "i", 16);
            i0.ɵɵdomElementStart(38, "span");
            i0.ɵɵtext(39, "Registration");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(40, "ul", 9)(41, "li")(42, "a", 17);
            i0.ɵɵtext(43, "Learner Transfer approval");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(44, "li")(45, "a", 17);
            i0.ɵɵtext(46, "Learner Admissions");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(47, "li")(48, "a", 17);
            i0.ɵɵtext(49, "Institution Update Request");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(50, "li")(51, "a", 18);
            i0.ɵɵtext(52, "User Registration");
            i0.ɵɵdomElementEnd()()()();
            i0.ɵɵdomElementStart(53, "a", 19);
            i0.ɵɵdomElement(54, "i", 20);
            i0.ɵɵdomElementStart(55, "span");
            i0.ɵɵtext(56, "Escalations");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(57, "div", 7)(58, "a", 5);
            i0.ɵɵdomElement(59, "i", 16);
            i0.ɵɵdomElementStart(60, "span");
            i0.ɵɵtext(61, "Registration");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(62, "ul", 9)(63, "li")(64, "a", 17);
            i0.ɵɵtext(65, "Institution Approval");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(66, "li")(67, "a", 17);
            i0.ɵɵtext(68, "Learner Transfer Appeal");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(69, "li")(70, "a", 18);
            i0.ɵɵtext(71, "System Admin User Registration");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(72, "li")(73, "a", 17);
            i0.ɵɵtext(74, "Certificate Issuance recommendation");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(75, "li")(76, "a", 17);
            i0.ɵɵtext(77, "Institution Details Update Approval");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(78, "li")(79, "a", 17);
            i0.ɵɵtext(80, "Institution Email Update");
            i0.ɵɵdomElementEnd()()()();
            i0.ɵɵdomElementStart(81, "a", 19);
            i0.ɵɵdomElement(82, "i", 20);
            i0.ɵɵdomElementStart(83, "span");
            i0.ɵɵtext(84, "User Manual");
            i0.ɵɵdomElementEnd()()()();
            i0.ɵɵdomElementStart(85, "main", 21)(86, "div", 22)(87, "div", 23)(88, "h2");
            i0.ɵɵtext(89, "List of learners registered per Cluster");
            i0.ɵɵdomElementEnd()()()()();
        } }, dependencies: [CommonModule, FormsModule], styles: ["\n.dashboard-wrapper[_ngcontent-%COMP%] {\n  display: flex;\n  height: 100vh;\n  background-color: #f4f7f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  overflow: hidden;\n}\n\n.sidebar[_ngcontent-%COMP%] {\n  width: 260px;\n  background: var(--kemis-white, #ffffff);\n  border-right: 1px solid #e0e0e0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 1rem;\n  z-index: 10;\n}\n\n.sidebar-logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  height: 60px;\n  margin-bottom: 2rem;\n}\n\n.sidebar-nav[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding-bottom: 2rem;\n}\n\n.nav-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #00b4d8;\n  text-decoration: none;\n  padding: 0.8rem;\n  width: 85%;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.nav-item[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { font-size: 1.5rem; margin-bottom: 4px; }\n.nav-item[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 0.8rem; font-weight: 600; text-align: center; }\n.nav-item[_ngcontent-%COMP%]:hover, .nav-item.active[_ngcontent-%COMP%] { background-color: #f0f8ff; }\n.nav-item.text-danger[_ngcontent-%COMP%] { color: var(--kemis-red, #dc143c) !important; }\n\n.nav-parent[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n\n.nav-children[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 100%;\n  top: 0;\n  background-color: #ffffff;\n  min-width: 250px;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  border-radius: 0 8px 8px 0;\n  box-shadow: 4px 4px 15px rgba(0, 0, 0, 0.1);\n  border: 1px solid #e0e0e0;\n  border-left: none;\n\n  opacity: 0;\n  visibility: hidden;\n  transform: translateX(-10px);\n  transition: all 0.2s ease-in-out;\n  z-index: 1000;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 12px 20px;\n  color: #00b4d8;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 500;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s, color 0.2s;\n  text-align: left;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child   a[_ngcontent-%COMP%] {\n  border-bottom: none;\n}\n\n.nav-children[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background-color: #f4f7f9;\n  color: var(--kemis-blue, #1e40af);\n  padding-left: 25px;\n}\n\n.nav-parent.has-children[_ngcontent-%COMP%]:hover   .nav-children[_ngcontent-%COMP%] {\n  opacity: 1;\n  visibility: visible;\n  transform: translateX(0);\n}\n\n.nav-parent.has-children[_ngcontent-%COMP%]:hover    > .nav-item[_ngcontent-%COMP%] {\n  background-color: #f0f8ff;\n}\n\n\n\n\n.main-content[_ngcontent-%COMP%] {\n  flex-grow: 1;\n  height: 100vh;\n  overflow-y: auto;\n}\n\n.page-container[_ngcontent-%COMP%] {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  width: 100%;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n\n.page-header[_ngcontent-%COMP%] {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(LearnersRegisteredPerCluster, [{
        type: Component,
        args: [{ selector: 'app-learners-registered-per-cluster', standalone: true, imports: [CommonModule, FormsModule], template: "<div class=\"dashboard-wrapper\">\n\n  <!-- SIDEBAR -->\n  <aside class=\"sidebar\">\n    <nav class=\"sidebar-nav\">\n      <!-- 1. Dashboard -->\n      <a class=\"nav-item active\">\n        <i class=\"bi bi-grid-fill\"></i>\n        <span>Dashboard</span>\n      </a>\n\n      <!-- 2. Menu Search -->\n      <a class=\"nav-item\">\n        <i class=\"bi bi-search\"></i>\n        <span>Menu Search</span>\n      </a>\n\n      <!-- 3. KEMIS Reports -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-clipboard-check\"></i>\n          <span>KEMIS Reports</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a href=\"/institution-registered-county\">Institutions onboarded in the County</a></li>\n          <li><a href=\"/learners-registered-county\">Learner list in the County</a></li>\n          <li><a href=\"/learners-per-grade-county\">Learners Per Grade in the County</a></li>\n          <li><a href=\"/pending-institution-county\">Pending Institutions onboarding</a></li>\n          <li><a href=\"/institutions-onboarded-per-cluster\">Institution Onboarding per Cluster</a></li>\n          <li><a href=\"/learners-registered-per-cluster\">Learners Registered Per Cluster</a></li>\n        </ul>\n      </div>\n\n      <!-- 4. Registration -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-pencil-square\"></i>\n          <span>Registration</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a href=\"#\">Learner Transfer approval</a></li>\n          <li><a href=\"#\">Learner Admissions</a></li>\n          <li><a href=\"#\">Institution Update Request</a></li>\n          <li><a routerLink=\"/sign-up\">User Registration</a></li>\n        </ul>\n      </div>\n\n      <!-- 5. Escalations -->\n      <a class=\"nav-item text-danger mt-4\">\n        <i class=\"bi bi-book\"></i>\n        <span>Escalations</span>\n      </a>\n\n      <!-- 6. Admin Registration -->\n      <div class=\"nav-parent has-children\">\n        <a class=\"nav-item\">\n          <i class=\"bi bi-pencil-square\"></i>\n          <span>Registration</span>\n        </a>\n        <ul class=\"nav-children\">\n          <li><a href=\"#\">Institution Approval</a></li>\n          <li><a href=\"#\">Learner Transfer Appeal</a></li>\n          <li><a routerLink=\"/sign-up\">System Admin User Registration</a></li>\n          <li><a href=\"#\">Certificate Issuance recommendation</a></li>\n          <li><a href=\"#\">Institution Details Update Approval</a></li>\n          <li><a href=\"#\">Institution Email Update</a></li>\n        </ul>\n      </div>\n\n      <!-- 7. User Manual -->\n      <a class=\"nav-item text-danger mt-4\">\n        <i class=\"bi bi-book\"></i>\n        <span>User Manual</span>\n      </a>\n    </nav>\n  </aside>\n\n  <!-- MAIN CONTENT AREA -->\n  <main class=\"main-content\">\n    <div class=\"page-container\">\n\n      <!-- Page Title -->\n      <div class=\"page-header\">\n        <h2>List of learners registered per Cluster</h2>\n      </div>\n    </div>\n  </main>\n</div>\n", styles: ["/*Sidebar*/\n.dashboard-wrapper {\n  display: flex;\n  height: 100vh;\n  background-color: #f4f7f9;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  overflow: hidden;\n}\n\n.sidebar {\n  width: 260px;\n  background: var(--kemis-white, #ffffff);\n  border-right: 1px solid #e0e0e0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding-top: 1rem;\n  z-index: 10;\n}\n\n.sidebar-logo img {\n  height: 60px;\n  margin-bottom: 2rem;\n}\n\n.sidebar-nav {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding-bottom: 2rem;\n}\n\n.nav-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #00b4d8;\n  text-decoration: none;\n  padding: 0.8rem;\n  width: 85%;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background 0.2s;\n}\n\n.nav-item i { font-size: 1.5rem; margin-bottom: 4px; }\n.nav-item span { font-size: 0.8rem; font-weight: 600; text-align: center; }\n.nav-item:hover, .nav-item.active { background-color: #f0f8ff; }\n.nav-item.text-danger { color: var(--kemis-red, #dc143c) !important; }\n\n.nav-parent {\n  position: relative;\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n/* The Dropdown Menu (Hidden by default IMPORTANT!) */\n.nav-children {\n  position: absolute;\n  left: 100%;\n  top: 0;\n  background-color: #ffffff;\n  min-width: 250px;\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  border-radius: 0 8px 8px 0;\n  box-shadow: 4px 4px 15px rgba(0, 0, 0, 0.1);\n  border: 1px solid #e0e0e0;\n  border-left: none;\n\n  opacity: 0;\n  visibility: hidden;\n  transform: translateX(-10px);\n  transition: all 0.2s ease-in-out;\n  z-index: 1000;\n}\n\n.nav-children li a {\n  display: block;\n  padding: 12px 20px;\n  color: #00b4d8;\n  text-decoration: none;\n  font-size: 0.85rem;\n  font-weight: 500;\n  border-bottom: 1px solid #f0f0f0;\n  transition: background 0.2s, color 0.2s;\n  text-align: left;\n}\n\n.nav-children li:last-child a {\n  border-bottom: none;\n}\n\n.nav-children li a:hover {\n  background-color: #f4f7f9;\n  color: var(--kemis-blue, #1e40af);\n  padding-left: 25px;\n}\n\n.nav-parent.has-children:hover .nav-children {\n  opacity: 1;\n  visibility: visible;\n  transform: translateX(0);\n}\n\n.nav-parent.has-children:hover > .nav-item {\n  background-color: #f0f8ff;\n}\n\n/* ============================================\n   BASE LAYOUT\n   ============================================ */\n.main-content {\n  flex-grow: 1;\n  height: 100vh;\n  overflow-y: auto;\n}\n\n.page-container {\n  background-color: #ffffff;\n  min-height: 100vh;\n  padding: 2rem;\n  width: 100%;\n  font-family: system-ui, -apple-system, \"Segoe UI\", Roboto, Arial, sans-serif;\n  color: #333;\n}\n\n\n.page-header {\n  border-bottom: 1px solid #e0e0e0;\n  padding-bottom: 1rem;\n  margin-bottom: 2rem;\n}\n\n.page-header h2 {\n  font-size: 1.25rem;\n  font-weight: 700;\n  margin: 0;\n  color: #1a1a1a;\n}\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(LearnersRegisteredPerCluster, { className: "LearnersRegisteredPerCluster", filePath: "app/pages/learners-registered-per-cluster/learners-registered-per-cluster.ts", lineNumber: 13 }); })();
