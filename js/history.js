document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const selectedUser = document.getElementById('selectedUser');
    const userPassword = document.getElementById('userPassword');
    const togglePassword = document.getElementById('togglePassword');
    const validateUser = document.getElementById('validateUser');
    const currentUserDisplay = document.getElementById('currentUserDisplay');
    const activeUserName = document.getElementById('activeUserName');
    const currentUserName = document.getElementById('currentUserName');
    const changeUser = document.getElementById('changeUser');
    const backBtn = document.getElementById('backBtn');
    const noUserSection = document.getElementById('noUserSection');
    const filtersSection = document.getElementById('filtersSection');
    const summarySection = document.getElementById('summarySection');
    const exportSection = document.getElementById('exportSection');
    const recordsSection = document.getElementById('recordsSection');
    
    // Filtros
    const monthFilter = document.getElementById('monthFilter');
    const yearFilter = document.getElementById('yearFilter');
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const applyFilters = document.getElementById('applyFilters');
    const clearFilters = document.getElementById('clearFilters');
    
    // Resumo
    const totalDays = document.getElementById('totalDays');
    const totalHours = document.getElementById('totalHours');
    const averageHours = document.getElementById('averageHours');
    const irregularDays = document.getElementById('irregularDays');
    
    // Exportação
    const exportPDF = document.getElementById('exportPDF');
    const exportExcel = document.getElementById('exportExcel');
    const printReport = document.getElementById('printReport');
    
    // Tabela
    const searchInput = document.getElementById('searchInput');
    const recordsInfo = document.getElementById('recordsInfo');
    const recordsTable = document.getElementById('recordsTable');
    const recordsTableBody = document.getElementById('recordsTableBody');
    const pagination = document.getElementById('pagination');
    const itemsPerPage = document.getElementById('itemsPerPage');
    
    // Modal
    const detailsModal = document.getElementById('detailsModal');
    const overlay = document.getElementById('overlay');
    const closeDetailsModal = document.getElementById('closeDetailsModal');
    const detailsModalBody = document.getElementById('detailsModalBody');
    
    // Variáveis globais
    let activeUser = null;
    let allRecords = [];
    let filteredRecords = [];
    let currentPage = 1;
    let recordsPerPage = 10;
    let sortColumn = 'date';
    let sortDirection = 'desc';
    
    // Dados dos usuários
    const users = {
        'admin': { password: '123456', name: 'Administrador' },
        'funcionario1': { password: '65185759', name: 'João Silva' },
        'funcionario2': { password: 'senha456', name: 'Maria Santos' },
        '001': { password: '123', name: 'Pedro Oliveira' },
        '002': { password: '456', name: 'Ana Costa' }
    };
    
    // Inicializar a página
    init();
    
    function init() {
        setupEventListeners();
        setDefaultFilters();
        showNoUserState();
    }
    
    function setupEventListeners() {
        // Toggle password visibility
        togglePassword.addEventListener('click', function() {
            const type = userPassword.getAttribute('type') === 'password' ? 'text' : 'password';
            userPassword.setAttribute('type', type);
            
            const icon = this.querySelector('i');
            if (type === 'password') {
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            } else {
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            }
        });
        
        // Validar usuário
        validateUser.addEventListener('click', validateUserCredentials);
        
        // Trocar usuário
        changeUser.addEventListener('click', showUserSelection);
        
        // Voltar
        backBtn.addEventListener('click', () => {
            window.location.href = 'dashboard.html';
        });
        
        // Filtros
        applyFilters.addEventListener('click', applyFiltersHandler);
        clearFilters.addEventListener('click', clearFiltersHandler);
        
        // Busca
        searchInput.addEventListener('input', handleSearch);
        
        // Paginação
        itemsPerPage.addEventListener('change', handleItemsPerPageChange);
        
        // Exportação
        exportPDF.addEventListener('click', exportToPDF);
        exportExcel.addEventListener('click', exportToExcel);
        printReport.addEventListener('click', printReportHandler);
        
        // Modal
        closeDetailsModal.addEventListener('click', hideModal);
        overlay.addEventListener('click', hideModal);
        
        // Ordenação da tabela
        const sortableHeaders = recordsTable.querySelectorAll('.sortable');
        sortableHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const column = header.dataset.column;
                handleSort(column);
            });
        });
        
        // Enter key para validar usuário
        userPassword.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                validateUserCredentials();
            }
        });
    }
    
    function validateUserCredentials() {
        const username = selectedUser.value;
        const password = userPassword.value;
        
        if (!username) {
            showErrorMessage('Selecione um usuário!');
            selectedUser.focus();
            return;
        }
        
        if (!password) {
            showErrorMessage('Digite a senha!');
            userPassword.focus();
            return;
        }
        
        if (users[username] && users[username].password === password) {
            activeUser = {
                username: username,
                name: users[username].name
            };
            
            showUserValidated();
            loadUserRecords();
            showSuccessMessage(`Histórico de ${activeUser.name} carregado com sucesso!`);
        } else {
            showErrorMessage('Usuário ou senha incorretos!');
            userPassword.value = '';
            userPassword.focus();
        }
    }
    
    function showUserValidated() {
        // Esconder formulário de seleção
        document.querySelector('.form-row').style.display = 'none';
        
        // Mostrar usuário ativo
        activeUserName.textContent = activeUser.name;
        currentUserName.textContent = activeUser.name;
        currentUserDisplay.style.display = 'block';
        
        // Mostrar seções principais
        noUserSection.style.display = 'none';
        filtersSection.style.display = 'block';
        summarySection.style.display = 'block';
        exportSection.style.display = 'block';
        recordsSection.style.display = 'block';
    }
    
    function showUserSelection() {
        // Limpar dados
        activeUser = null;
        selectedUser.value = '';
        userPassword.value = '';
        
        // Mostrar formulário de seleção
        document.querySelector('.form-row').style.display = 'grid';
        currentUserDisplay.style.display = 'none';
        
        // Mostrar estado sem usuário
        showNoUserState();
        
        selectedUser.focus();
    }
    
    function showNoUserState() {
        currentUserName.textContent = 'Selecione um usuário';
        noUserSection.style.display = 'block';
        filtersSection.style.display = 'none';
        summarySection.style.display = 'none';
        exportSection.style.display = 'none';
        recordsSection.style.display = 'none';
    }
    
    function setDefaultFilters() {
        const now = new Date();
        monthFilter.value = now.getMonth().toString();
        yearFilter.value = now.getFullYear().toString();
    }
    
    function loadUserRecords() {
        if (!activeUser) return;
        
        allRecords = [];
        
        // Buscar todos os registros do usuário no localStorage
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith(`punch_${activeUser.username}_`)) {
                const dateStr = key.replace(`punch_${activeUser.username}_`, '');
                const data = JSON.parse(localStorage.getItem(key));
                
                if (data && Object.keys(data).filter(k => !k.startsWith('_') && k !== 'user' && k !== 'username').length > 0) {
                    const record = {
                        date: dateStr,
                        dateObj: new Date(dateStr + 'T00:00:00'),
                        entrada: data.entrada || '',
                        'almoco-saida': data['almoco-saida'] || '',
                        'almoco-volta': data['almoco-volta'] || '',
                        saida: data.saida || '',
                        user: data.user || activeUser.name,
                        username: data.username || activeUser.username
                    };
                    
                    // Calcular total de horas
                    record.totalHours = calculateWorkHours(record);
                    record.status = getRecordStatus(record);
                    
                    allRecords.push(record);
                }
            }
        }
        
        // Ordenar por data (mais recente primeiro)
        allRecords.sort((a, b) => b.dateObj - a.dateObj);
        
        applyFiltersHandler();
    }
    
    function calculateWorkHours(record) {
        if (!record.entrada || !record.saida) {
            return { hours: 0, minutes: 0, display: '-' };
        }
        
        try {
            const entrada = parseTime(record.entrada);
            const saida = parseTime(record.saida);
            
            let totalMinutes = (saida.hours * 60 + saida.minutes) - (entrada.hours * 60 + entrada.minutes);
            
            // Subtrair tempo de almoço se houver
            if (record['almoco-saida'] && record['almoco-volta']) {
                const almocoSaida = parseTime(record['almoco-saida']);
                const almocoVolta = parseTime(record['almoco-volta']);
                const almocoMinutes = (almocoVolta.hours * 60 + almocoVolta.minutes) - (almocoSaida.hours * 60 + almocoSaida.minutes);
                totalMinutes -= almocoMinutes;
            }
            
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;
            
            return {
                hours: hours,
                minutes: minutes,
                display: `${hours}h ${minutes}m`,
                totalMinutes: totalMinutes
            };
        } catch (error) {
            return { hours: 0, minutes: 0, display: 'Erro', totalMinutes: 0 };
        }
    }
    
    function parseTime(timeString) {
        const [hours, minutes] = timeString.split(':').map(Number);
        return { hours, minutes };
    }
    
    function getRecordStatus(record) {
        if (record.entrada && record.saida) {
            if (record['almoco-saida'] && record['almoco-volta']) {
                return 'Completo';
            } else {
                return 'Sem Almoço';
            }
        } else {
            return 'Incompleto';
        }
    }
    
    function applyFiltersHandler() {
        if (!activeUser || allRecords.length === 0) {
            filteredRecords = [];
            updateDisplay();
            return;
        }
        
        filteredRecords = allRecords.filter(record => {
            // Filtro por mês
            if (monthFilter.value !== '' && record.dateObj.getMonth() !== parseInt(monthFilter.value)) {
                return false;
            }
            
            // Filtro por ano
            if (yearFilter.value !== '' && record.dateObj.getFullYear() !== parseInt(yearFilter.value)) {
                return false;
            }
            
            // Filtro por período
            if (startDate.value) {
                const start = new Date(startDate.value + 'T00:00:00');
                if (record.dateObj < start) return false;
            }
            
            if (endDate.value) {
                const end = new Date(endDate.value + 'T23:59:59');
                if (record.dateObj > end) return false;
            }
            
            // Filtro por busca
            const searchTerm = searchInput.value.toLowerCase();
            if (searchTerm) {
                const dateStr = record.dateObj.toLocaleDateString('pt-BR');
                if (!dateStr.includes(searchTerm)) return false;
            }
            
            return true;
        });
        
        currentPage = 1;
        updateDisplay();
    }
    
    function clearFiltersHandler() {
        monthFilter.value = '';
        yearFilter.value = '';
        startDate.value = '';
        endDate.value = '';
        searchInput.value = '';
        
        applyFiltersHandler();
    }
    
    function handleSearch() {
        applyFiltersHandler();
    }
    
    function handleItemsPerPageChange() {
        recordsPerPage = parseInt(itemsPerPage.value);
        currentPage = 1;
        updateDisplay();
    }
    
    function handleSort(column) {
        if (sortColumn === column) {
            sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
            sortColumn = column;
            sortDirection = 'asc';
        }
        
        filteredRecords.sort((a, b) => {
            let valueA, valueB;
            
            if (column === 'date') {
                valueA = a.dateObj;
                valueB = b.dateObj;
            } else if (column === 'total') {
                valueA = a.totalHours.totalMinutes || 0;
                valueB = b.totalHours.totalMinutes || 0;
            } else {
                valueA = a[column] || '';
                valueB = b[column] || '';
            }
            
            if (valueA < valueB) return sortDirection === 'asc' ? -1 : 1;
            if (valueA > valueB) return sortDirection === 'asc' ? 1 : -1;
            return 0;
        });
        
        updateSortIcons();
        updateDisplay();
    }
    
    function updateSortIcons() {
        const headers = recordsTable.querySelectorAll('.sortable');
        headers.forEach(header => {
            const icon = header.querySelector('i');
            icon.className = 'fas fa-sort';
            
            if (header.dataset.column === sortColumn) {
                icon.className = sortDirection === 'asc' ? 'fas fa-sort-up' : 'fas fa-sort-down';
            }
        });
    }
    
    function updateDisplay() {
        updateSummary();
        updateTable();
        updatePagination();
    }
    
    function updateSummary() {
        if (filteredRecords.length === 0) {
            totalDays.textContent = '0';
            totalHours.textContent = '0h 0m';
            averageHours.textContent = '0h 0m';
            irregularDays.textContent = '0';
            return;
        }
        
        const workDays = filteredRecords.filter(r => r.status !== 'Incompleto').length;
        const totalMinutes = filteredRecords.reduce((sum, record) => {
            return sum + (record.totalHours.totalMinutes || 0);
        }, 0);
        
        const avgMinutes = workDays > 0 ? Math.round(totalMinutes / workDays) : 0;
        const irregular = filteredRecords.filter(r => r.status === 'Incompleto').length;
        
        totalDays.textContent = workDays.toString();
        totalHours.textContent = formatMinutesToHours(totalMinutes);
        averageHours.textContent = formatMinutesToHours(avgMinutes);
        irregularDays.textContent = irregular.toString();
    }
    
    function formatMinutesToHours(minutes) {
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return `${hours}h ${mins}m`;
    }
    
    function updateTable() {
        const startIndex = (currentPage - 1) * recordsPerPage;
        const endIndex = startIndex + recordsPerPage;
        const pageRecords = filteredRecords.slice(startIndex, endIndex);
        
        recordsTableBody.innerHTML = '';
        
        if (pageRecords.length === 0) {
            recordsTableBody.innerHTML = `
                <tr>
                    <td colspan="8" class="no-data">
                        <i class="fas fa-calendar-times"></i>
                        <span>Nenhum registro encontrado</span>
                    </td>
                </tr>
            `;
        } else {
            pageRecords.forEach((record, index) => {
                const row = createTableRow(record, startIndex + index + 1);
                recordsTableBody.appendChild(row);
            });
        }
        
        // Atualizar informações da tabela
        const start = filteredRecords.length > 0 ? startIndex + 1 : 0;
        const end = Math.min(endIndex, filteredRecords.length);
        recordsInfo.textContent = `Mostrando ${start}-${end} de ${filteredRecords.length} registros`;
    }
    
    function createTableRow(record, index) {
        const row = document.createElement('tr');
        
        const statusClass = record.status === 'Completo' ? 'complete' : 
                           record.status === 'Sem Almoço' ? 'no-lunch' : 'incomplete';
        
        row.innerHTML = `
            <td>${record.dateObj.toLocaleDateString('pt-BR')}</td>
            <td>${record.entrada || '-'}</td>
            <td>${record['almoco-saida'] || '-'}</td>
            <td>${record['almoco-volta'] || '-'}</td>
            <td>${record.saida || '-'}</td>
            <td>${record.totalHours.display}</td>
            <td>
                <span class="status-badge ${statusClass}">${record.status}</span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="action-btn view" onclick="showRecordDetails('${record.date}')" title="Ver detalhes">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn edit" onclick="editRecord('${record.date}')" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </td>
        `;
        
        return row;
    }
    
    function updatePagination() {
        const totalPages = Math.ceil(filteredRecords.length / recordsPerPage);
        
        pagination.innerHTML = '';
        
        if (totalPages <= 1) return;
        
        // Botão anterior
        const prevBtn = document.createElement('button');
        prevBtn.className = `page-btn ${currentPage === 1 ? 'disabled' : ''}`;
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.onclick = () => {
            if (currentPage > 1) {
                currentPage--;
                updateDisplay();
            }
        };
        pagination.appendChild(prevBtn);
        
        // Números das páginas
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 2);
        
        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
            pageBtn.textContent = i;
            pageBtn.onclick = () => {
                currentPage = i;
                updateDisplay();
            };
            pagination.appendChild(pageBtn);
        }
        
        // Botão próximo
        const nextBtn = document.createElement('button');
        nextBtn.className = `page-btn ${currentPage === totalPages ? 'disabled' : ''}`;
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.onclick = () => {
            if (currentPage < totalPages) {
                currentPage++;
                updateDisplay();
            }
        };
        pagination.appendChild(nextBtn);
    }
    
    // Funções globais para os botões da tabela
    window.showRecordDetails = function(date) {
        if (!activeUser) return;
        
        const record = filteredRecords.find(r => r.date === date);
        if (!record) return;
        
        const formattedDate = record.dateObj.toLocaleDateString('pt-BR');
        
        detailsModalBody.innerHTML = `
            <div class="details-grid">
                <div class="detail-item">
                    <label>Data:</label>
                    <span>${formattedDate}</span>
                </div>
                <div class="detail-item">
                    <label>Usuário:</label>
                    <span>${record.user}</span>
                </div>
                <div class="detail-item">
                    <label>Entrada:</label>
                    <span>${record.entrada || 'Não registrado'}</span>
                </div>
                <div class="detail-item">
                    <label>Saída Almoço:</label>
                    <span>${record['almoco-saida'] || 'Não registrado'}</span>
                </div>
                <div class="detail-item">
                    <label>Volta Almoço:</label>
                    <span>${record['almoco-volta'] || 'Não registrado'}</span>
                </div>
                <div class="detail-item">
                    <label>Saída:</label>
                    <span>${record.saida || 'Não registrado'}</span>
                </div>
                <div class="detail-item">
                    <label>Total Trabalhado:</label>
                    <span>${record.totalHours.display}</span>
                </div>
                <div class="detail-item">
                    <label>Status:</label>
                    <span class="status-badge ${record.status === 'Completo' ? 'complete' : record.status === 'Sem Almoço' ? 'no-lunch' : 'incomplete'}">${record.status}</span>
                </div>
            </div>
        `;
        
        showModal();
    };
    
    window.editRecord = function(date) {
        showErrorMessage('Funcionalidade de edição será implementada em versão futura.');
    };
    
    function showModal() {
        detailsModal.classList.add('show');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function hideModal() {
        detailsModal.classList.remove('show');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
    }
    
    function exportToPDF() {
        if (!activeUser || filteredRecords.length === 0) {
            showErrorMessage('Não há dados para exportar.');
            return;
        }
        
        showErrorMessage('Exportação para PDF será implementada em versão futura.');
    }
    
    function exportToExcel() {
        if (!activeUser || filteredRecords.length === 0) {
            showErrorMessage('Não há dados para exportar.');
            return;
        }
        
        // Criar CSV
        let csv = 'Data,Usuário,Entrada,Saída Almoço,Volta Almoço,Saída,Total Horas,Status\\n';
        
        filteredRecords.forEach(record => {
            const date = record.dateObj.toLocaleDateString('pt-BR');
            csv += `"${date}","${record.user}","${record.entrada}","${record['almoco-saida']}","${record['almoco-volta']}","${record.saida}","${record.totalHours.display}","${record.status}"\\n`;
        });
        
        // Download do arquivo
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `historico_${activeUser.username}_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        showSuccessMessage('Dados exportados com sucesso!');
    }
    
    function printReportHandler() {
        if (!activeUser || filteredRecords.length === 0) {
            showErrorMessage('Não há dados para imprimir.');
            return;
        }
        
        // Criar janela de impressão
        const printWindow = window.open('', '_blank');
        
        let html = `
            <html>
            <head>
                <title>Histórico de Ponto - ${activeUser.name}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
                    th { background-color: #f2f2f2; }
                    .summary { margin: 20px 0; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>TechCorp Sistemas</h1>
                    <h2>Histórico de Registros de Ponto</h2>
                    <p>Funcionário: ${activeUser.name}</p>
                    <p>Período: ${getFilterPeriodText()}</p>
                </div>
                
                <div class="summary">
                    <h3>Resumo do Período</h3>
                    <p>Dias trabalhados: ${totalDays.textContent}</p>
                    <p>Total de horas: ${totalHours.textContent}</p>
                    <p>Média diária: ${averageHours.textContent}</p>
                    <p>Dias irregulares: ${irregularDays.textContent}</p>
                </div>
                
                <table>
                    <thead>
                        <tr>
                            <th>Data</th>
                            <th>Entrada</th>
                            <th>Saída Almoço</th>
                            <th>Volta Almoço</th>
                            <th>Saída</th>
                            <th>Total Horas</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
        `;
        
        filteredRecords.forEach(record => {
            html += `
                <tr>
                    <td>${record.dateObj.toLocaleDateString('pt-BR')}</td>
                    <td>${record.entrada || '-'}</td>
                    <td>${record['almoco-saida'] || '-'}</td>
                    <td>${record['almoco-volta'] || '-'}</td>
                    <td>${record.saida || '-'}</td>
                    <td>${record.totalHours.display}</td>
                    <td>${record.status}</td>
                </tr>
            `;
        });
        
        html += `
                    </tbody>
                </table>
            </body>
            </html>
        `;
        
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.print();
    }
    
    function getFilterPeriodText() {
        const parts = [];
        
        if (monthFilter.value !== '') {
            const monthNames = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
                              'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
            parts.push(monthNames[parseInt(monthFilter.value)]);
        }
        
        if (yearFilter.value !== '') {
            parts.push(yearFilter.value);
        }
        
        if (startDate.value && endDate.value) {
            const start = new Date(startDate.value).toLocaleDateString('pt-BR');
            const end = new Date(endDate.value).toLocaleDateString('pt-BR');
            parts.push(`${start} a ${end}`);
        }
        
        return parts.length > 0 ? parts.join(' de ') : 'Todos os registros';
    }
    
    function showSuccessMessage(message) {
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #10b981;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    function showErrorMessage(message) {
        const notification = document.createElement('div');
        notification.className = 'error-notification';
        notification.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ef4444;
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
});

// CSS para animações de notificação e estilos adicionais
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .details-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 15px;
        margin: 20px 0;
    }
    
    .detail-item {
        display: flex;
        flex-direction: column;
        gap: 5px;
    }
    
    .detail-item label {
        font-weight: 600;
        color: #374151;
        font-size: 14px;
    }
    
    .detail-item span {
        color: #1f2937;
        font-size: 16px;
    }
    
    .no-data {
        text-align: center;
        padding: 40px 20px;
        color: #64748b;
    }
    
    .no-data i {
        font-size: 48px;
        margin-bottom: 10px;
        opacity: 0.5;
    }
    
    @media (max-width: 768px) {
        .details-grid {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(style);

