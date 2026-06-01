const products = [
    {
        id: 1,
        icon: '📱',
        name: 'Plan App Básico',
        description: 'Acceso a funciones principales de la aplicación de pagos.',
        price: 149
    },
    {
        id: 2,
        icon: '🛡️',
        name: 'Plan Seguro Pro',
        description: 'Incluye validaciones extra y soporte prioritario.',
        price: 249
    },
    {
        id: 3,
        icon: '🏢',
        name: 'Plan Empresa',
        description: 'Solución para equipos con múltiples usuarios.',
        price: 499
    },
    {
        id: 4,
        icon: '⚙️',
        name: 'Servicio Técnico',
        description: 'Revisión y mantenimiento del módulo de pagos.',
        price: 299
    }
];

const initialState = {
    selectedProductId: 2,
    incidentCreated: false,
    jiraStatus: 'To Do',
    slackStep: 0,
    githubFixed: false
};

const slackMessages = {
    incidencias: [
        {
            user: 'DIEGO',
            avatar: 'D',
            time: '14:36',
            text: 'Se creó el canal #incidencias-criticas para reportar errores graves que impiden que la app funcione.'
        }
    ],
    dev: [
        {
            user: 'DIEGO',
            avatar: 'D',
            time: '14:36',
            text: 'Equipo, este canal será usado para comunicación técnica diaria del proyecto App de Pagos.'
        },
        {
            user: 'MARK',
            avatar: 'M',
            time: '14:41',
            text: '@DIEGO se revisará el flujo del botón pagar y el manejo de errores.'
        }
    ],
    stakeholders: [
        {
            user: 'SISTEMA',
            avatar: 'S',
            time: '14:42',
            text: 'Canal creado para informar avances importantes al líder de proyecto y responsables.'
        }
    ]
};

const slackIncidentUpdates = [
    {
        user: 'DIEGO',
        avatar: 'D',
        time: '14:45',
        text: '🚨 Incidencia crítica detectada. Ticket Jira: APP-9. Problema: La app se cierra al pagar. Prioridad: Alta.'
    },
    {
        user: 'EQUIPO DEV',
        avatar: 'ED',
        time: '14:55',
        text: '🧑‍💻 Se creó la rama fix/error-pago en GitHub para corregir el error de pago.'
    },
    {
        user: 'DIEGO',
        avatar: 'D',
        time: '15:10',
        text: '✅ Incidencia resuelta. Ticket APP-9 marcado como Done en Jira. La app ya no se cierra al pagar.'
    }
];

let state = loadState();
let activeChannel = 'incidencias';

function loadState() {
    const saved = localStorage.getItem('appPagosCasoState');
    if (!saved) return { ...initialState };

    try {
        return { ...initialState, ...JSON.parse(saved) };
    } catch {
        return { ...initialState };
    }
}

function saveState() {
    localStorage.setItem('appPagosCasoState', JSON.stringify(state));
}

function resetState() {
    state = { ...initialState };
    saveState();
    renderAll();
}

function money(value) {
    return new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN'
    }).format(value);
}

function getSelectedProduct() {
    return products.find(product => product.id === state.selectedProductId) || products[0];
}

function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.section === sectionId);
    });

    const section = document.getElementById(sectionId);
    if (section) section.classList.add('active');

    document.getElementById('sidebar').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderProducts() {
    const container = document.getElementById('products');
    container.innerHTML = '';

    products.forEach(product => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = `product-card ${product.id === state.selectedProductId ? 'active' : ''}`;
        card.innerHTML = `
            <div class="icon">${product.icon}</div>
            <h4>${product.name}</h4>
            <p>${product.description}</p>
            <div class="price">${money(product.price)}</div>
        `;
        card.addEventListener('click', () => {
            state.selectedProductId = product.id;
            saveState();
            renderProducts();
            renderSelectedProduct();
        });
        container.appendChild(card);
    });
}

function renderSelectedProduct() {
    const product = getSelectedProduct();
    const box = document.getElementById('selectedProductBox');
    box.innerHTML = `
        <strong>${product.icon} ${product.name}</strong>
        <p>${product.description}</p>
        <div class="price">${money(product.price)}</div>
    `;
}

