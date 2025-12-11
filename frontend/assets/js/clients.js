async function loadClients() {
    const response = await api.get('/clients/');
    const clients = response.data;
    const headers = ['ID', 'Name', 'Email', 'Phone', 'Status', 'Joined'];

    renderTable('clients-table', headers, clients, (client) => `
        <tr class="hover:bg-gray-50 border-b border-gray-100">
            <td class="p-4 text-gray-700">#${client.id}</td>
            <td class="p-4 font-medium text-gray-900">${client.name}</td>
            <td class="p-4 text-gray-600">${client.email || '-'}</td>
            <td class="p-4 text-gray-600">${client.phone || '-'}</td>
            <td class="p-4">
                <span class="px-2 py-1 text-xs rounded-full ${client.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}">
                    ${client.status}
                </span>
            </td>
            <td class="p-4 text-gray-500 text-sm">${new Date(client.joined_date).toLocaleDateString()}</td>
            <td class="p-4">
                <button onclick="deleteClient(${client.id})" class="text-red-500 hover:text-red-700 text-sm font-semibold">Delete</button>
            </td>
        </tr>
    `);
}

async function addClient(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    try {
        await api.post('/clients/', { name, email, phone });
        document.getElementById('add-client-form').reset();
        toggleModal('add-client-modal', false);
        loadClients();
    } catch (e) {
        alert('Failed to add client');
    }
}

async function deleteClient(id) {
    if (!confirm('Are you sure?')) return;
    try {
        await api.delete(`/clients/${id}`);
        loadClients();
    } catch (e) {
        alert('Failed to delete');
    }
}

function toggleModal(modalId, show) {
    const el = document.getElementById(modalId);
    if (show) el.classList.remove('hidden');
    else el.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    loadLayout('clients');
    loadClients();

    document.getElementById('add-client-form').addEventListener('submit', addClient);
});
