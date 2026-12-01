import { Component, ElementRef, signal, viewChild } from '@angular/core';

type DownloadFormat = 'xlsx' | 'pdf' | 'csv';

@Component({
  selector: 'app-download-format-picker',
  templateUrl: './download-format-picker.html',
  styleUrl: './download-format-picker.css',
})
export class DownloadFormatPicker {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private filename = '';
  private headers: string[] = [];
  private rows: string[][] = [];

  protected readonly busy = signal(false);
  protected readonly error = signal('');
  protected readonly hasRows = signal(false);
  protected readonly formats = [
    { extension: 'xlsx', label: 'Excel', icon: 'bi-file-earmark-excel', color: 'success' },
    { extension: 'pdf', label: 'PDF', icon: 'bi-file-earmark-pdf', color: 'danger' },
    { extension: 'csv', label: 'CSV', icon: 'bi-filetype-csv', color: 'primary' },
  ] as const;

  open(table: HTMLTableElement, filename: string): void {
    const header = Array.from(table.tHead?.rows[0]?.cells ?? []);
    this.headers = header.map(cell => cell.textContent.trim());
    this.rows = Array.from(table.tBodies).flatMap(body => Array.from(body.rows))
      .filter(row => row.cells.length === header.length && !row.querySelector('[colspan]'))
      .map(row => Array.from(row.cells, cell => cell.textContent.trim()));
    this.filename = filename;
    this.hasRows.set(this.rows.length > 0);
    this.error.set('');
    this.dialog().nativeElement.showModal();
  }

  protected dismiss(): void {
    if (!this.busy()) this.dialog().nativeElement.close();
  }

  protected async download(format: DownloadFormat): Promise<void> {
    if (this.busy() || !this.hasRows()) return;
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
    } catch {
      this.error.set('Could not create the download. Try again.');
    } finally {
      this.busy.set(false);
    }
  }

  private async createFile(format: DownloadFormat): Promise<Blob> {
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
}
