class DataTable {
  constructor(tableId, data) {
    this.table = document.getElementById(tableId);
    this.data = data;
    this.render();
  }
  render() {
    const headers = Object.keys(this.data[0]);
    let html = '<thead><tr>';
    headers.forEach(h => html += `<th>${h}</th>`);
    html += '</tr></thead><tbody>';
    this.data.forEach(row => {
      html += '<tr>';
      headers.forEach(h => html += `<td>${row[h]}</td>`);
      html += '</tr>';
    });
    html += '</tbody>';
    this.table.innerHTML = html;
  }
  search(query) {
    const rows = this.table.querySelectorAll('tbody tr');
    rows.forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(query.toLowerCase()) ? '' : 'none';
    });
  }
}
export default DataTable;
