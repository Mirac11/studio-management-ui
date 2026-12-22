// Rapor ve bekleyen aidat listesini CSV dosyası olarak indirir (Excel'de açılır).
// Türkçe karakterler bozulmasın diye başa BOM eklenir; ayraç noktalı virgüldür.
export function downloadCsv(fileName, rows) {
  const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const text = rows.map((row) => row.map(escape).join(';')).join('\r\n');
  const blob = new Blob(['\uFEFF' + text], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
}