function openModal() {
    document.getElementById('errorModal').classList.add('active');
}

function closeModal() {
    document.getElementById('errorModal').classList.remove('active');
}

function createIncident() {
    state.incidentCreated = true;
    state.jiraStatus = 'To Do';
    state.slackStep = Math.max(state.slackStep, 1);
    saveState();
    renderAll();
}

function processPayment(event) {
    event.preventDefault();

    const statusBox = document.getElementById('paymentStatus');
    const errorToggle = document.getElementById('errorToggle');

    if (errorToggle.checked) {
        statusBox.className = 'status-box error';
        statusBox.innerHTML = `
            <strong>Error:</strong> La app se cierra al pagar.<br>
            Este error debe registrarse como Bug de prioridad Alta.
        `;
        openModal();
        return;
    }

    statusBox.className = 'status-box ok';
    statusBox.innerHTML = `
        <strong>Pago exitoso.</strong><br>
        La corrección funcionó y la app ya no se cierra al pagar.
    `;
}

function getTicketHtml() {
    return `
        <article class="ticket">
            <strong>APP-9</strong>
            <p>Error al procesar pago</p>
            <div class="ticket-meta">
                <span class="chip red">Bug</span>
                <span class="chip red">Prioridad Alta</span>
                <span class="chip">App de pagos</span>
            </div>
        </article>
    `;
}

function renderJira() {
    const todoList = document.getElementById('todoList');
    const progressList = document.getElementById('progressList');
    const doneList = document.getElementById('doneList');

    todoList.innerHTML = '';
    progressList.innerHTML = '';
    doneList.innerHTML = '';

    if (!state.incidentCreated) {
        todoList.innerHTML = `
            <article class="ticket">
                <strong>Sin tickets</strong>
                <p>Procesa un pago con error para crear el Bug APP-9.</p>
            </article>
        `;
        return;
    }

    if (state.jiraStatus === 'To Do') todoList.innerHTML = getTicketHtml();
    if (state.jiraStatus === 'In Progress') progressList.innerHTML = getTicketHtml();
    if (state.jiraStatus === 'Done') doneList.innerHTML = getTicketHtml().replace('Prioridad Alta', 'Done');
}

function moveJiraStatus() {
    if (!state.incidentCreated) {
        createIncident();
    } else if (state.jiraStatus === 'To Do') {
        state.jiraStatus = 'In Progress';
        state.slackStep = Math.max(state.slackStep, 2);
    } else if (state.jiraStatus === 'In Progress') {
        state.jiraStatus = 'Done';
        state.slackStep = Math.max(state.slackStep, 3);
        state.githubFixed = true;
    } else {
        state.jiraStatus = 'To Do';
    }

    saveState();
    renderAll();
}

function renderSlack() {
    const header = document.getElementById('chatHeader');
    const messages = document.getElementById('messages');
    const titleByChannel = {
        incidencias: '# incidencias-criticas',
        dev: '# dev-app',
        stakeholders: '# stakeholders'
    };

    header.textContent = titleByChannel[activeChannel];

    let channelMessages = [...slackMessages[activeChannel]];
    if (activeChannel === 'incidencias') {
        channelMessages = channelMessages.concat(slackIncidentUpdates.slice(0, state.slackStep));
    }

    messages.innerHTML = channelMessages.map(message => `
        <article class="message">
            <div class="avatar">${message.avatar}</div>
            <div class="message-body">
                <div>
                    <strong>${message.user}</strong>
                    <span class="message-time">${message.time}</span>
                </div>
                <p>${message.text}</p>
            </div>
        </article>
    `).join('');
}

function sendSlackUpdate() {
    if (!state.incidentCreated) {
        createIncident();
    } else if (state.slackStep < 3) {
        state.slackStep += 1;
        if (state.slackStep >= 2) state.githubFixed = true;
        if (state.slackStep >= 3) state.jiraStatus = 'Done';
        saveState();
        renderAll();
    }
}

