//Задание 8
function numMonth() {
    let userNum = Number(prompt('Введи номер месяца, а я скажу к какому времени года он относится'));
    (userNum === 3) || (userNum === 4) || (userNum === 5) ? alert('Весна') :
        (userNum === 6) || (userNum === 7) || (userNum === 8) ? alert('Лето') :
            (userNum === 9) || (userNum === 10) || (userNum === 11) ? alert('Осень') :
                (userNum === 12) || (userNum === 1) || (userNum === 2) ? alert('Зима') :
                    alert('Некорректное число')
}

//Задание 11 
function secondGame() {
    let list = ['Яблоко', 'Груша', 'Дыня', 'Виноград', 'Персик', 'Апельсин', 'Мандарин'];
    list = list.sort(() => Math.random() - 0.5);
    alert(list);

    let firstGuess = prompt('Какой первый элемент массива');
    let lastGuess = prompt('Какой последний элемент массива');

    if (firstGuess.toLowerCase() === list[0].toLowerCase() && lastGuess.toLowerCase() === list[list.length - 1].toLowerCase()) {
        alert('Поздравляем! Все верно')
    } else if (firstGuess.toLowerCase() === list[0].toLowerCase() || lastGuess.toLowerCase() === list[list.length - 1].toLowerCase()) {
        alert('Близко')
    } else {
        alert('Не верно')
    }
}

function riddles() {
    const riddles = [
        {
            question: "Что можно увидеть с закрытыми глазами?",
            answer: "сон",
            hints: ["Это происходит ночью", "Это не реальность"]
        },
        {
            question: "Чем больше из нее берешь, тем больше она становится",
            answer: "яма",
            hints: ["Её роют в земле", "Может быть глубокой"]
        }
    ];

    let currentRiddle;
    let attempts = 3;
    let hintsUsed = 0;

    function startGame() {
        currentRiddle = riddles[Math.floor(Math.random() * riddles.length)];
        attempts = 3;
        hintsUsed = 0;

        alert(`Загадка: ${currentRiddle.question}\nУ вас ${attempts} попытки и 2 подсказки`);
        getUserAnswer();
    }

    function getUserAnswer() {
        const answer = prompt("Ваш ответ:").toLowerCase().trim();

        if (answer === currentRiddle.answer) {
            alert("Правильно! Вы угадали!");
            if (confirm("Хотите сыграть еще?")) startGame();
            return;
        }

        attempts--;

        if (attempts === 0) {
            alert(`Попытки закончились! Правильный ответ: ${currentRiddle.answer}`);
            if (confirm("Хотите сыграть еще?")) startGame();
            return;
        }

        if (hintsUsed < 2 && confirm(`Неправильно! Осталось попыток: ${attempts}\nХотите подсказку?`)) {
            alert(`Подсказка: ${currentRiddle.hints[hintsUsed]}`);
            hintsUsed++;
        } else {
            alert(`Неправильно! Попробуйте еще раз. Осталось попыток: ${attempts}`);
        }

        getUserAnswer();
    }

    // Запуск игры
    startGame();
}