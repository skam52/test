   const toggleButton = document.getElementById('theme-toggle');
    const body = document.body;

    // Загружаем сохранённую тему
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      body.setAttribute('data-theme', savedTheme);
      toggleButton.textContent = savedTheme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    }

    toggleButton.addEventListener('click', () => {
      const currentTheme = body.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';

      body.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);

      // Меняем текст кнопки
      toggleButton.textContent = newTheme === 'dark' ? 'Светлая тема' : 'Тёмная тема';
    });