function renderGithub() {
    const branchName = document.getElementById('branchName');
    const codeBlock = document.getElementById('codeBlock');
    const commitList = document.getElementById('commitList');

    if (state.githubFixed) {
        branchName.textContent = 'fix/error-pago';
        codeBlock.innerHTML = `<code>function procesarPago(datosPago) {
    try {
        if (!datosPago || !datosPago.monto) {
            throw new Error('Datos de pago incompletos');
        }

        return {
            ok: true,
            mensaje: 'Pago procesado correctamente'
        };
    } catch (error) {
        return {
            ok: false,
            mensaje: 'No se pudo procesar el pago. Intente nuevamente.'
        };
    }
}</code>`;
        commitList.innerHTML = `
            <article class="commit">
                <strong>APP-9 Corrige error al procesar pago</strong>
                <p>Se agregó validación y manejo de errores para evitar que la app se cierre durante el pago.</p>
            </article>
        `;
    } else {
        branchName.textContent = 'main';
        codeBlock.innerHTML = `<code>function procesarPago(datosPago) {
    // Versión inicial: no controla errores
    return enviarPago(datosPago);
}</code>`;
        commitList.innerHTML = `
            <article class="commit">
                <strong>Sin corrección todavía</strong>
                <p>Crea la rama fix/error-pago para simular el cambio.</p>
            </article>
        `;
    }
}

function createGithubFix() {
    state.githubFixed = true;
    state.jiraStatus = state.jiraStatus === 'To Do' ? 'In Progress' : state.jiraStatus;
    state.slackStep = Math.max(state.slackStep, 2);
    saveState();
    renderAll();
}

function renderTimeline() {
    const timeline = document.getElementById('timeline');
    const items = [
        {
            number: '1',
            title: 'Reporte del usuario',
            text: 'Un integrante actuó como usuario y reportó: “La app se cierra al pagar”.'
        },
        {
            number: '2',
            title: 'Jira — APP-9',
            text: 'Se creó un ticket tipo Bug llamado Error al procesar pago con prioridad Alta.'
        },
        {
            number: '3',
            title: 'Slack — #incidencias-criticas',
            text: 'Se notificó el problema al equipo y se explicó que afecta el flujo principal de pago.'
        },
        {
            number: '4',
            title: 'GitHub — fix/error-pago',
            text: 'Se creó una rama nueva y se hizo un cambio simple en el código para controlar el error.'
        },
        {
            number: '5',
            title: 'Commit con ID del ticket',
            text: 'El commit incluyó el ID APP-9 para relacionar el cambio de código con el ticket de Jira.'
        },
        {
            number: '6',
            title: 'Cierre del ciclo',
            text: 'El ticket se marcó como Done en Jira y se confirmó en Slack que el problema fue resuelto.'
        }
    ];

    timeline.innerHTML = items.map(item => `
        <article class="timeline-item">
            <div class="timeline-dot">${item.number}</div>
            <div class="timeline-content">
                <h3>${item.title}</h3>
                <p>${item.text}</p>
            </div>
        </article>
    `).join('');
}

function renderAll() {
    renderProducts();
    renderSelectedProduct();
    renderJira();
    renderSlack();
    renderGithub();
    renderTimeline();
}

function initEvents() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => showSection(link.dataset.section));
    });

    document.querySelectorAll('[data-go]').forEach(button => {
        button.addEventListener('click', () => showSection(button.dataset.go));
    });

    document.querySelectorAll('.slack-channel').forEach(button => {
        button.addEventListener('click', () => {
            document.querySelectorAll('.slack-channel').forEach(channel => channel.classList.remove('active'));
            button.classList.add('active');
            activeChannel = button.dataset.channel;
            renderSlack();
        });
    });

    document.getElementById('menuBtn').addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
    });

    document.getElementById('resetBtn').addEventListener('click', resetState);
    document.getElementById('paymentForm').addEventListener('submit', processPayment);
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('createIncidentBtn').addEventListener('click', () => {
        createIncident();
        closeModal();
        showSection('jira');
    });
    document.getElementById('goJiraBtn').addEventListener('click', () => {
        closeModal();
        showSection('jira');
    });
    document.getElementById('moveJiraBtn').addEventListener('click', moveJiraStatus);
    document.getElementById('sendSlackBtn').addEventListener('click', sendSlackUpdate);
    document.getElementById('createGithubBtn').addEventListener('click', createGithubFix);
}

initEvents();
renderAll();
