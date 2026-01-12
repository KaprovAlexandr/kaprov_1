// Записываем время начала выполнения
const startTime = new Date()

// Анимация при прокрутке
const observerOptions = {
	threshold: 0.1,
	rootMargin: '0px 0px -50px 0px',
}

const observer = new IntersectionObserver(entries => {
	entries.forEach(entry => {
		if (entry.isIntersecting) {
			entry.target.classList.add('fade-in')
		}
	})
}, observerOptions)

// Наблюдаем за всеми секциями
document.querySelectorAll('section').forEach(section => {
	observer.observe(section)
})

// Переключение темы (темная/светлая)
const themeToggle = document.getElementById('themeToggle')
const themeIcon = themeToggle.querySelector('i')

// Проверяем сохраненную тему
const savedTheme = localStorage.getItem('theme')
if (savedTheme === 'dark') {
	document.body.classList.add('dark-theme')
	themeIcon.classList.remove('fa-moon')
	themeIcon.classList.add('fa-sun')
}

themeToggle.addEventListener('click', () => {
	document.body.classList.toggle('dark-theme')

	if (document.body.classList.contains('dark-theme')) {
		themeIcon.classList.remove('fa-moon')
		themeIcon.classList.add('fa-sun')
		localStorage.setItem('theme', 'dark')
	} else {
		themeIcon.classList.remove('fa-sun')
		themeIcon.classList.add('fa-moon')
		localStorage.setItem('theme', 'light')
	}
})

// Адаптивное меню для мобильных устройств
const menuToggle = document.getElementById('menuToggle')
const navLinks = document.getElementById('navLinks')

menuToggle.addEventListener('click', () => {
	navLinks.classList.toggle('active')
	const icon = menuToggle.querySelector('i')
	if (navLinks.classList.contains('active')) {
		icon.classList.remove('fa-bars')
		icon.classList.add('fa-times')
	} else {
		icon.classList.remove('fa-times')
		icon.classList.add('fa-bars')
	}
})

// Закрытие меню при клике на ссылку
document.querySelectorAll('.nav-links a').forEach(link => {
	link.addEventListener('click', () => {
		navLinks.classList.remove('active')
		menuToggle.querySelector('i').classList.remove('fa-times')
		menuToggle.querySelector('i').classList.add('fa-bars')
	})
})

// Плавная прокрутка
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault()

		const targetId = this.getAttribute('href')
		if (targetId === '#') return

		const targetElement = document.querySelector(targetId)
		if (targetElement) {
			window.scrollTo({
				top: targetElement.offsetTop - 80,
				behavior: 'smooth',
			})
		}
	})
})

// Интерактивная форма обратной связи
const feedbackForm = document.getElementById('feedbackForm')
const formMessage = document.getElementById('formMessage')

feedbackForm.addEventListener('submit', e => {
	e.preventDefault()

	// Получаем данные формы
	const name = document.getElementById('name').value
	const email = document.getElementById('email').value
	const message = document.getElementById('message').value

	// Простая валидация
	if (!name || !email || !message) {
		showFormMessage('Пожалуйста, заполните все поля', 'error')
		return
	}

	if (!isValidEmail(email)) {
		showFormMessage('Пожалуйста, введите корректный email', 'error')
		return
	}

	// Имитация отправки формы
	showFormMessage('Отправка сообщения...', 'info')

	setTimeout(() => {
		showFormMessage(
			'Сообщение успешно отправлено! Я свяжусь с вами в ближайшее время.',
			'success'
		)
		feedbackForm.reset()

		// Скрываем сообщение через 5 секунд
		setTimeout(() => {
			formMessage.style.display = 'none'
		}, 5000)
	}, 1500)
})

// Валидация email в реальном времени
const emailInput = document.getElementById('email')
emailInput.addEventListener('blur', () => {
	if (emailInput.value && !isValidEmail(emailInput.value)) {
		emailInput.style.borderColor = '#e74c3c'
	} else {
		emailInput.style.borderColor = ''
	}
})

// Функция проверки email
function isValidEmail(email) {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	return emailRegex.test(email)
}

// Функция отображения сообщения формы
function showFormMessage(text, type) {
	formMessage.textContent = text
	formMessage.style.display = 'block'

	// Устанавливаем цвет в зависимости от типа сообщения
	if (type === 'error') {
		formMessage.style.color = '#e74c3c'
	} else if (type === 'success') {
		formMessage.style.color = '#2ecc71'
	} else {
		formMessage.style.color = 'var(--text-color)'
	}
}

// Вычисляем время выполнения
window.addEventListener('load', () => {
	const endTime = new Date()
	const executionTime = endTime - startTime
	const timeElement = document.getElementById('executionTime')

	// Форматируем время выполнения
	if (executionTime < 1000) {
		timeElement.textContent = `${executionTime} мс`
	} else {
		timeElement.textContent = `${(executionTime / 1000).toFixed(2)} секунд`
	}
})
