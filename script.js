// script.js

// Sample data
const users = JSON.parse(localStorage.getItem('users')) || [];
const massPrograms = [
    { time: '6h00', description: 'Messe en ewe' },
    { time: '8h30', description: 'Messe en ewe et français' },
    { time: '11h00', description: 'Messe en français' },
    { time: '17h00', description: 'Messe en français' },
];

const notices = [
    'Communiqué: Messe de 1ère communion ce dimanche 19 avril 2026, précédée le samedi 18 avril par la cérémonie de baptême.',
];

const readings = [
    {
        title: 'Actes 2,14.22-33',
        content: 'Frères, écoutez : Jésus de Nazareth, homme attesté de Dieu auprès de vous par des miracles, des prodiges et des signes qu’il a accomplis au milieu de vous, selon ce que vous le savez. Vous l’avez livré selon le dessein arrêté et la prescience de Dieu ; vous l’avez crucifié et tué par la main des impies. Mais Dieu l’a ressuscité, en rompant les liens de la mort, car il n’était pas possible qu’elle le retienne. Ce Jésus, Dieu l’a ressuscité ; nous en sommes tous témoins. Exalté à la droite de Dieu, il a reçu du Père l’Esprit Saint qui avait été promis, et il l’a répandu, comme vous le voyez et l’entendez. Parole du Seigneur.'
    },
    {
        title: 'Psaume 16',
        refrain: 'Garde-moi, Seigneur, je cherche refuge en toi.',
        couplets: [
            'Couplet 1 : Je dis au Seigneur : Tu es mon Seigneur, je n’ai rien de bon en dehors de toi.',
            'Couplet 2 : Je pense au Seigneur, et il me tient ; il est à mes côtés, je ne chancellerai pas.',
            'Couplet 3 : Mon cœur est joyeux, ma langue tressaille, et même ma chair reposera en sécurité.',
            'Couplet 4 : Tu me feras connaître le sentier de la vie : plénitude de joie devant ta face, délices éternelles à ta droite.'
        ]
    },
    {
        title: 'Évangile de Jésus-Christ selon saint Matthieu 28,8-15',
        content: 'Les femmes s’en allèrent vite annoncer la nouvelle à ses disciples. Et voici que Jésus vint à leur rencontre et leur dit : “Je vous salue.” Elles s’approchèrent, elles saisirent ses pieds et elles l’adorèrent. Jésus leur dit : “Ne craignez pas ; allez dire à mes frères de se rendre en Galilée ; c’est là qu’ils me verront.” Pendant qu’elles allaient, quelques-uns des gardes allèrent en ville et racontèrent aux principaux sacrificateurs tout ce qui s’était passé. Ceux-ci, après s’être réunis avec les anciens et avoir délibéré, donnèrent une forte somme d’argent aux soldats et leur dirent : “Dites : Ses disciples sont venus de nuit et l’ont volé pendant que nous dormions. Si le gouverneur l’apprend, nous nous tirerons d’affaire et nous vous mettrons à l’abri.” Les soldats prirent l’argent et firent ce qu’on leur avait dit. Et cette parole s’est répandue parmi les Juifs jusqu’à ce jour. Acclamons la parole de Dieu.'
    }
];

const dailyReadingsByDate = {
    '2026-04-13': 'Lecture biblique du jour (lundi de l’Octave de Pâques) : Actes 2,14-33; Psaume 16; Matthieu 28,8-15.',
    '2026-04-19': 'Lecture biblique du jour (dimanche) : Actes 10,34a.37-43; Psaume 118; Jean 20,1-9.',
};

const prayers = [
    'Prière du matin: Notre Père...',
    // Add more
];

// Login functionality
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            window.location.href = 'dashboard.html';
        } else {
            alert('Identifiants incorrects');
        }
    });
}

// Signup functionality
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('new-username').value;
        const password = document.getElementById('new-password').value;
        const email = document.getElementById('email').value;
        const newUser = { username, password, email };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        alert('Inscription réussie. Vous pouvez maintenant vous connecter.');
        toggleForms();
    });
}

