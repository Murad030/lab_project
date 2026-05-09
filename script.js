// --- 3-cü Laboratoriya İşindən qalan funksiyalar ---

// 1. Salamlama düyməsi
const greetBtn = document.getElementById('greetBtn');
const greetText = document.getElementById('greetText');

if (greetBtn) {
    greetBtn.addEventListener('click', function() {
        greetText.textContent = "Salam! Bizim gitara bloquna xoş gəlmisiniz!";
        greetText.style.color = "#5d4037";
        greetText.style.fontWeight = "bold";
    });
}

// 2. Siçanı üzərinə gətirəndə rəngin dəyişməsi (Hover effekti)
const hoverText = document.getElementById('hoverText');
if (hoverText) {
    hoverText.addEventListener('mouseover', function() {
        hoverText.style.color = 'red';
        hoverText.style.fontWeight = 'bold';
    });
    hoverText.addEventListener('mouseout', function() {
        hoverText.style.color = '#3e2723';
        hoverText.style.fontWeight = 'normal';
    });
}

// 3. Yan paneli gizlət/göstər
const toggleBtn = document.getElementById('toggleBtn');
const sidebar = document.getElementById('sidebar');

if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', function() {
        if (sidebar.style.display === 'none') {
            sidebar.style.display = 'block';
        } else {
            sidebar.style.display = 'none';
        }
    });
}

// --- 4-cü Laboratoriya İşi: Dinamik Forma ---

const dynamicForm = document.getElementById('dynamicForm');
const output = document.getElementById('output');

if (dynamicForm) {
    dynamicForm.addEventListener('submit', function(event) {
        // Səhifənin yenilənməsini dayandırırıq
        event.preventDefault();

        // İnputlardan məlumatları alırıq
        const nameValue = document.getElementById('name').value;
        const messageValue = document.getElementById('message').value;

        // Məlumatı səhifəyə dinamik şəkildə əlavə edirik
        output.innerHTML = `<strong>${nameValue}</strong> yazdı: <em>${messageValue}</em> <br> <small>(Səhifə yenilənmədən əlavə edildi)</small>`;

        // Formanı təmizləyirik
        dynamicForm.reset();
    });
}