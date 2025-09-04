const form = document.getElementById('ticketForm');
const tableBody = document.querySelector('#ticketsTable tbody');

function loadTickets() {
  fetch('api.php?action=list')
    .then(res => res.json())
    .then(data => {
      tableBody.innerHTML = "";
      data.forEach(ticket => {
        let row = `
          <tr>
            <td>${ticket.id}</td>
            <td>${ticket.title}</td>
            <td>${ticket.department}</td>
            <td>${ticket.priority}</td>
            <td>${ticket.status}</td>
            <td>${ticket.created_at}</td>
            <td>${ticket.end_at ?? ''}</td>
          </tr>
        `;
        tableBody.innerHTML += row;
      });
    });
}

form.addEventListener('submit', e => {
  e.preventDefault();
  const formData = new FormData(form);
  fetch('api.php?action=create', {
    method: 'POST',
    body: formData
  })
  .then(res => res.text())
  .then(() => {
    form.reset();
    loadTickets();
  });
});

loadTickets();
