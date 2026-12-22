export function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number | boolean | null | undefined>>): void {
 const escape = (value: string | number | boolean | null | undefined): string => { const text = String(value ?? ''); return /[;"\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text; };
 const content = `\uFEFF${[headers, ...rows].map(row => row.map(escape).join(';')).join('\r\n')}`; const url = URL.createObjectURL(new Blob([content], { type: 'text/csv;charset=utf-8' })); const link = document.createElement('a'); link.href = url; link.download = filename; link.click(); URL.revokeObjectURL(url);
}
