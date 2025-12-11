async function loadRoutines() {
    const response = await api.get('/routines/');
    const routines = response.data;
    const headers = ['ID', 'Client', 'Routine Name', 'Description'];

    renderTable('routines-table', headers, routines, (r) => `
        <tr class="hover:bg-gray-50 border-b border-gray-100">
            <td class="p-4 text-gray-700">#${r.id}</td>
            <td class="p-4 font-semibold text-blue-600">${r.client_name || 'Unknown'}</td>
            <td class="p-4 font-medium text-gray-900">${r.name}</td>
            <td class="p-4 text-gray-600 truncate max-w-xs">${r.description || '-'}</td>
            <td class="p-4">
                <button class="text-blue-500 hover:text-blue-700 text-sm font-semibold">Edit</button>
            </td>
        </tr>
    `);
}

async function loadClientOptions() {
    const response = await api.get('/clients/');
    const clients = response.data;
    const select = document.getElementById('client_id');
    select.innerHTML = clients.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
}

async function addRoutine(event) {
    event.preventDefault();
    const client_id = document.getElementById('client_id').value;
    const name = document.getElementById('name').value;
    const description = document.getElementById('description').value;

    try {
        await api.post('/routines/', { client_id, name, description });
        document.getElementById('add-routine-form').reset();
        toggleModal('add-routine-modal', false);
        loadRoutines();
    } catch (e) {
        alert('Failed to add routine');
    }
}

function toggleModal(modalId, show) {
    const el = document.getElementById(modalId);
    if (show) {
        el.classList.remove('hidden');
        loadClientOptions(); // Reload clients when opening modal
    }
    else el.classList.add('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    loadLayout('routines');
    loadRoutines();

    document.getElementById('add-routine-form').addEventListener('submit', addRoutine);
});
