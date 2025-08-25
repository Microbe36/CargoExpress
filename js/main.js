
////////////////////ПЛАВНЫЙ СКРОЛЛ
document.querySelectorAll('.links-scroll').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        targetElement.scrollIntoView({ behavior: 'smooth' });
    });
});



///////////МОДАЛКА ПЕРЕЗВОНИТЕ МНЕ
var modal = document.getElementById("modal");
var btn = document.getElementById("openModal");
var span = document.getElementsByClassName("close")[0];
var form = document.getElementById("callOrderForm");
var formContent = document.getElementById("formContent");
var successMessage = document.getElementById("successMessage");
var commonError = document.getElementById("commonError");

btn.onclick = function () {
    modal.style.display = "block";
    form.reset();
    formContent.style.display = "block";
    successMessage.style.display = "none";
    commonError.style.display = "none";
    document.getElementById("name").classList.remove("invalid");
    document.getElementById("phone").classList.remove("invalid");
}

span.onclick = function () {
    modal.style.display = "none";
}

window.onclick = function (event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

function validateForm() {
    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var isValid = true;
    var errorMessage = "";

    if (name === "") {
        errorMessage = "Пожалуйста, введите ваше имя";
        document.getElementById("name").classList.add("invalid");
        isValid = false;
    } else if (!/^[a-zA-Zа-яА-ЯёЁ\s]+$/.test(name)) {
        errorMessage = "Имя может содержать только буквы и пробелы";
        document.getElementById("name").classList.add("invalid");
        isValid = false;
    }

    if (isValid) {
        if (phone === "") {
            errorMessage = "Пожалуйста, введите ваш номер телефона";
            document.getElementById("phone").classList.add("invalid");
            isValid = false;
        } else if (!/^[\d\+\(\)\s-]+$/.test(phone)) {
            errorMessage = "Номер телефона может содержать только цифры, +, -, () и пробелы";
            document.getElementById("phone").classList.add("invalid");
            isValid = false;
        } else if (phone.replace(/\D/g, '').length < 10) {
            errorMessage = "Номер телефона должен содержать не менее 10 цифр";
            document.getElementById("phone").classList.add("invalid");
            isValid = false;
        }
    }

    if (!isValid) {
        commonError.textContent = errorMessage;
        commonError.style.display = "block";
    } else {
        commonError.style.display = "none";
    }

    return isValid;
}

form.onsubmit = function (event) {
    event.preventDefault();

    if (validateForm()) {
        formContent.style.display = "none";
        successMessage.style.display = "block";
    }
}





////////////////КАК ПРОИСХОДИТ РАБОТА

const workData = [
    {
        id: 1,
        image: "img/work/1.png",
        title: "Заявка",
        description: "Оставьте заявку или позвоните нам",
    },
    {
        id: 2,
        image: "img/work/2.png",
        title: "Подписание договора",
        description: "Согласовываем детали и подписываем договор",
    },
    {
        id: 3,
        image: "img/work/3.png",
        title: "Доставка",
        description: "Доставляем ваш груз в срок",
    },
    {
        id: 4,
        image: "img/work/4.png",
        title: "Оплата",
        description: "Оплачивайте работу после получения груза",
    },
];

const workList = document.querySelector('.work__items');

workList.innerHTML = workData.map(work => `
    <div class="work__item">
        <div class="work__item-image">
            <img src="${work.image}" alt="">
        </div>
        <div class="work__item-title">
            ${work.title}
        </div>
        <div class="work__item-text">
            ${work.description}
        </div>
    </div>
`).join('');







/////////////////УСЛУГИ

const servicesData = [
    {
        id: 1,
        image: "img/services/1.jpg",
        title: "Автомобильные перевозки",
        desc: "Быстрый и надежный способ доставки грузов по суше. Наш флот грузовиков оснащен современными системами навигации и отслеживания, чтобы обеспечить безопасность и целостность вашего груза.",
        price: "от 50000 ₽",
    },
    {
        id: 2,
        image: "img/services/2.jpg",
        title: "Контейнерные перевозки",
        desc: "Экономичный и надежный способ доставки крупных партий грузов морским транспортом. Мы предлагаем контейнеры различных типов и размеров, чтобы удовлетворить любые требования наших клиентов.",
        price: "от 50000 ₽",
    }, {
        id: 3,
        image: "img/services/3.jpg",
        title: "Авиаперевозки",
        desc: "Самый быстрый способ доставки грузов на дальние расстояния. Мы сотрудничаем с ведущими авиакомпаниями, чтобы обеспечить надежную и быструю доставку вашего груза в любую точку мира.",
        price: "от 50000 ₽",
    },
];
const servicesList = document.querySelector('.services__list');

servicesList.innerHTML = servicesData.map(service => `
        <div class="services__list-serv">
            <div class="services__list-serv-iamge">
                <img src="${service.image}" alt="${service.title}">
            </div>
            <div class="services__list-serv-title">
                ${service.title}
            </div>
            <div class="services__list-serv-text">
                ${service.desc}
            </div>
            <div class="services__list-serv-bottom">
                <div class="services__list-serv-bottom-btn">
                    <a class="links-scroll" href="#contacts">Оставить заявку</a>
                </div>
                <div class="services__list-serv-bottom-price">
                    ${service.price}
                </div>
            </div>
        </div>
    `).join('');




///////////////////////////РАСЧЁТ СТОИМОСТИ

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('calculationForm');
    const steps = Array.from(document.querySelectorAll('.step'));
    let currentStep = 0;

    const formData = {
        vid: '',
        ves: '',
        deliveryType: '',
        otkuda: '',
        kuda: '',
        message: '',
        phone: '',
        name: ''
    };

    function showStep(index) {
        steps.forEach((step, i) => {
            step.style.display = i === index ? 'block' : 'none';
        });
        currentStep = index;
        clearAllErrors();
        clearFormMessage();
    }

    function clearAllErrors() {
        const errors = form.querySelectorAll('.error-message');
        errors.forEach(e => e.textContent = '');
    }

    function clearFormMessage() {
        const formMessage = form.querySelector('.form-message');
        if (formMessage) formMessage.textContent = '';
    }

    function showError(inputName, message) {
        const errorDiv = form.querySelector(`.error-message[data-for="${inputName}"]`);
        if (errorDiv) errorDiv.textContent = message;
    }

    function validateStep(index) {
        clearAllErrors();
        let valid = true;

        const inputs = steps[index].querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            const val = input.value.trim();

            if (input.hasAttribute('required') && !val) {
                showError(input.name, 'Пожалуйста, заполните это поле');
                if (valid) input.focus();
                valid = false;
                return;
            }

            if (input.name === 'phone' && val) {
                const pattern1 = /^\+7\s?\(\d{3}\)\s?\d{3}-\d{2}-\d{2}$/;
                const pattern2 = /^8\d{10}$/;
                if (!pattern1.test(val) && !pattern2.test(val)) {
                    showError('phone', 'Введите телефон в формате +7 (999) 999-99-99 или 89999999999');
                    if (valid) input.focus();
                    valid = false;
                }
            }
        });

        return valid;
    }

    const nextBtn1 = document.getElementById('nextBtn1');
    const nextBtn2 = document.getElementById('nextBtn2');
    const prevBtn2 = document.getElementById('prevBtn2');
    const prevBtn3 = document.getElementById('prevBtn3');

    nextBtn1.addEventListener('click', () => {
        if (!validateStep(0)) return;
        formData.vid = form.vid.value.trim();
        formData.ves = form.ves.value.trim();
        formData.deliveryType = form.deliveryType.value;
        showStep(1);
    });

    nextBtn2.addEventListener('click', () => {
        if (!validateStep(1)) return;
        formData.otkuda = form.otkuda.value.trim();
        formData.kuda = form.kuda.value.trim();
        formData.message = form.message.value.trim();
        showStep(2);
    });

    prevBtn2.addEventListener('click', () => {
        showStep(0);
    });

    prevBtn3.addEventListener('click', () => {
        showStep(1);
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateStep(2)) return;

        formData.phone = form.phone.value.trim();
        formData.name = form.name.value.trim();

        console.log('данные с формы:', formData);
        form.style.display = 'none';
        document.getElementById('formSuccessMessage').style.display = 'block';
    });

    showStep(0);
});


