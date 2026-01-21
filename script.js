const header = document.getElementById("hero");
const sections = document.querySelectorAll("section");
const buttons = document.querySelectorAll('nav ul li button');

// Click Counter
let clickCount = 0;
const clickCountElement = document.getElementById('clickCount');
clickCountElement.textContent = clickCount;

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        clickCount++;
        clickCountElement.textContent = clickCount;

        let x = e.clientX - e.target.offsetLeft;
        let y = e.clientY - e.target.offsetTop;

        let ripple = document.createElement('span');
        ripple.className = 'ripple';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        this.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

goHome();

function showSection(id) {
    header.classList.add("compact");

    sections.forEach(sec => {
        sec.style.display = "none";
    });

    const activeSection = document.getElementById(id);
    activeSection.style.display = "block";
}

function goHome() {
    header.classList.remove("compact");

    sections.forEach(sec => {
        sec.style.display = "none";
    });
}

const checkbox = document.querySelector('#checkbox');
const htmlElement = document.documentElement;


const savedTheme = localStorage.getItem('theme') || 'dark';
if (savedTheme === 'light') {
    checkbox.checked = true;
    document.body.classList.add('light-mode');
    htmlElement.setAttribute('data-theme', 'light');
} else {
    checkbox.checked = false;
    document.body.classList.remove('light-mode');
    htmlElement.setAttribute('data-theme', 'dark');
}

checkbox.addEventListener('change', function() {
    if (this.checked) {
        document.body.classList.add('light-mode');
        htmlElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.classList.remove('light-mode');
        htmlElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});