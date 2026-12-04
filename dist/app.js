const range = document.querySelector('#attention-range');
function setSplit(value) { range.value = value; document.querySelector('.compare-image').style.setProperty('--split', `${value}%`); document.querySelector('#range-output').value = `${value}%`; }
range.addEventListener('input', () => setSplit(range.value));
const comparison = document.querySelector('.compare-image');
comparison.style.touchAction = 'pan-y';
let dragging = false;
function dragSplit(event) { const box = comparison.getBoundingClientRect(); setSplit(Math.max(0, Math.min(100, Math.round((event.clientX - box.left) / box.width * 100)))); }
comparison.addEventListener('pointerdown', event => { if (event.pointerType === 'mouse' && event.button !== 0) return; dragging = true; comparison.setPointerCapture(event.pointerId); dragSplit(event); });
comparison.addEventListener('pointermove', event => { if (dragging) dragSplit(event); });
comparison.addEventListener('pointerup', () => { dragging = false; });
comparison.addEventListener('pointercancel', () => { dragging = false; });

const models = [
  ['Claude 3.7 Sonnet',45.7,28.4,40.5],
  ['GPT-4o',28.2,27.1,32.4],
  ['Gemini 2.5 Pro',51.7,30.9,44.1],
  ['LLaVA-OV-7B',53.3,27.3,43.4],
  ['Qwen2.5-VL-7B',41.0,29.4,47.4],
  ['Qwen3-VL-8B',41.9,32.5,50.5],
  ['InternVL3-8B',55.0,29.2,45.6],
  ['GeoChat',28.1,19.5,22.9],
  ['VHM',24.1,26.7,32.8],
  ['GeoLLaVA-8K',28.4,25.8,51.5],
  ['UHR-BAT',33.3,20.0,48.6],
  ['ZoomSearch',57.6,30.2,48.0],
  ['WeaveEarth',47.2,31.3,49.5],
  ['ZoomEarth',44.0,21.6,39.2],
  ['FOVIS',57.9,34.1,59.7]
];
const columns = {mme:1,lrs:2,xlrs:3};
const chartNames = ['FOVIS','Qwen3-VL-8B','Gemini 2.5 Pro','ZoomSearch','WeaveEarth'];
function renderChart(key) {
  const column = columns[key];
  const selected = chartNames.map(name => models.find(row => row[0] === name)).sort((a,b) => b[column]-a[column]);
  document.querySelector('#bar-chart').innerHTML = selected.map(row => `<div class="bar-row ${row[0] === 'FOVIS' ? 'featured' : row[0] === 'Qwen3-VL-8B' ? 'base' : ''}"><div class="bar-label"><span>${row[0]}${row[0] === 'Qwen3-VL-8B' ? ' · base model' : ''}</span><strong>${row[column].toFixed(1)}</strong></div><div class="bar-track" aria-hidden="true"><div class="bar-fill" style="width:${row[column]/60*100}%"></div></div></div>`).join('');
}
document.querySelector('#benchmark-select').addEventListener('change', event => renderChart(event.target.value));
renderChart('xlrs');
document.querySelector('#results-table-body').innerHTML = models.map(row => `<tr class="${row[0] === 'FOVIS' ? 'highlight' : ''}"><th scope="row">${row[0]}</th>${row.slice(1).map(value => `<td>${value.toFixed(1)}</td>`).join('')}</tr>`).join('');
const tokenGrid = document.querySelector('.token-grid');
for (let i=0;i<54;i++) { const cell = document.createElement('i'); if ([10,11,19,20,33,34,42,43].includes(i)) cell.className = 'selected'; if ([48,49,50,51,52,53].includes(i)) cell.className = 'current'; tokenGrid.append(cell); }
const dialog = document.querySelector('#architecture-dialog');
document.querySelectorAll('[data-open-architecture]').forEach(button => button.addEventListener('click', () => dialog.showModal()));
document.querySelector('#close-architecture').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const b = dialog.getBoundingClientRect(); if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dialog.close(); } });
