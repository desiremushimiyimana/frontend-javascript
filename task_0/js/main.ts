interface Student {
  firstName: string;
  lastName: string;
  age: number;
  location: string;
}

const student1: Student = {
  firstName: 'Alice',
  lastName: 'Johnson',
  age: 20,
  location: 'Kigali',
};

const student2: Student = {
  firstName: 'Bob',
  lastName: 'Smith',
  age: 22,
  location: 'Nairobi',
};

const studentsList: Student[] = [student1, student2];

// Build table and append to body
function buildTable(list: Student[]): HTMLTableElement {
  const table = document.createElement('table');
  table.border = '1';
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  ['First Name', 'Location'].forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
  });
  thead.appendChild(headerRow);
  table.appendChild(thead);

  const tbody = document.createElement('tbody');
  list.forEach(s => {
    const tr = document.createElement('tr');
    const tdName = document.createElement('td');
    tdName.textContent = s.firstName;
    const tdLoc = document.createElement('td');
    tdLoc.textContent = s.location;
    tr.appendChild(tdName);
    tr.appendChild(tdLoc);
    tbody.appendChild(tr);
  });
  table.appendChild(tbody);
  return table;
}

document.addEventListener('DOMContentLoaded', () => {
  const title = document.createElement('h2');
  title.textContent = 'Students';
  document.body.appendChild(title);
  document.body.appendChild(buildTable(studentsList));
});
