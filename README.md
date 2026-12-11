# KEMIS Prototype - Developer Handover & Architecture Guide

Hi everyone, this is a comprehensive, concrete `README.md` designed specifically for the **next developer** taking over this project.

There are already existing frontend documentation: Learner, Institution and User Registration however the backend is currently undocumented, so this helps to map out how the provided SRS documents guided the implementation.

---

Welcome to the KEMIS (Kenya Education Management Information System) Prototype. This document is for incoming developers to understand the full-stack architecture, the user flows, and how the system aligns with the official Ministry of Education (MoE) Requirements Specifications.

## 1. Project Overview

***Frontend:** Angular (v17+, Standalone Components, SCSS)

***Backend:** ASP.NET Core Web API (C#)
***Database:** PostgreSQL (accessed via Entity Framework Core)

## 2. How the Documentation Guided Development

This prototype is built directly from two primary SRS documents provided by the Ministry:
1.**User Management Module (SRSD V1):** Dictated the Role-Based Access Control (RBAC). Users are not just "users"; they are HOIs, CDEs, SCDEs, SCQASOs, etc. This document also dictated the credential management and auditing features.
2.**Learner Registration Sub-Module (SRSD V3):** Dictated the complex Admission Form (Personal Info, Guardian Info) and the strict Learner Transfer workflow (Pending -> Approved/Rejected).

---

## 3. Backend Architecture (.NET / C#)

The backend is heavily centralized around **Shared Models**. We do not use separate DTO projects for simplicity in this prototype; models are contained in the `dotnet-backend.Models` namespace.

### 3.1. The Database Schema (PostgreSQL)

The database is relational and managed via EF Core. The key tables are:
***`Users`**: Holds authentication data, roles, and region assignments (`institutionId`, `county`, `subCounty`).
***`BasicEducation`**: The core table for all schools. Contains institutional details, status (`pending`, `approved`), and the current `supervisorId` (who is currently assigned to inspect/manage it).
***`Learners`**: Contains all student data. Crucially, it uses **denormalization** (`county`, `subCounty`, `institutionName`) to make Principal/CDE dashboard queries lightning fast without complex joins.
***`LearnerTransfers`**: Tracks the movement of a learner from one school to another, including the requesting user, deciding user, and final status.

### 3.2. Controllers (API Endpoints)

Controllers are mapped 1:1 with the major frontend layouts. **Note:** Most controllers extract the `userId` from the JWT Token via `User.FindFirstValue(ClaimTypes.NameIdentifier)`.

***`UserController`**: Handles Login (generates the JWT), User Registration, and fetching user lists.
***`BasicEducationController`**: Handles initial HOI school registration (includes file upload for certificates).
***`CountyEducationController`**: Used by the CDE. Fetches schools by county, assigns schools to SCDEs, and makes final approval decisions on school onboarding.
***`SubCountyEducationController`**: Used by the SCDE. Fetches schools in their subcounty, assigns them to SCQASOs, and manages school recommendations.
***`ScqasoController`**: Used by the Quality Assurance Officer. Handles uploading inspection reports (PDFs), submitting recommendations, and fetching assigned schools.
***`LearnersController`**: Heavy CRUD operations. Handles the complex `AdmissionForm` (which accepts `multipart/form-data` for photo/ID uploads), dashboard stats (gender, grades), and reading CSV/PDF data.
***`LearnerTransfersController`**: Handles the lifecycle of a student transfer. It uses a custom PostgreSQL **Partial Unique Index** to ensure a student can only have ONE `Pending` transfer at a time.

### 3.3. Services

***`InstitutionWorkflowService.cs`**: The "Brain" of the backend. Instead of putting complex logic in the controllers, the controllers call this service to handle the business logic (e.g., calculating dashboard stats, verifying workflow status, generating ULIs).
***`TokenService.cs`**: Generates the JWT tokens containing Role and User ID claims.

---

## 4. Frontend Architecture (Angular)

The frontend uses **Standalone Components**

### 4.1. Core Services & Guards

***`AuthInterceptor` (`src/app/interceptors/`)**: Automatically attaches the JWT token to every outgoing HTTP request. If a request returns 401, it should kick the user back to login.
***`RoleGuard` (`src/app/guards/`)**: Protects routes. It reads the `userRole` from `localStorage` and prevents users from typing URLs for dashboards they don't have access to.
***`NotificationService` (`src/app/services/`)**: Custom wrapper for `ngx-toastr`. Used globally for `showSuccess`, `showError`, and `showLoading`.
***`SearchPipe` (`src/app/pipes/`)**: A custom generic pipe used across all tables to filter rows based on the search input at the top of the table.

### 4.2. Directory Structure

***`/pages`**: Contains all the routes defined in `app.routes.ts`.
    *Prefix `login`, `home`, `institution-onboarding`.
    *Role-specific pages are grouped visually (e.g., `pending-institution-county` vs `pending-institutions-sub-county`)
***`/layouts`**: Contains the layout shells (e.g., `cde-layout`, `scde-layout`). These hold the sidebar, header, and `<router-outlet>`. **Rule:** Child pages should NOT have a header/sidebar; they render inside the layout.
***`/components`**: Shared UI elements (e.g., `download-format-picker`, `notification-banner`).

---

## 5. User Flows & Routing

The system uses a **Role-Based Redirect** upon login. The `LoginComponent` reads the `role` from the backend response and routes the user accordingly:

### 5.1. The HOI (Head of Institution) Flow

***Role String:** `"Head of Institution (HOI)"`
***Landing Page:** `/head-of-institution`
***Features:**
    *If no school exists: Redirects to `/institution-onboarding` (The registration form).
    *If approved: Views the school dashboard, admits learners (`/admission-form`), views learner lists (`/learners-institution`), and approves incoming transfer requests (`/learner-transfer-approval`).

### 5.2. The CDE (County Director of Education) Flow

***Role String:** `"County Director of Education (CDE)"`
***Landing Page:** `/county-education`
***Features:**
    *Views all schools in their county.
    *Assigns pending schools to SCDEs (`/pending-institution-county`).
    *Views county-wide learner statistics (`/learners-per-grade-county`).

### 5.3. The SCDE (Sub-County Director of Education) Flow

***Role String:** `"Sub-County Director of Education (SCDE)"`
***Landing Page:** `/sub-county-education`
***Features:**
    *Views schools in their subcounty.
    *Assigns schools to SCQASOs for inspection (`/pending-institutions-sub-county`).
    *Reviews inspection reports and clicks "Recommend" to send back to the CDE.

### 5.4. The SCQASO (Sub-County Quality Assurance) Flow

***Role String:** `"Sub-County Quality Assurance and Standards Officer (SCQASO)"`
***Landing Page:** `/sub-county-quality-assurance`
***Features:**
    *Views assigned schools.
    *Uploads inspection PDFs, adds comments, and marks the school as `"SCQASO Recommended"` (`/pending-inspections`).

---

## 6. Key Implementation Details for Future Devs

### 6.1. File Uploads (Learner Photos & Certificates)

*File uploads are handled via `multipart/form-data` (do NOT set the Content-Type header manually in Angular; let the browser set it).
*Files are saved on the backend in `wwwroot/uploads/` (with subfolders for `learners` and `certificates`).
*The database only stores the **file path** (e.g., `/uploads/learners/photo.jpg`), not the binary data itself.

### 6.2. The Learner Transfer Logic

*When a learner is transferred, their `institutionId`, `institutionName`, `county`, and `subCounty` are updated to the new school.
***Their personal data (Name, DOB, Parent info, ULI) remains exactly the same.**
*A unique index is applied to the `LearnerTransfers` table so that a learner cannot have two `Pending` transfers at once.

### 6.3. Unique Learner Identifier (ULI)

*ULIs are generated in C# during admission.
*Format: `KEN-[REG/SPE]-[3 Random Alphanum]-[Sequence]` (e.g., `KEN-REG-A1B-001`).
*`REG` is for regular students, `SPE` is for students marked as SNE (Special Needs Education).

### 6.4. Working with the Local Environment

***Backend:** `cd dotnet-backend`, then `dotnet run`. (Ensure your `appsettings.json` has the correct PostgreSQL connection string and JWT secret).
***Frontend:** `cd angular-client`, then `npm install` and `ng serve`.
***Database:** You must run the SQL scripts in `pgAdmin` to create the tables and apply seed data (Users, Counties, etc.) before logging in.

---

## 7. Common Pitfalls & Debugging Tips

1.**JWT Key Error:** If login returns a 500 error related to `Jwt:Key`, check `appsettings.json`. The key must be at least 64 characters long for HmacSha512.
2.**Empty Dropdowns or Tables:** This usually means the API returned a `200 OK` but with `[]`. Check if the `userId` in the JWT matches the `institutionId` or `county` mapping in the database.
3.**Sequences:** If you manually insert rows via SQL and then try to create a user via the frontend, you might get a `duplicate key` error. Run `SELECT setval(pg_get_serial_sequence('"TableName"', 'idColumn'), coalesce(max("idColumn"), 1), max("idColumn") IS NOT NULL) FROM "TableName";` to reset the auto-increment counter.
4.**File Uploads (500 Error):** Ensure the `wwwroot/uploads` folder actually exists in the backend project directory.

This is the final update as on 10/12/2026