// Toggle between login and signup
const signupLink = document.getElementById('signup-link');
if (signupLink) {
    signupLink.addEventListener('click', toggleForms);
}
const loginLink = document.getElementById('login-link');
if (loginLink) {
    loginLink.addEventListener('click', toggleForms);
}

function toggleForms() {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    loginForm.style.display = loginForm.style.display === 'none' ? 'block' : 'none';
    signupForm.style.display = signupForm.style.display === 'none' ? 'block' : 'none';
}

// Check if user is logged in
function checkLogin() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
    }
    return currentUser;
}

// Logout
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Load content functions
function loadMassPrograms() {
    const content = document.getElementById('content');
    content.innerHTML = '<h2>Programmes de Messe</h2><ul>' +
        massPrograms.map(p => `<li>${p.time} - ${p.description}</li>`).join('') +
        '</ul>';
}

function loadNotices() {
    const content = document.getElementById('content');
    content.innerHTML = '<h2>Avis et Communiqués</h2><ul>' +
        notices.map(n => `<li>${n}</li>`).join('') +
        '</ul>';
}

function formatDate(date) {
    return date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

function formatTime(date) {
    return date.toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
}

function getDailyReadings() {
    const today = new Date().toISOString().slice(0, 10);
    return dailyReadingsByDate[today] ||
        'Lecture biblique du jour : Actes 2,14-33; Psaume 16; Matthieu 28,8-15.';
}

function updateClock() {
    const now = new Date();
    const dateElement = document.getElementById('current-date');
    const timeElement = document.getElementById('current-time');
    if (dateElement && timeElement) {
        dateElement.textContent = formatDate(now);
        timeElement.textContent = formatTime(now);
    }
}

function loadReadings() {
    const content = document.getElementById('content');
    const dailyReading = getDailyReadings();
    content.innerHTML = `
        <h2>Lectures</h2>
        <p><strong>Date du jour :</strong> ${formatDate(new Date())}</p>
        <p><strong>Heure actuelle :</strong> ${formatTime(new Date())}</p>
        <p><strong>Lecture biblique du jour :</strong></p>
        <p>${dailyReading}</p>
        <h3>Contenu des lectures</h3>
        ${readings.map(r => `
            <div class="reading-item">
                <h4>${r.title}</h4>
                ${r.refrain ? `<p><strong>Refrain :</strong> ${r.refrain}</p>` : ''}
                ${r.content ? `<p>${r.content}</p>` : ''}
                ${r.couplets ? `<ol>${r.couplets.map(c => `<li>${c}</li>`).join('')}</ol>` : ''}
            </div>
        `).join('')}
    `;
}

function loadPrayers() {
    const content = document.getElementById('content');
    content.innerHTML = '<h2>Prières</h2><ul>' +
        prayers.map(p => `<li>${p}</li>`).join('') +
        '</ul>';
}

function loadDonations() {
    const content = document.getElementById('content');
    content.innerHTML = `
        <h2>Faire un Don à la Paroisse</h2>
        <p>Votre générosité aide à soutenir les activités de la paroisse. Merci pour votre contribution !</p>
        <form id="donationForm">
            <label for="currency">Monnaie:</label>
            <select id="currency" required>
                <option value="FCFA">FCFA</option>
                <option value="EUR">Euro (€)</option>
                <option value="USD">Dollar ($)</option>
            </select>
            <label for="amount">Montant du don:</label>
            <input type="number" id="amount" min="1" required>
            <label for="message">Message (optionnel):</label>
            <textarea id="message" rows="3"></textarea>
            <button type="submit">Faire le Don</button>
        </form>
        <div id="donation-result" style="display: none;">
            <p>Merci pour votre don de <span id="donated-amount"></span> <span id="donated-currency"></span> !</p>
        </div>
    `;
    document.getElementById('donationForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const amount = document.getElementById('amount').value;
        const currency = document.getElementById('currency').value;
        document.getElementById('donated-amount').textContent = amount;
        document.getElementById('donated-currency').textContent = currency;
        document.getElementById('donation-result').style.display = 'block';
        alert('Don simulé avec succès !');
    });
}