///////////////////// FAQ
const faqData = [
    {
        question: "Как долго занимает доставка груза?",
        answer: "Время доставки зависит от выбранного метода (грузовик, авиаперевозка или морская контейнерная перевозка) и расстояния. Обычно, грузовики обеспечивают доставку в пределах нескольких дней, авиаперевозки - в течение 24-48 часов, а морская доставка может занять от нескольких дней до нескольких недель."
    },
    {
        question: "Как я могу отслеживать свой груз?",
        answer: "Вы можете отслеживать свой груз с помощью предоставленных нами систем отслеживания, которые позволяют видеть местоположение и статус доставки в режиме реального времени."
    },
    {
        question: "Что происходит, если груз поврежден или потерян?",
        answer: "В случае повреждения или потери груза мы осуществляем полное расследование и компенсируем убытки согласно условиям договора и страхования."
    },
    {
        question: "Можно ли перевозить опасные грузы?",
        answer: "Перевозка опасных грузов возможна при соблюдении всех нормативных требований и после согласования с нашей компанией."
    }
];

const faqContainer = document.querySelector('.FAQ__acord');

faqContainer.innerHTML = faqData.map(item => `
        <div class="FAQ__acord-title">${item.question} <span>+</span></div>
        <div class="FAQ__acord-text"><p>${item.answer}</p></div>
    `).join('');

