document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const currentDate = document.getElementById('currentDate');
    const currentTime = document.getElementById('currentTime');
    const selectedUser = document.getElementById('selectedUser');
    const userPassword = document.getElementById('userPassword');
    const togglePassword = document.getElementById('togglePassword');
    const validateUser = document.getElementById('validateUser');
    const currentUserDisplay = document.getElementById('currentUserDisplay');
    const activeUserName = document.getElementById('activeUserName');
    const changeUser = document.getElementById('changeUser');
    const punchButtons = document.getElementById('punchButtons');
    const userRequiredMessage = document.getElementById('userRequiredMessage');
    const confirmModal = document.getElementById('confirmModal');
    const overlay = document.getElementById('overlay');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const confirmBtn = document.getElementById('confirmBtn');
    const confirmMessage = document.getElementById('confirmMessage');
    const confirmTime = document.getElementById('confirmTime');
    const confirmUser = document.getElementById('confirmUser');
    const todayRecords = document.getElementById('todayRecords');
    const saveRecords = document.getElementById('saveRecords');
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonth = document.getElementById('currentMonth');
    const prevMonth = document.getElementById('prevMonth');
    const nextMonth = document.getElementById('nextMonth');
    const viewHistory = document.getElementById('viewHistory');
    const exportData = document.getElementById('exportData');
    const printReport = document.getElementById('printReport');
    
    // Variáveis globais
    let currentCalendarDate = new Date();
    let pendingPunchType = null;
    let pendingPunchTime = null;
    let activeUser = null;
    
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
        updateDateTime();
        generateCalendar();
        setupEventListeners();
        
        // Atualizar horário a cada segundo
        setInterval(updateDateTime, 1000);
    }
    
    function updateDateTime() {
        const now = new Date();
        
        // Atualizar data
        const dateOptions = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        currentDate.textContent = now.toLocaleDateString('pt-BR', dateOptions);
        
        // Atualizar horário
        const timeOptions = { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        };
        currentTime.textContent = now.toLocaleTimeString('pt-BR', timeOptions);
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
        
        // Botões de registro de ponto
        const punchBtns = document.querySelectorAll('.punch-btn');
        punchBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (!activeUser) {
                    showErrorMessage('Selecione e valide um usuário primeiro!');
                    return;
                }
                const type = btn.dataset.type;
                showPunchModal(type);
            });
        });
        
        // Modal
        closeModal.addEventListener('click', hideModal);
        cancelBtn.addEventListener('click', hideModal);
        confirmBtn.addEventListener('click', confirmPunch);
        overlay.addEventListener('click', hideModal);
        
        // Calendário
        prevMonth.addEventListener('click', () => navigateMonth(-1));
        nextMonth.addEventListener('click', () => navigateMonth(1));
        
        // Ações rápidas
        viewHistory.addEventListener('click', () => {
            window.location.href = 'history.html';
        });
        
        exportData.addEventListener('click', exportTodayData);
        printReport.addEventListener('click', printTodayReport);
        
        // Salvar registros
        saveRecords.addEventListener('click', saveTodayRecords);
        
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
            updateTodayRecords();
            updateCalendar();
            showSuccessMessage(`Usuário ${activeUser.name} validado com sucesso!`);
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
        currentUserDisplay.style.display = 'block';
        
        // Mostrar botões de registro
        punchButtons.style.display = 'grid';
        userRequiredMessage.style.display = 'none';
    }
    
    function showUserSelection() {
        // Limpar dados
        activeUser = null;
        selectedUser.value = '';
        userPassword.value = '';
        
        // Mostrar formulário de seleção
        document.querySelector('.form-row').style.display = 'grid';
        currentUserDisplay.style.display = 'none';
        
        // Esconder botões de registro
        punchButtons.style.display = 'none';
        userRequiredMessage.style.display = 'flex';
        
        // Atualizar visualizações
        updateTodayRecords();
        updateCalendar();
        
        selectedUser.focus();
    }
    
    function showPunchModal(type) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('pt-BR', { 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        });
        
        const messages = {
            'entrada': 'Confirmar registro de entrada?',
            'almoco-saida': 'Confirmar saída para almoço?',
            'almoco-volta': 'Confirmar volta do almoço?',
            'saida': 'Confirmar registro de saída?'
        };
        
        pendingPunchType = type;
        pendingPunchTime = timeString;
        
        confirmMessage.textContent = messages[type];
        confirmTime.textContent = timeString;
        confirmUser.textContent = activeUser.name;
        
        showModal();
    }
    
    function showModal() {
        confirmModal.classList.add('show');
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
    
    function hideModal() {
        confirmModal.classList.remove('show');
        overlay.classList.remove('show');
        document.body.style.overflow = '';
        pendingPunchType = null;
        pendingPunchTime = null;
    }
    
    function confirmPunch() {
        if (!pendingPunchType || !pendingPunchTime || !activeUser) return;
        
        const today = new Date().toISOString().split('T')[0];
        const storageKey = `punch_${activeUser.username}_${today}`;
        let todayData = JSON.parse(localStorage.getItem(storageKey)) || {};
        
        // Verificar se já existe registro para este tipo hoje
        if (todayData[pendingPunchType]) {
            showErrorMessage('Já existe um registro deste tipo para hoje!');
            hideModal();
            return;
        }
        
        // Salvar o registro
        todayData[pendingPunchType] = pendingPunchTime;
        todayData.user = activeUser.name;
        todayData.username = activeUser.username;
        localStorage.setItem(storageKey, JSON.stringify(todayData));
        
        // Atualizar a visualização
        updateTodayRecords();
        updateCalendar();
        
        // Mostrar mensagem de sucesso
        showSuccessMessage(`Registro de ${getPunchTypeName(pendingPunchType)} confirmado para ${activeUser.name}!`);
        
        hideModal();
    }
    
    function getPunchTypeName(type) {
        const names = {
            'entrada': 'entrada',
            'almoco-saida': 'saída para almoço',
            'almoco-volta': 'volta do almoço',
            'saida': 'saída'
        };
        return names[type] || type;
    }
    
    function updateTodayRecords() {
        if (!activeUser) {
            todayRecords.innerHTML = `
                <div class="no-records">
                    <i class="fas fa-calendar-day"></i>
                    <p>Selecione um usuário para ver os registros</p>
                </div>
            `;
            saveRecords.style.display = 'none';
            return;
        }
        
        const today = new Date().toISOString().split('T')[0];
        const storageKey = `punch_${activeUser.username}_${today}`;
        const todayData = JSON.parse(localStorage.getItem(storageKey)) || {};
        
        if (Object.keys(todayData).filter(key => !key.startsWith('_') && key !== 'user' && key !== 'username').length === 0) {
            todayRecords.innerHTML = `
                <div class="no-records">
                    <i class="fas fa-calendar-day"></i>
                    <p>Nenhum registro encontrado para ${activeUser.name} hoje</p>
                </div>
            `;
            saveRecords.style.display = 'none';
        } else {
            const recordsHtml = generateRecordsHtml(todayData);
            todayRecords.innerHTML = recordsHtml;
            saveRecords.style.display = 'block';
        }
    }
    
    function generateRecordsHtml(data) {
        const types = [
            { key: 'entrada', label: 'Entrada', icon: 'sign-in-alt' },
            { key: 'almoco-saida', label: 'Saída Almoço', icon: 'utensils' },
            { key: 'almoco-volta', label: 'Volta Almoço', icon: 'coffee' },
            { key: 'saida', label: 'Saída', icon: 'sign-out-alt' }
        ];
        
        let html = '<div class="records-grid">';
        
        types.forEach(type => {
            if (data[type.key]) {
                html += `
                    <div class="record-item">
                        <div class="label">
                            <i class="fas fa-${type.icon}"></i>
                            ${type.label}
                        </div>
                        <div class="time">${data[type.key]}</div>
                    </div>
                `;
            }
        });
        
        html += '</div>';
        
        // Calcular total de horas se tiver entrada e saída
        if (data.entrada && data.saida) {
            const totalHours = calculateWorkHours(data);
            html += `
                <div class="total-hours">
                    <strong>Total trabalhado: ${totalHours}</strong>
                </div>
            `;
        }
        
        return html;
    }
    
    function calculateWorkHours(data) {
        try {
            const entrada = parseTime(data.entrada);
            const saida = parseTime(data.saida);
            
            let totalMinutes = (saida.hours * 60 + saida.minutes) - (entrada.hours * 60 + entrada.minutes);
            
            // Subtrair tempo de almoço se houver
            if (data['almoco-saida'] && data['almoco-volta']) {
                const almocoSaida = parseTime(data['almoco-saida']);
                const almocoVolta = parseTime(data['almoco-volta']);
                const almocoMinutes = (almocoVolta.hours * 60 + almocoVolta.minutes) - (almocoSaida.hours * 60 + almocoSaida.minutes);
                totalMinutes -= almocoMinutes;
            }
            
            const hours = Math.floor(totalMinutes / 60);
            const minutes = totalMinutes % 60;
            
            return `${hours}h ${minutes}m`;
        } catch (error) {
            return 'Erro no cálculo';
        }
    }
    
    function parseTime(timeString) {
        const [hours, minutes] = timeString.split(':').map(Number);
        return { hours, minutes };
    }
    
    function generateCalendar() {
        const year = currentCalendarDate.getFullYear();
        const month = currentCalendarDate.getMonth();
        
        // Atualizar título do mês
        const monthNames = [
            'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
            'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
        ];
        currentMonth.textContent = `${monthNames[month]} ${year}`;
        
        // Gerar grid do calendário
        let html = '';
        
        // Cabeçalho dos dias da semana
        const dayHeaders = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
        dayHeaders.forEach(day => {
            html += `<div class="calendar-day header">${day}</div>`;
        });
        
        // Primeiro dia do mês e último dia do mês anterior
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const startDate = new Date(firstDay);
        startDate.setDate(startDate.getDate() - firstDay.getDay());
        
        // Gerar 42 dias (6 semanas)
        for (let i = 0; i < 42; i++) {
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + i);
            
            const isCurrentMonth = currentDate.getMonth() === month;
            const isToday = isToday_(currentDate);
            const hasRecords = hasRecordsForDate(currentDate);
            
            let classes = 'calendar-day';
            if (!isCurrentMonth) classes += ' other-month';
            if (isToday) classes += ' today';
            if (hasRecords) classes += ' has-records';
            
            html += `<div class="${classes}" data-date="${currentDate.toISOString().split('T')[0]}">${currentDate.getDate()}</div>`;
        }
        
        calendarGrid.innerHTML = html;
        
        // Adicionar event listeners aos dias
        const calendarDays = calendarGrid.querySelectorAll('.calendar-day:not(.header)');
        calendarDays.forEach(day => {
            day.addEventListener('click', () => {
                const date = day.dataset.date;
                if (date && activeUser) {
                    showDayDetails(date);
                }
            });
        });
    }
    
    function isToday_(date) {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    }
    
    function hasRecordsForDate(date) {
        if (!activeUser) return false;
        
        const dateString = date.toISOString().split('T')[0];
        const storageKey = `punch_${activeUser.username}_${dateString}`;
        const data = localStorage.getItem(storageKey);
        return data && Object.keys(JSON.parse(data)).filter(key => !key.startsWith('_') && key !== 'user' && key !== 'username').length > 0;
    }
    
    function navigateMonth(direction) {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + direction);
        generateCalendar();
    }
    
    function updateCalendar() {
        generateCalendar();
    }
    
    function showDayDetails(date) {
        if (!activeUser) return;
        
        const storageKey = `punch_${activeUser.username}_${date}`;
        const data = JSON.parse(localStorage.getItem(storageKey)) || {};
        const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('pt-BR');
        
        if (Object.keys(data).filter(key => !key.startsWith('_') && key !== 'user' && key !== 'username').length === 0) {
            alert(`Nenhum registro encontrado para ${activeUser.name} em ${formattedDate}`);
            return;
        }
        
        let message = `Registros de ${activeUser.name} em ${formattedDate}:\\n\\n`;
        
        if (data.entrada) message += `Entrada: ${data.entrada}\\n`;
        if (data['almoco-saida']) message += `Saída Almoço: ${data['almoco-saida']}\\n`;
        if (data['almoco-volta']) message += `Volta Almoço: ${data['almoco-volta']}\\n`;
        if (data.saida) message += `Saída: ${data.saida}\\n`;
        
        if (data.entrada && data.saida) {
            const totalHours = calculateWorkHours(data);
            message += `\\nTotal trabalhado: ${totalHours}`;
        }
        
        alert(message);
    }
    
    function saveTodayRecords() {
        if (!activeUser) return;
        
        const today = new Date().toISOString().split('T')[0];
        const storageKey = `punch_${activeUser.username}_${today}`;
        const todayData = JSON.parse(localStorage.getItem(storageKey)) || {};
        
        if (Object.keys(todayData).filter(key => !key.startsWith('_') && key !== 'user' && key !== 'username').length === 0) {
            showErrorMessage('Não há registros para salvar hoje.');
            return;
        }
        
        // Adicionar timestamp de salvamento
        todayData._saved = new Date().toISOString();
        localStorage.setItem(storageKey, JSON.stringify(todayData));
        
        showSuccessMessage(`Registros de ${activeUser.name} salvos com sucesso!`);
    }
    
    function exportTodayData() {
        if (!activeUser) {
            showErrorMessage('Selecione um usuário primeiro!');
            return;
        }
        
        const today = new Date().toISOString().split('T')[0];
        const storageKey = `punch_${activeUser.username}_${today}`;
        const todayData = JSON.parse(localStorage.getItem(storageKey)) || {};
        
        if (Object.keys(todayData).filter(key => !key.startsWith('_') && key !== 'user' && key !== 'username').length === 0) {
            showErrorMessage('Não há dados para exportar hoje.');
            return;
        }
        
        // Criar CSV
        let csv = `Usuário,Tipo,Horário\\n`;
        if (todayData.entrada) csv += `${activeUser.name},Entrada,${todayData.entrada}\\n`;
        if (todayData['almoco-saida']) csv += `${activeUser.name},Saída Almoço,${todayData['almoco-saida']}\\n`;
        if (todayData['almoco-volta']) csv += `${activeUser.name},Volta Almoço,${todayData['almoco-volta']}\\n`;
        if (todayData.saida) csv += `${activeUser.name},Saída,${todayData.saida}\\n`;
        
        // Download do arquivo
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ponto_${activeUser.username}_${today}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
        
        showSuccessMessage('Dados exportados com sucesso!');
    }
    
    function printTodayReport() {
        if (!activeUser) {
            showErrorMessage('Selecione um usuário primeiro!');
            return;
        }
        
        const today = new Date().toISOString().split('T')[0];
        const storageKey = `punch_${activeUser.username}_${today}`;
        const todayData = JSON.parse(localStorage.getItem(storageKey)) || {};
        
        if (Object.keys(todayData).filter(key => !key.startsWith('_') && key !== 'user' && key !== 'username').length === 0) {
            showErrorMessage('Não há dados para imprimir hoje.');
            return;
        }
        
        // Criar janela de impressão
        const printWindow = window.open('', '_blank');
        const formattedDate = new Date().toLocaleDateString('pt-BR');
        
        let html = `
            <html>
            <head>
                <title>Relatório de Ponto - ${formattedDate}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .header { text-align: center; margin-bottom: 30px; }
                    .record { margin: 10px 0; padding: 10px; border: 1px solid #ddd; }
                    .total { font-weight: bold; margin-top: 20px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>TechCorp Sistemas</h1>
                    <h2>Relatório de Ponto</h2>
                    <p>Funcionário: ${activeUser.name}</p>
                    <p>Data: ${formattedDate}</p>
                </div>
        `;
        
        if (todayData.entrada) html += `<div class="record">Entrada: ${todayData.entrada}</div>`;
        if (todayData['almoco-saida']) html += `<div class="record">Saída Almoço: ${todayData['almoco-saida']}</div>`;
        if (todayData['almoco-volta']) html += `<div class="record">Volta Almoço: ${todayData['almoco-volta']}</div>`;
        if (todayData.saida) html += `<div class="record">Saída: ${todayData.saida}</div>`;
        
        if (todayData.entrada && todayData.saida) {
            const totalHours = calculateWorkHours(todayData);
            html += `<div class="total">Total trabalhado: ${totalHours}</div>`;
        }
        
        html += '</body></html>';
        
        printWindow.document.write(html);
        printWindow.document.close();
        printWindow.print();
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

// CSS para animações de notificação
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
    
    .total-hours {
        margin-top: 15px;
        padding: 15px;
        background: #f0f9ff;
        border: 1px solid #0ea5e9;
        border-radius: 8px;
        text-align: center;
        color: #0c4a6e;
    }
`;
document.head.appendChild(style);

