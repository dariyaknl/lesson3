const title = document.querySelector('#welcome-title');

const nameInput = document.querySelector('#name-input');
const saveNameBtn = document.querySelector('#save-name');

const regForm = document.querySelector('#registration-form');
const passwordInput = document.querySelector('#password');
const passwordMatchError = document.querySelector('#password-match-error');

const savedName = localStorage.getItem('currentUserName');
const savedUser = JSON.parse(localStorage.getItem('userProfile'));

if (savedName) {
    title.textContent = `Привет, ${savedName}!`;
}

if (savedUser) {
    showProfile(savedUser);
}

saveNameBtn.addEventListener('click', () => {
    const name = nameInput.value.trim();
    if (!name) return;

    localStorage.setItem('currentUserName', name);
    title.textContent = `Привет, ${name}!`;
    nameInput.value = '';
});

regForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(regForm);
    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.password2) {
        passwordMatchError.style.display = 'block';
        return;
    }
    passwordMatchError.style.display = 'none';

    const emailRegExp = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegExp.test(data.email)) {
        alert('Некорректный email');
        return;
    }

    const passwordRegExp = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!passwordRegExp.test(data.password)) {
        alert('Слабый пароль');
        return;
    }

    const user = {
        name: data.username,
        email: data.email,
        password: data.password
    };

    localStorage.setItem('currentUserName', user.name);
    localStorage.setItem('userProfile', JSON.stringify(user));

    showProfile(user);
});

function showProfile(user) {
    title.textContent = `Привет, ${user.name}!`;
    regForm.style.display = 'none';

    const oldProfile = document.querySelector('#profile-settings');
    if (oldProfile) oldProfile.remove();

    const section = document.createElement('div');
    section.id = 'profile-settings';
    section.className = 'demo-section';

    section.innerHTML = `
        <h3>Настройки профиля</h3>
        <p>Имя:</p>
        <input type="text" id="edit-name" value="${user.name}">
        <p>Email:</p>
        <input type="email" id="edit-email" value="${user.email}">
        <br><br>
        <button id="save-profile">Сохранить</button>
        <button id="logout-btn" style="background:#dc3545;">Выйти</button>
    `;

    document.body.append(section);

    document.querySelector('#save-profile').addEventListener('click', () => {
        const newName = document.querySelector('#edit-name').value.trim();
        const newEmail = document.querySelector('#edit-email').value.trim();

        if (!newName || !newEmail) {
            alert('Заполните все поля');
            return;
        }

        user.name = newName;
        user.email = newEmail;

        localStorage.setItem('currentUserName', newName);
        localStorage.setItem('userProfile', JSON.stringify(user));

        title.textContent = `Привет, ${newName}!`;
        alert('Данные сохранены');
    });

    document.querySelector('#logout-btn').addEventListener('click', () => {
        localStorage.clear();
        location.reload();
    });
}

passwordInput.addEventListener('input', () => {
    const strong = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    passwordInput.style.border = strong.test(passwordInput.value)
        ? '2px solid green'
        : '2px solid red';
});