document.querySelectorAll('.FAQ__acord-title').forEach((title) => {
    title.addEventListener('click', () => {
        const content = title.nextElementSibling;
        const icon = title.querySelector('span');

        const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px';

        document.querySelectorAll('.FAQ__acord-text').forEach((el) => {
            el.style.maxHeight = null;
            el.classList.remove('open');
            el.previousElementSibling.querySelector('span').textContent = '+';
        });

        if (!isOpen) {
            content.style.maxHeight = content.scrollHeight + 'px';
            content.classList.add('open');
            icon.textContent = '-';
        }
    });
});




////////////////ЗАЯВКА

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('applicationName');
    const phoneInput = document.getElementById('applicationPhone');
    const messInput = document.getElementById('applicationMess');

    const errorName = document.getElementById('errorName');
    const errorPhone = document.getElementById('errorPhone');
    const errorMess = document.getElementById('errorMess');

    const applicationSuccessMessage = document.getElementById('applicationFormSuccessMessage');

    function clearErrors() {
        errorName.textContent = '';
        errorPhone.textContent = '';
        errorMess.textContent = '';
    }

    function validatePhone(phone) {
        const pattern1 = /^\+7\s?\(\d{3}\)\s?\d{3}\s?\d{2}-\d{2}$/;
        const pattern2 = /^8\d{10}$/;
        return pattern1.test(phone) || pattern2.test(phone);
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        clearErrors();

        let valid = true;

        if (!nameInput.value.trim()) {
            errorName.textContent = 'Пожалуйста, введите имя';
            valid = false;
        }

        if (!phoneInput.value.trim()) {
            errorPhone.textContent = 'Пожалуйста, введите телефон';
            valid = false;
        } else if (!validatePhone(phoneInput.value.trim())) {
            errorPhone.textContent = 'Введите телефон в формате +7 (999) 999 99-99 или 89999999999';
            valid = false;
        }

        if (!valid) return;

        form.style.display = 'none';
        applicationSuccessMessage.style.display = 'block';
    });
});



/////////ДАТА В ФУТЕРЕ
document.addEventListener('DOMContentLoaded', () => {
    const yearSpan = document.getElementById('currentYear');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});