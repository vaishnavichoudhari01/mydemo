// Initialize records from localStorage or use sample data
let activities = JSON.parse(localStorage.getItem('studentActivities')) || [
  {
    id: 1,
    studentName: 'Rohan Kulkarni',
    rollNo: 'IT2026-14',
    activityName: 'State Level Basketball Tournament',
    category: 'Sports',
    activityDate: '2026-11-15',
    status: 'Completed'
  },
  {
    id: 2,
    studentName: 'Priya Deshmukh',
    rollNo: 'CS2026-08',
    activityName: 'AI & Web Dev Workshop',
    category: 'Technical',
    activityDate: '2026-12-05',
    status: 'Ongoing'
  }
];

const form = document.getElementById('activityForm');
const tableBody = document.getElementById('activityTableBody');
const emptyMessage = document.getElementById('emptyMessage');
const searchInput = document.getElementById('searchInput');
const filterCategory = document.getElementById('filterCategory');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');

// Save data to localStorage
function saveToStorage() {
  localStorage.setItem('studentActivities', JSON.stringify(activities));
}

// Update dashboard counters
function updateStats() {
  document.getElementById('totalCount').textContent = activities.length;
  document.getElementById('completedCount').textContent = activities.filter(a => a.status === 'Completed').length;
  document.getElementById('ongoingCount').textContent = activities.filter(a => a.status === 'Ongoing').length;
}

// Render table rows based on search and filter
function renderTable() {
  const query = searchInput.value.toLowerCase();
  const categoryFilter = filterCategory.value;

  const filtered = activities.filter(item => {
    const matchesSearch =
      item.studentName.toLowerCase().includes(query) ||
      item.rollNo.toLowerCase().includes(query) ||
      item.activityName.toLowerCase().includes(query);

    const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  tableBody.innerHTML = '';

  if (filtered.length === 0) {
    emptyMessage.style.display = 'block';
  } else {
    emptyMessage.style.display = 'none';
    filtered.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${item.rollNo}</td>
        <td><strong>${item.studentName}</strong></td>
        <td>${item.activityName}</td>
        <td>${item.category}</td>
        <td>${item.activityDate}</td>
        <td><span class="badge badge-${item.status}">${item.status}</span></td>
        <td>
          <button class="btn btn-edit" onclick="editActivity(${item.id})">Edit</button>
          <button class="btn btn-delete" onclick="deleteActivity(${item.id})">Delete</button>
        </td>
      `;
      tableBody.appendChild(row);
    });
  }

  updateStats();
}

// Handle Add / Update form submission
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const editId = document.getElementById('editId').value;
  const activityData = {
    id: editId ? Number(editId) : Date.now(),
    studentName: document.getElementById('studentName').value.trim(),
    rollNo: document.getElementById('rollNo').value.trim(),
    activityName: document.getElementById('activityName').value.trim(),
    category: document.getElementById('category').value,
    activityDate: document.getElementById('activityDate').value,
    status: document.getElementById('status').value
  };

  if (editId) {
    const index = activities.findIndex(a => a.id === Number(editId));
    activities[index] = activityData;
    resetForm();
  } else {
    activities.unshift(activityData);
    form.reset();
  }

  saveToStorage();
  renderTable();
});

// Populate form for editing
window.editActivity = function (id) {
  const item = activities.find(a => a.id === id);
  if (!item) return;

  document.getElementById('editId').value = item.id;
  document.getElementById('studentName').value = item.studentName;
  document.getElementById('rollNo').value = item.rollNo;
  document.getElementById('activityName').value = item.activityName;
  document.getElementById('category').value = item.category;
  document.getElementById('activityDate').value = item.activityDate;
  document.getElementById('status').value = item.status;

  formTitle.textContent = 'Edit Student Activity';
  submitBtn.textContent = 'Update Activity';
  cancelBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

// Delete record
window.deleteActivity = function (id) {
  if (confirm('Are you sure you want to delete this activity record?')) {
    activities = activities.filter(a => a.id !== id);
    saveToStorage();
    renderTable();
  }
};

// Reset form state
function resetForm() {
  form.reset();
  document.getElementById('editId').value = '';
  formTitle.textContent = 'Log New Student Activity';
  submitBtn.textContent = 'Add Activity';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', renderTable);
filterCategory.addEventListener('change', renderTable);

// Initial render
renderTable();
