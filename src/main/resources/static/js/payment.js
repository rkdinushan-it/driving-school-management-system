let data = [
  { id:'PAY-001', student:'Kamal Perera', lesson:'Practical', method:'Cash', date:'2025-07-20', amount:5000, status:'Paid' },
  { id:'PAY-002', student:'Nimal Jayawardena', lesson:'Theory', method:'Online', date:'2025-07-21', amount:2500, status:'Paid' }
];

// Load table on page load
document.addEventListener('DOMContentLoaded', () => {
  renderTable(data);
});

// Render table
function renderTable(rows) {
  const tbody = document.getElementById('tableBody');
  if (!tbody) return; // prevent error if element missing

  tbody.innerHTML = rows.map(r => `
    <tr>
      <td>${r.id}</td>
      <td>${r.student}</td>
      <td>${r.lesson}</td>
      <td>${r.method}</td>
      <td>${r.date}</td>
      <td style="color:gold; font-weight:bold">
        LKR ${r.amount.toLocaleString()}
      </td>
      <td>${r.status}</td>
      <td>
        <button onclick="deleteRow('${r.id}')"
        style="cursor:pointer; background:none; border:none; color:red">
        🗑
        </button>
      </td>
    </tr>
  `).join('');

  updateStats();
}

// Update stats
function updateStats() {
  const paid = data.filter(r => r.status === 'Paid');
  const total = paid.reduce((s, r) => s + r.amount, 0);

  const totalEl = document.getElementById('totalRevEl');
  const countEl = document.getElementById('paidCountEl');

  if (totalEl) totalEl.textContent = `LKR ${total.toLocaleString()}`;
  if (countEl) countEl.textContent = paid.length;
}

//  FIXED DELETE FUNCTION (missing before)
function deleteRow(id) {
  if (!confirm("Delete this payment?")) return;

  data = data.filter(r => r.id !== id);
  renderTable(data);
  showToast('🗑', 'Payment Deleted');
}

// Modal controls
function openModal() {
  document.getElementById('modalOverlay')?.classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay')?.classList.remove('open');
}

// Add new payment
function confirmRecord() {
  const name = document.getElementById('mStudentName')?.value;
  const amt = parseInt(document.getElementById('mAmount')?.value);

  if (!name || !amt) {
    alert("Enter name and amount");
    return;
  }

  data.unshift({
    id: `PAY-${String(data.length + 1).padStart(3, '0')}`,
    student: name,
    lesson: 'Practical',
    method: 'Cash',
    date: new Date().toISOString().split('T')[0],
    amount: amt,
    status: document.getElementById('mStatus')?.value || 'Paid'
  });

  renderTable(data);
  closeModal();
  showToast('✅', 'Payment Recorded!');
}

// Toast message
function showToast(icon, msg) {
  const t = document.getElementById('toast');
  if (!t) return;

  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastMsg').textContent = msg;

  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// Search filter
function filterTable() {
  const q = document.getElementById('searchInput')?.value.toLowerCase() || "";
  const filtered = data.filter(r =>
    r.student.toLowerCase().includes(q)
  );
  renderTable(filtered);
}