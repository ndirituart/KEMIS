import { Component, signal, viewChild } from '@angular/core';
import * as i0 from "@angular/core";
const _c0 = ["dialog"];
function DownloadFormatPicker_Conditional_21_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p", 11);
    i0.ɵɵtext(1, "No rows match the current view.");
    i0.ɵɵdomElementEnd();
} }
function DownloadFormatPicker_Conditional_22_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p", 11);
    i0.ɵɵtext(1, "Preparing your file\u2026");
    i0.ɵɵdomElementEnd();
} }
function DownloadFormatPicker_Conditional_23_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p", 12);
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.error());
} }
export class DownloadFormatPicker {
    constructor() {
        this.dialog = viewChild.required('dialog');
        this.filename = '';
        this.headers = [];
        this.rows = [];
        this.busy = signal(false, ...(ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []));
        this.error = signal('', ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
        this.hasRows = signal(false, ...(ngDevMode ? [{ debugName: "hasRows" }] : /* istanbul ignore next */ []));
    }
    open(table, filename) {
        const header = Array.from(table.tHead?.rows[0]?.cells ?? []);
        const rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows))
            .filter(row => row.cells.length === header.length && !row.querySelector('[colspan]'))
            .map(row => Array.from(row.cells, cell => cell.textContent.trim()));
        this.openRows(header.map(cell => cell.textContent.trim()), rows, filename);
    }
    openRows(headers, rows, filename) {
        this.headers = headers;
        this.rows = rows;
        this.filename = filename;
        this.hasRows.set(this.rows.length > 0);
        this.error.set('');
        this.dialog().nativeElement.showModal();
    }
    dismiss() {
        if (!this.busy())
            this.dialog().nativeElement.close();
    }
    async download(format) {
        if (this.busy() || !this.hasRows())
            return;
        this.busy.set(true);
        this.error.set('');
        try {
            const blob = await this.createFile(format);
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${this.filename}.${format}`;
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 60_000);
            this.dialog().nativeElement.close();
        }
        catch {
            this.error.set('Could not create the download. Try again.');
        }
        finally {
            this.busy.set(false);
        }
    }
    async createFile(format) {
        const data = [this.headers, ...this.rows];
        switch (format) {
            case 'csv': {
                const csv = data.map(row => row.map(value => {
                    const safeValue = /^\s*[=+\-@]/.test(value) ? "'" + value : value;
                    return '"' + safeValue.replaceAll('"', '""') + '"';
                }).join(',')).join('\r\n');
                return new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' });
            }
            case 'xlsx': {
                const { Workbook } = await import('exceljs');
                const workbook = new Workbook();
                const sheet = workbook.addWorksheet('Data');
                sheet.addRows(data);
                sheet.getRow(1).font = { bold: true };
                const bytes = await workbook.xlsx.writeBuffer();
                return new Blob([new Uint8Array(bytes)], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                });
            }
            case 'pdf': {
                const [{ jsPDF }, { autoTable }] = await Promise.all([import('jspdf'), import('jspdf-autotable')]);
                const document = new jsPDF({
                    orientation: 'landscape',
                    format: this.headers.length > 10 ? 'a3' : 'a4',
                });
                autoTable(document, {
                    head: [this.headers],
                    body: this.rows,
                    styles: { fontSize: 8, overflow: 'linebreak' },
                    horizontalPageBreak: true,
                    rowPageBreak: 'avoid',
                });
                return document.output('blob');
            }
        }
    }
    static { this.ɵfac = function DownloadFormatPicker_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || DownloadFormatPicker)(); }; }
    static { this.ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: DownloadFormatPicker, selectors: [["app-download-format-picker"]], viewQuery: function DownloadFormatPicker_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuerySignal(ctx.dialog, _c0, 5);
        } if (rf & 2) {
            i0.ɵɵqueryAdvance();
        } }, decls: 27, vars: 7, consts: [["dialog", ""], ["aria-label", "Download data", 1, "modal-backdrop", 3, "cancel"], [1, "download-modal"], [1, "modal-header"], [1, "format-grid"], ["type", "button", 1, "format-btn", "format-btn-excel", 3, "click", "disabled"], [1, "bi", "bi-file-earmark-excel"], ["type", "button", 1, "format-btn", "format-btn-pdf", 3, "click", "disabled"], [1, "bi", "bi-file-earmark-pdf"], ["type", "button", 1, "format-btn", "format-btn-csv", 3, "click", "disabled"], [1, "bi", "bi-filetype-csv"], ["role", "status", 1, "download-status"], ["role", "alert", 1, "download-status", "text-danger"], [1, "modal-footer"], ["type", "button", 1, "btn-search", 3, "click", "disabled"]], template: function DownloadFormatPicker_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵdomElementStart(0, "dialog", 1, 0);
            i0.ɵɵdomListener("cancel", function DownloadFormatPicker_Template_dialog_cancel_0_listener($event) { return ctx.busy() && $event.preventDefault(); });
            i0.ɵɵdomElementStart(2, "div", 2)(3, "div", 3)(4, "h3");
            i0.ɵɵtext(5, "Download data");
            i0.ɵɵdomElementEnd();
            i0.ɵɵdomElementStart(6, "p");
            i0.ɵɵtext(7, "Choose a file format.");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(8, "div", 4)(9, "button", 5);
            i0.ɵɵdomListener("click", function DownloadFormatPicker_Template_button_click_9_listener() { return ctx.download("xlsx"); });
            i0.ɵɵdomElement(10, "i", 6);
            i0.ɵɵdomElementStart(11, "span");
            i0.ɵɵtext(12, "Excel");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(13, "button", 7);
            i0.ɵɵdomListener("click", function DownloadFormatPicker_Template_button_click_13_listener() { return ctx.download("pdf"); });
            i0.ɵɵdomElement(14, "i", 8);
            i0.ɵɵdomElementStart(15, "span");
            i0.ɵɵtext(16, "PDF");
            i0.ɵɵdomElementEnd()();
            i0.ɵɵdomElementStart(17, "button", 9);
            i0.ɵɵdomListener("click", function DownloadFormatPicker_Template_button_click_17_listener() { return ctx.download("csv"); });
            i0.ɵɵdomElement(18, "i", 10);
            i0.ɵɵdomElementStart(19, "span");
            i0.ɵɵtext(20, "CSV");
            i0.ɵɵdomElementEnd()()();
            i0.ɵɵconditionalCreate(21, DownloadFormatPicker_Conditional_21_Template, 2, 0, "p", 11);
            i0.ɵɵconditionalCreate(22, DownloadFormatPicker_Conditional_22_Template, 2, 0, "p", 11);
            i0.ɵɵconditionalCreate(23, DownloadFormatPicker_Conditional_23_Template, 2, 1, "p", 12);
            i0.ɵɵdomElementStart(24, "div", 13)(25, "button", 14);
            i0.ɵɵdomListener("click", function DownloadFormatPicker_Template_button_click_25_listener() { return ctx.dismiss(); });
            i0.ɵɵtext(26, "Cancel");
            i0.ɵɵdomElementEnd()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(9);
            i0.ɵɵdomProperty("disabled", ctx.busy() || !ctx.hasRows());
            i0.ɵɵadvance(4);
            i0.ɵɵdomProperty("disabled", ctx.busy() || !ctx.hasRows());
            i0.ɵɵadvance(4);
            i0.ɵɵdomProperty("disabled", ctx.busy() || !ctx.hasRows());
            i0.ɵɵadvance(4);
            i0.ɵɵconditional(!ctx.hasRows() ? 21 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.busy() ? 22 : -1);
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.error() ? 23 : -1);
            i0.ɵɵadvance(2);
            i0.ɵɵdomProperty("disabled", ctx.busy());
        } }, styles: [".modal-backdrop[_ngcontent-%COMP%] {\n  width: min(600px, 100% - 2rem);\n  max-width: none;\n  padding: 0;\n  border: none;\n  border-radius: 4px;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);\n}\n\n.modal-backdrop[_ngcontent-%COMP%]::backdrop {\n  background: rgba(0, 0, 0, 0.4);\n}\n\n.download-modal[_ngcontent-%COMP%] {\n  background: #ffffff;\n  width: 100%;\n  max-width: 600px;\n  border-radius: 4px;\n  padding: 2.5rem;\n  box-sizing: border-box;\n}\n\n\n.download-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n}\n\n.download-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1a1a1a;\n  margin: 0 0 0.75rem 0;\n}\n\n.download-modal[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n  color: #333;\n  margin: 0;\n}\n\n\n.format-grid[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n\n.format-btn[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border: 1px solid currentColor;\n  font-family: inherit;\n  border-radius: 4px;\n  padding: 1.5rem 1rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.format-btn[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] { font-size: 2rem; color: inherit; }\n.format-btn[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] { font-size: 1rem; font-weight: 600; }\n.format-btn-excel[_ngcontent-%COMP%] { background-color: #e8f5e9; color: #28a745; }\n.format-btn-pdf[_ngcontent-%COMP%] { background-color: #fce8e6; color: #dc3545; }\n.format-btn-csv[_ngcontent-%COMP%] { background-color: #f2f2f2; color: #6c757d; }\n.format-btn-excel[_ngcontent-%COMP%]:enabled:hover { background-color: #d4edda; }\n.format-btn-pdf[_ngcontent-%COMP%]:enabled:hover { background-color: #f8d7da; }\n.format-btn-csv[_ngcontent-%COMP%]:enabled:hover { background-color: #e2e2e2; }\n.format-btn[_ngcontent-%COMP%]:enabled:hover { transform: translateY(-2px); }\nbutton[_ngcontent-%COMP%]:disabled { opacity: 0.6; cursor: default; }\n\n.modal-footer[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n}\n\n.modal-footer[_ngcontent-%COMP%]   .btn-search[_ngcontent-%COMP%] {\n  background-color: white;\n  color: #dc3545;\n  border: 1px solid #dc3545;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n\n.modal-footer[_ngcontent-%COMP%]   .btn-search[_ngcontent-%COMP%]:hover { background-color: #f8d7da; }\n\n@media (max-width: 480px) {\n  .download-modal[_ngcontent-%COMP%] { padding: 1rem; }\n  .format-grid[_ngcontent-%COMP%] { gap: 0.5rem; }\n  .format-btn[_ngcontent-%COMP%] { padding: 1rem 0.25rem; }\n}"] }); }
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(DownloadFormatPicker, [{
        type: Component,
        args: [{ selector: 'app-download-format-picker', template: "<dialog #dialog class=\"modal-backdrop\" aria-label=\"Download data\" (cancel)=\"busy() && $event.preventDefault()\">\n  <div class=\"download-modal\">\n    <div class=\"modal-header\">\n      <h3>Download data</h3>\n      <p>Choose a file format.</p>\n    </div>\n\n    <div class=\"format-grid\">\n      <button type=\"button\" [disabled]=\"busy() || !hasRows()\" class=\"format-btn format-btn-excel\" (click)=\"download('xlsx')\">\n        <i class=\"bi bi-file-earmark-excel\"></i>\n        <span>Excel</span>\n      </button>\n\n      <button type=\"button\" [disabled]=\"busy() || !hasRows()\" class=\"format-btn format-btn-pdf\" (click)=\"download('pdf')\">\n        <i class=\"bi bi-file-earmark-pdf\"></i>\n        <span>PDF</span>\n      </button>\n\n      <button type=\"button\" [disabled]=\"busy() || !hasRows()\" class=\"format-btn format-btn-csv\" (click)=\"download('csv')\">\n        <i class=\"bi bi-filetype-csv\"></i>\n        <span>CSV</span>\n      </button>\n    </div>\n\n    @if (!hasRows()) {\n      <p class=\"download-status\" role=\"status\">No rows match the current view.</p>\n    }\n    @if (busy()) {\n      <p class=\"download-status\" role=\"status\">Preparing your file\u2026</p>\n    }\n    @if (error()) {\n      <p class=\"download-status text-danger\" role=\"alert\">{{ error() }}</p>\n    }\n    <div class=\"modal-footer\">\n      <button type=\"button\" [disabled]=\"busy()\" class=\"btn-search\" (click)=\"dismiss()\">Cancel</button>\n    </div>\n  </div>\n</dialog>\n", styles: [".modal-backdrop {\n  width: min(600px, 100% - 2rem);\n  max-width: none;\n  padding: 0;\n  border: none;\n  border-radius: 4px;\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);\n}\n\n.modal-backdrop::backdrop {\n  background: rgba(0, 0, 0, 0.4);\n}\n\n.download-modal {\n  background: #ffffff;\n  width: 100%;\n  max-width: 600px;\n  border-radius: 4px;\n  padding: 2.5rem;\n  box-sizing: border-box;\n}\n\n/* Header Section */\n.download-modal .modal-header {\n  margin-bottom: 2rem;\n}\n\n.download-modal .modal-header h3 {\n  font-size: 1.75rem;\n  font-weight: 700;\n  color: #1a1a1a;\n  margin: 0 0 0.75rem 0;\n}\n\n.download-modal .modal-header p {\n  font-size: 1.1rem;\n  color: #333;\n  margin: 0;\n}\n\n/* Grid of Format Buttons */\n.format-grid {\n  display: flex;\n  gap: 1rem;\n  margin-bottom: 2rem;\n}\n\n.format-btn {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  border: 1px solid currentColor;\n  font-family: inherit;\n  border-radius: 4px;\n  padding: 1.5rem 1rem;\n  cursor: pointer;\n  transition: all 0.2s ease;\n}\n\n.format-btn i { font-size: 2rem; color: inherit; }\n.format-btn span { font-size: 1rem; font-weight: 600; }\n.format-btn-excel { background-color: #e8f5e9; color: #28a745; }\n.format-btn-pdf { background-color: #fce8e6; color: #dc3545; }\n.format-btn-csv { background-color: #f2f2f2; color: #6c757d; }\n.format-btn-excel:enabled:hover { background-color: #d4edda; }\n.format-btn-pdf:enabled:hover { background-color: #f8d7da; }\n.format-btn-csv:enabled:hover { background-color: #e2e2e2; }\n.format-btn:enabled:hover { transform: translateY(-2px); }\nbutton:disabled { opacity: 0.6; cursor: default; }\n\n.modal-footer {\n  display: flex;\n  justify-content: flex-end;\n}\n\n.modal-footer .btn-search {\n  background-color: white;\n  color: #dc3545;\n  border: 1px solid #dc3545;\n  padding: 0.5rem 1.5rem;\n  border-radius: 4px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n\n.modal-footer .btn-search:hover { background-color: #f8d7da; }\n\n@media (max-width: 480px) {\n  .download-modal { padding: 1rem; }\n  .format-grid { gap: 0.5rem; }\n  .format-btn { padding: 1rem 0.25rem; }\n}\n"] }]
    }], null, { dialog: [{ type: i0.ViewChild, args: ['dialog', { isSignal: true }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(DownloadFormatPicker, { className: "DownloadFormatPicker", filePath: "app/components/download-format-picker/download-format-picker.ts", lineNumber: 10 }); })();
