// 1) написати об*єкт студента який буде виводити ім*я, спеціальнісь, середній
// бал і кількість пропущених занять
// 2) написати метод який буде виводити цю інформацію
// 3) написати три варіанти студентів
// 4) прикріпити знначення за допомогою call apply bind

// const studentInfo = {
//   name: "Максим",
//   specialty: "Програмування",
//   averageScore: 4.5,
//   missedClasses: 2,
//   getInfo: function () {
//     console.log(
//       ` Привіт Студент: ${this.name},
//       Спеціальність: ${this.specialty},
//        Середній бал: ${this.averageScore},
//        Пропущені заняття: ${this.missedClasses}`
//     );
//   },
// };
// const student1 = {
//   name: "Ілона",
//   specialty: "Дизайн",
//   averageScore: 4.8,
//   missedClasses: 1,
// };
// const student2 = {
//   name: "Олександр",
//   specialty: "Маркетинг",
//   averageScore: 4.2,
//   missedClasses: 3,
// };
// const student3 = {
//   name: "Софія",
//   specialty: "Менеджмент",
//   averageScore: 4.6,
//   missedClasses: 0,
// };
// studentInfo.getInfo.call(student1); // Використання call
// studentInfo.getInfo.apply(student2); // Використання apply
// studentInfo.getInfo.bind(student3)(); // Використання bind

// // const boundGetInfo = studentInfo.getInfo.bind(student3); // Використання bind
// // boundGetInfo(); // Виклик прив'язаної функції

// --2--
// Написати дві кнопки і закріпити на них функції
// при натисканні на кнопку html - має видати коротке визначення що це таке
// при натисканні на кнопку css - має видати коротке визначення що це таке
// const prog_languages = {
//   show_language() {
//     console.log("value of this:", this.value);
//   },
// };
// const html = {
//   value:
//     "HTML (HyperText Markup Language) - це стандартна мова розмітки для створення веб-сторінок і веб-додатків. Вона використовується для структурування контенту в Інтернеті, визначаючи елементи, такі як заголовки, абзаци, посилання, зображення та інші компоненти веб-сторінок.",
//   show_language: prog_languages.show_language,
// };
// const css = {
//   value:
//     "CSS (Cascading Style Sheets) - це мова стилів, яка використовується для опису вигляду і форматування веб-сторінок, створених за допомогою HTML. CSS дозволяє розробникам визначати кольори, шрифти, розміри, відступи, розташування елементів та інші аспекти дизайну веб-сторінок, роблячи їх більш привабливими та зручними для користувачів.",
//   show_language: prog_languages.show_language,
// };
// document
//   .querySelector("#html")
//   .addEventListener("click", html.show_language.bind(html));
// document
//   .querySelector("#css")
//   .addEventListener("click", css.show_language.bind(css));

// --3--
// Написати функцію магазин, яка отримує назву товару, ціну за кг і кількість товару
// функція має повертати назву товару і вартість
// перевірити на варіантах:
// 1) banana 30, 4,5
// 2) cherry 58, 1,3
// 3) orange 89. 3,4

// function calculatePrice(productName, pricePerKg, quantityKg) {
//   const totalPrice = pricePerKg * quantityKg;
//   return `Товар: ${productName}, Вартість: ${totalPrice.toFixed(2)} грн`;
// }
// console.log(calculatePrice("banana", 30, 4.5)); // Товар: banana, Вартість: 135.00 грн
// console.log(calculatePrice("cherry", 58, 1.3)); // Товар: cherry, Вартість: 75.40 грн
// console.log(calculatePrice("orange", 89, 3.4)); // Товар: jrange, Вартість: 302.60 грн
