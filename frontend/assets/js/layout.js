function loadLayout(activePage) {
    const sidebar = `
    <div class="h-screen w-64 bg-gray-900 text-white fixed flex flex-col">
        <div class="p-6 text-2xl font-bold text-center border-b border-gray-700">GymSys</div>
        <nav class="flex-1 p-4 space-y-2">
            <a href="index.html" class="block py-2 px-4 rounded hover:bg-gray-700 ${activePage === 'dashboard' ? 'bg-gray-800' : ''}">Dashboard</a>
            <a href="clients.html" class="block py-2 px-4 rounded hover:bg-gray-700 ${activePage === 'clients' ? 'bg-gray-800' : ''}">Clients</a>
            <a href="routines.html" class="block py-2 px-4 rounded hover:bg-gray-700 ${activePage === 'routines' ? 'bg-gray-800' : ''}">Routines</a>
        </nav>
        <div class="p-4 border-t border-gray-700 text-sm text-gray-400 text-center">
            &copy; 2024 GymSys
        </div>
    </div>
    `;

    document.getElementById('sidebar-container').innerHTML = sidebar;
}

// Utility to render table rows
function renderTable(containerId, headers, data, mapRowFn) {
    const container = document.getElementById(containerId);
    let html = `
        <table class="w-full text-left border-collapse">
            <thead>
                <tr>
                    ${headers.map(h => `<th class="p-4 border-b border-gray-200 bg-gray-100 font-semibold text-gray-600">${h}</th>`).join('')}
                    <th class="p-4 border-b border-gray-200 bg-gray-100 font-semibold text-gray-600">Actions</th>
                </tr>
            </thead>
            <tbody>
                ${data.map(item => mapRowFn(item)).join('')}
            </tbody>
        </table>
    `;
    container.innerHTML = html;
}
