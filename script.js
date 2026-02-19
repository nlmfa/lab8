// 1. Создание массива чисел и вывод в консоль
let numbers = [10, 20, 30, 40, 50];
console.log("Исходный массив чисел:", numbers);

// 2. Добавление нового числа в массив
numbers.push(60);
console.log("Массив после добавления числа:", numbers);

// 3. Перебор массива и вывод каждого элемента
console.log("Перебор массива циклом for:");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

console.log("Перебор массива методом forEach:");
numbers.forEach(function(num) {
    console.log(num);
});

// 4. Создание объекта «Пользователь»
let singleUser = {
    name: "Анна",
    age: 22,
    city: "Казань"
};
console.log("Одиночный объект пользователя:", singleUser);

// 5. Создание массива пользователей
let users = [
    { name: "Иван", age: 20, city: "Москва" },
    { name: "Мария", age: 25, city: "Санкт-Петербург" },
    { name: "Анна", age: 22, city: "Казань" }
];
console.log("Массив пользователей:", users);

// Функция для отображения списка пользователей
function renderUserList() {
    let list = document.querySelector("#userList");
    list.innerHTML = ""; // Очищаем список перед обновлением

    users.forEach(function(user) {
        // 6. Вывод списка пользователей на страницу
        list.innerHTML += "<li>" + user.name + " (" + user.age + " лет), г. " + user.city + "</li>";
    });
}

// Вызов функции для первоначального отображения списка
renderUserList();

// Находим кнопку и добавляем обработчик события
let button = document.querySelector("#addUserBtn");
button.addEventListener("click", function() {
    // 7. Получаем значения из полей ввода
    let name = document.querySelector("#nameInput").value;
    let age = document.querySelector("#ageInput").value;
    let city = document.querySelector("#cityInput").value;

    // Проверка, что поля не пустые
    if (name && age && city) {
        // Создаем новый объект пользователя
        let newUser = {
            name: name,
            age: Number(age), // Преобразуем возраст в число
            city: city
        };

        // Добавляем его в массив
        users.push(newUser);
        console.log("Обновленный массив пользователей:", users);

        // Перерисовываем список
        renderUserList();

        // Очищаем поля ввода
        document.querySelector("#nameInput").value = "";
        document.querySelector("#ageInput").value = "";
        document.querySelector("#cityInput").value = "";
    } else {
        alert("Пожалуйста, заполните все поля!");
    }
});