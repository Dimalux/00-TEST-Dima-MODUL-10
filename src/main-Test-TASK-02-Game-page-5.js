'use strict';

// !!! УВАГА :
// ТЕРМІНАЛ показує "* History restored" і не дає ввести команду. Це відома проблема у VS Code, пов'язана зі спробою відновити історію команд під час запуску або зі збоєм у роботі графічного прискорення термінала.

// ШВИДКЕ  РІШЕННЯ :
// Створіть НОВИЙ термінал: перейти на АНГЛ-ку клавіатуру і використати сполучення клавіш "Ctrl + Shift + ` " (тримати разом "Ctrl+Shift" і потім натиснути "`" - тильда). Новий екземпляр термінала має запуститися без спроби відновлення історії.


//..........................


//   МОДУЛЬ 10         Обробка множинних промісів. МЕТОД Promise.race().


// (02:11:10)   ЗАДАЧА :

// Напиши програмне забезпечення для ігрового автомата.
// Для вирішення завдання використай готову розмітку HTML та базову стилізацію CSS.

// Після натиснення на кнопку "Start game"
// в кожному віконці по черзі має з'являтись
// смайлик з затримкою в 1 секунду ( '😀' або '🥺' )

// Під час обробки кожного віконця створи масив з Promis-ами
// в якому кожен з них буде відповідати за своє віконце,
// після чого оброби даний масив за допомогою методу Promise.allSettled

// Після того як всі віконця були заповнені потрібно
// щоб скрипт автоматично визначав чи гравець переміг, чи ні.
// Якщо в кожному віконці однаковий смайлик це означає що користувач ПЕРЕМІГ.

// В поле result виводить повідомлення про статус гри ('Winner' або 'Loser')

// Після повторного натискання на кнопку "Start game"
// поле має очищаться, а гра починатись з початку.


//.........................
//.........................


// // РІШЕННЯ - чат GPT :

// // Знаходимо необхідні елементи в DOM
// const startBtn = document.querySelector('.start-btn');
// const items = document.querySelectorAll('.item');
// const resultDisplay = document.querySelector('.result');

// // Масив можливих смайликів
// const emojis = ['😀', '🥺'];

// // Функція для отримання випадкового смайлика
// const getRandomEmoji = () => emojis[Math.floor(Math.random() * emojis.length)];

// // Функція, яка створює проміс для одного віконця
// const playRound = (item) => {
//   return new Promise((resolve) => {
//     // Затримка в 1 секунду
//     setTimeout(() => {
//       const emoji = getRandomEmoji();
//       item.textContent = emoji;
//       // Повертаємо смайлик, щоб потім його перевірити
//       resolve(emoji);
//     }, 1000);
//   });
// };

// // Головна функція запуску гри
// const startGame = async () => {
//   // 1. Очищаємо попередні результати та віконця
//   resultDisplay.textContent = '';
//   items.forEach((item) => {
//     item.textContent = '';
//   });

//   // 2. Створюємо масив промісів (кожен відповідає за своє віконце)
//   // Array.from(items) перетворює NodeList у звичайний масив, щоб працював метод .map
//   const promises = Array.from(items).map((item) => playRound(item));

//   // 3. Обробляємо масив за допомогою Promise.allSettled
//   // Цей метод чекає, поки виконаються всі проміси (успішно або з помилкою)
//   const results = await Promise.allSettled(promises);

//   // 4. Аналізуємо результати
//   // Витягуємо значення (смайлики) з об'єктів, які повернув allSettled
//   const finalEmojis = results.map((result) => result.value);

//   // Перевіряємо, чи всі елементи масиву однакові
//   // Метод every() перевіряє, чи кожен елемент дорівнює першому елементу
//   const isWinner = finalEmojis.every((emoji) => emoji === finalEmojis[0]);

//   // 5. Виводимо результат
//   if (isWinner) {
//     resultDisplay.textContent = 'Winner';
//     // За бажанням можна додати стилі, наприклад:
//     // resultDisplay.style.color = 'green';
//   } else {
//     resultDisplay.textContent = 'Loser';
//     // resultDisplay.style.color = 'red';
//   }
// };

// // Додаємо обробник події на кнопку
// startBtn.addEventListener('click', startGame);

// //..............

// // КОРОТКЕ ПОЯСНЕННЯ логіки:

// // 1) playRound повертає Promise, який через setTimeout (1000 мс) змінює текст елемента і повертає (resolve) цей смайлик.

// // 2) Array.from(items).map(...) створює масив з трьох промісів, які виконуються одночасно (тобто всі три віконця почнуть заповнюватися одночасно, і через секунду всі три покажуть результат).

// // 3) await Promise.allSettled(promises) зупиняє виконання функції, доки всі три віконця не заповняться.

// // 4) finalEmojis.every(...) — це найелегантніший спосіб перевірити, чи всі три смайлики однакові. Він поверне true, якщо всі вони ідентичні першому.

// // 5) Очищення відбувається на самому початку функції startGame, тому при повторному натисканні кнопки все скидається і гра починається заново.


//.........................
//.........................


// РІШЕННЯ - МЕНТОР  (02:13:00) :

// ЗАДАЧА :

// Напиши програмне забезпечення для ігрового автомата.
// Для вирішення завдання використай готову розмітку HTML та базову стилізацію CSS.

// Після натиснення на кнопку "Start game"
// в кожному віконці по черзі має з'являтись
// смайлик з затримкою в 1 секунду ( '🤩' або '🥺' )

// Під час обробки кожного віконця створи масив з Promis-ами
// в якому кожен з них буде відповідати за своє віконце,
// після чого оброби даний масив за допомогою методу Promise.allSettled.

// Після того як всі віконця були заповнені потрібно
// щоб скрипт автоматично визначав чи гравець переміг, чи ні.
// Якщо в кожному віконці однаковий смайлик це означає що користувач ПЕРЕМІГ.

// В поле result виводить повідомлення про статус гри ('Winner' або 'Loser')

// Після повторного натискання на кнопку "Start game"
// поле має очищаться, а гра починатись з початку.

//........................

// 1) ВИКОНУЄМО ЗАВДАННЯ - ОТРИМУЄМО елементи :

// const startBtn = document.querySelector(".start-btn");

// // Отримуємо поле куди будемо відображати результат :
// const result = document.querySelector(".result");
// const result1 = document.querySelectorAll

// // В нас є 3-и віконця. Їх можна отримати 2-ма способами :

// // 1-й СПОСІБ : за допомогою селектора "querySelectorAll" :
// // const item = document.querySelectorAll(".item");
// // console.log(item);

// // 2-й СПОСІБ : (понапрягаємось трохи для себе) отримуєм КОНТЕЙНЕР :
// const container = document.querySelector(".container");


// //........................


// // 2) (02:14:20)  Далі ВИКОНУЄМО ЗАВДАННЯ - "Після натиснення на кнопку "Start game" в кожному віконці по черзі має з'являтись смайлик з затримкою в 1 секунду ( '🤩' або '🥺' )" :

// startBtn.addEventListener("click", handleClick);

// // Що функція має робити - "Під час обробки кожного віконця створи масив з Promis-ами в якому кожен з них буде відповідати за своє віконце", тобто скільки в нас віконець, стільки має бути промісів :
// function handleClick() {
// // Скільки потрібно промісів - стільки дочірних елементів в "container". Щоб взнати скільки вікон в "container" треба  container.children :

// // const promises = container.children;    //  це масив children, а треба масив з іншим наповненням (промісами), для цього використовуваємо метод "map", але "container.children" в нас ПСЕВДОМАСИВ, це НЕ справжній масив (це HTMLCollection) і метод "map" видасть помилку "TypeError: ...map is not a function", тому спочатку треба псевдомасив перетворити в масив. Кілька способів перетворення :

// // 1. Spread-оператор (...) — найсучасніший і найкоротший:
// // const promises = [...container.chin]ldre.map()

// // 2. Array.from() — явний і читабельний:
// // const promises = Array.from(container.children).map()

// // 3. Array.prototype.map.call() — без проміжного масиву (рідше використовується):
// // const promises = Array.prototype.map.call()

// // 4. Старий хак через slice:
// // const promises = Array.prototype.slice.call(container.children).map()

// // Використаємо 1-й спосіб Spread-оператор :

// // Коли це spread (розгортання). Ми розгортаємо HTMLCollection (ПСЕВДОМАСИВ) на окремі елементи (... розгортає ітерований об'єкт (масив, рядок, HTMLCollection, Set...) у окремі елементи) а поскільки ми написали [...container.chin] - то всі вилучені з ПСЕВДОМАСИВУ елементи відразу попадають в новий МАСИВ. У літералі масиву: [...arr] → елементи розгортаються в новий масив :


// const promises = [...container.children].map(() => {

//   //  наша функція повинна повертати Promise :
// return new Promise((resolve, reject) => {
// const random = Math.random();

// if(random > 0.5) {
//       resolve(`🤩`);
//     } else {
//       reject(`🥺`);
// }
// })

// })

// console.log(promises);    //   Після .map() ми отримуємо справжній масив промісів, який можна передати в Promise.all(), Promise.allSettled() тощо.
// }


//..............

// ПРИМІТКА :  container.children — це властивість DOM-елемента, яка повертає живу HTMLCollection (ПСЕВДОМАСИВ) усіх дочірніх елементів (тільки елементів, не текстових вузлів).

// Що це означає практично:

// 1) Повертає 3 елементи — усі три <div class="item">.

// 2) Тільки елементи — текстові вузли (пробіли, переноси рядків між тегами) ігноруються. Якби ви використали childNodes, то отримали б ще й текстові вузли з пробілами.

// 3) Жива колекція — якщо ви додасте/видалите дочірній елемент, container.children автоматично оновиться.

// 4) Має length — container.children.length === 3.

// 5) Доступ по індексу — container.children[0] — перший .item, container.children[2] — третій.

// 6) Не масив — це HTMLCollection, тому методи масиву (forEach, map) напряму не працюють. Можна перетворити: [...container.children] або Array.from(container.children).


//........................

// 3) (02:20:50)  В нас є масив з промісвми і стільки ж віконець. Далі ВИКОНУЄМО ЗАВДАННЯ - "Після натиснення на кнопку "Start game" в кожному віконці по черзі має з'являтись смайлик з затримкою в 1 секунду ( '🤩' або '🥺' )" :

// Метод Promise.all() нам НЕ підходить !!!
// Метод Promise.all() дозволяє одночасно обробити кілька промісів та отримати їхні результати. Він приймає масив промісів як вхідні дані, чекає їх виконання та повертає один проміс.
// - Якщо всі проміси виконуються УСПІЩНО, повернений проміс перейде у стан fulfilled, а його значенням буде МАСИВ РЕЗУЛЬТАТІВ виконання кожного промісу.
// - АЛЕ якщо хоча б ОДИН із промісів ВІДХИЛЯЄТЬСЯ, повернений проміс одразу переходить у стан rejected, а його значенням буде помилка.

//...........

// Метод Promise.allSettled() нам ПІДХОДИТЬ !!!

// Метод "allSettled" дослівно перекладається з англійської як «усі врегульовані» або «усі завершені».
// У контексті програмування це означає, що метод чекає, поки усі передані проміси остаточно визначаться зі своїм станом — тобто або успішно виконаються (fulfilled), або завершаться з помилкою (rejected).

// Метод Promise.allSettled() також дозволяє одночасно обробити кілька промісів та отримати їхні результати. Він приймає масив промісів як вхідні дані, чекає їх виконання та повертає один проміс.

// Відмінність від Promise.all полягає в тому, що метод Promise.allSettled() чекає виконання всіх промісів незалежно від того, чи були деякі або навіть всі проміси відхилені.

// ПОВЕРНУТИЙ ПРОМІС ніколи не буде відхилений, він ЗАВЖДИ УСПІШНО  ВИКОНУЄТЬСЯ (стан fulfilled). Додавання методу catch навіть не має сенсу, оскільки він ніколи не виконається.

// ЗНАЧЕННЯМ повернутого промісу буде МАСИВ ОБ'ЄКТІВ з результатами виконання кожного промісу :

// [
//   { status: "fulfilled", value: 1},
//   { status: "rejected",  value: 2},
//   { status: "fulfilled", value: 3}
// ]

// status — властивість, яка зберігає статус, з яким виконався проміс, це рядок "fulfilled" або "rejected".
// value — властивість, в якій зберігається значення, з яким виконався або був відхилений проміс.

// const startBtn = document.querySelector(".start-btn");
// const result = document.querySelector(".result");
// const container = document.querySelector(".container");

// startBtn.addEventListener("click", handleClick);

// function handleClick() {

// const promises = [...container.children].map(() => {

// return new Promise((resolve, reject) => {
// const random = Math.random();

// if(random > 0.5) {
//       resolve(`🤩`);
//     } else {
//       reject(`🥺`);
// }
// })

// })

// // Метод Promise.allSettled() :

// Promise.allSettled(promises)
// .then(data => {
// console.log(data);         //    [ {status: 'rejected', reason: '🥺'}
//                            //      {status: 'fulfilled', value: '🤩'}
//                            //      {status: 'rejected', reason: '🥺'} ]

// //                            В нас є масив, значить його треба перебрати. Для цього використаємо метод forEach (5. Модуль 5. Перебираючі методи масивів / Колбек-функції / Метод forEach(callback)).
// // Метод forEach(callback) — це метод перебирання масиву, який використовується для заміни циклів for і for...of в роботі з колекцією :
// // array.forEach(function callback(element, index, array) {
// //   // Тіло колбек-функції
// // });
// // Поелементно перебирає масив array
// // Викликає колбек-функцію для кожного елемента масиву
// // Повертає undefined, навіть якщо явно задати вираз після return

// // Колбек-функція методу forEach() завжди отримує такі параметри: значення поточного елемента масиву element, його індекс index і власне посилання на вихідний масив array. Зверни увагу, що імена параметрів довільні, але дуже важлива їх послідовність(!). Також не всі параметри обов'язково оголошувати. Якщо тобі потрібен тільки перший параметр element (це найчастіший випадок), то наступні параметри index та array можна не оголошувати.

// data.forEach((item, index) => {
// console.log(item);

//   // Хоча в нас "container.children" - псевдомасив, але за індексом ми можемо звернутись і записати в контейнер або значення властивості "value", або значення властивості "reason" :
// container.children[index].textContent = item.value || item.reason;
// })
// })
// }


//........................


// 4) (02:27:10)  В нас є масив з промісвми і стільки ж віконець. Далі ВИКОНУЄМО ЗАВДАННЯ. Зараз смайлики у віконцях з'являються одночасно, а нам треба, щоб вони "в кожному віконці з'являтись по черзі з затримкою в 1 секунду". Для цього використаємо метод setTimeout() (10. Модуль 10. Асинхронний JavaScript і проміси / Асинхронність / Тайм-аут) :

// setTimeout(() => {
// container.children[index].textContent = item.value || item.reason;
// }, 1000)    //  кажемо, щоб через 1 сек відмалюватив контейнер його дітей :


// const startBtn = document.querySelector(".start-btn");
// const result = document.querySelector(".result");
// const container = document.querySelector(".container");

// startBtn.addEventListener("click", handleClick);

// function handleClick() {

// const promises = [...container.children].map(() => {

// return new Promise((resolve, reject) => {
// const random = Math.random();

// if(random > 0.5) {
//       resolve(`🤩`);
//     } else {
//       reject(`🥺`);
// }
// })
// })

// Promise.allSettled(promises)
// .then(data => {

// // data.forEach((item, index) => {
// // setTimeout(() => {
// // container.children[index].textContent = item.value || item.reason;
// // }, 1000)  //  в нас всі три смайлики з'являються через 1 сек, але ОДНОЧАСНО

// // Зробимо затримку за індексом "index * 1000" :

// data.forEach((item, index) => {
// setTimeout(() => {
// container.children[index].textContent = item.value || item.reason;
// }, index * 1000)   //  або щоб перший смайлік з'являвся неОДРАЗУ а через 1 сек :  "(index + 1) * 1000"

// })
// })
// }


//...................


// 5) (02:29:10)  Далі ВИКОНУЄМО ЗАВДАННЯ - "Після повторного натискання на кнопку "Start game" поле має очищаться, а гра починатись з початку".

// Але в нас смайлики при повторному натискані на кнопку "Start game" НЕ зникають і нова партія смайликів пишеться поверху старих.
// Треба зробити, щоб при повторному натискані на кнопку "Start game" вікна спочатку очищались, а потім заново заповнювались смайликами. Тому спочатку записуємо порожній рядок (container.children[index].textContent = "") :

// const startBtn = document.querySelector(".start-btn");
// const result = document.querySelector(".result");
// const container = document.querySelector(".container");

// startBtn.addEventListener("click", handleClick);

// function handleClick() {

// const promises = [...container.children].map(() => {

// return new Promise((resolve, reject) => {
// const random = Math.random();

// if(random > 0.5) {
//       resolve(`🤩`);
//     } else {
//       reject(`🥺`);
// }
// })
// })

// Promise.allSettled(promises)
// .then(data => {

// data.forEach((item, index) => {

// container.children[index].textContent = "";

// setTimeout(() => {
// container.children[index].textContent = item.value || item.reason;
// }, (index + 1) * 1000)

// })
// })
// }



//...................


// 6) (02:30:40)  Далі ВИКОНУЄМО ЗАВДАННЯ - "Після того як всі віконця були заповнені потрібно щоб скрипт автоматично визначав чи гравець переміг, чи ні.  Якщо в кожному віконці однаковий смайлик це означає що користувач ПЕРЕМІГ. В поле result виводить повідомлення про статус гри ('Winner' або 'Loser')"


// ВАРІАНТ МЕНТОРА :

// const startBtn = document.querySelector(".start-btn");
// const result = document.querySelector(".result");
// const container = document.querySelector(".container");

// startBtn.addEventListener("click", handleClick);

// function handleClick() {


// // ВАРІАНТ МЕНТОРА  (ОЧИЩЕННЯ результату при повторному натискані на кнопку "Start game") :
// // ...............
//   result.innerHTML = "";
// // ...............

// const promises = [...container.children].map(() => {

// return new Promise((resolve, reject) => {
// const random = Math.random();

// if(random > 0.5) {
//       resolve(`🤩`);
//     } else {
//       reject(`🥺`);
// }
// })
// })

// Promise.allSettled(promises)
// .then(data => {

// data.forEach((item, index) => {

// container.children[index].textContent = "";

// // ВАРІАНТ МЕНТОРА :
// //................
// const isWinner =
//                  data.every((item) => item.status  === 'fulfilled') ||
//                  data.every(item => item.status  === 'rejected');
// //................


// setTimeout(() => {
// container.children[index].textContent = item.value || item.reason;

// // ВАРІАНТ МЕНТОРА  (вивід результату після останнього смайлику) :
// // ...............
// if(index === data.length - 1) {
//   result.textContent = isWinner ? "Winner" : "Loser";
// }
// //................

// }, 1000 * (index + 1))
// })


// // // МІЙ ВАРІАНТ :
// // //................

// // const res = data.every(element => element.status  === 'fulfilled') || data.every(element => element.status  === 'rejected');
// // console.log(res);

// // setTimeout(() =>{
// //   if(res) {
// //     result.textContent = "Winner";
// //   } else {result.textContent = "Loser";}
// // }, 3500)

// // result.textContent = "";

// // //...............

// })
// }


//...................


// 7) (02:37:35)  Далі ВИКОНУЄМО ЗАВДАННЯ - якщо натискати на кнопку "Start game" багато разів підряд, то віконця і статус на сторінці починають хаотично змінюватись. Треба після першого натискання зробити кнопку "Start game" НЕ АКТИВНОЮ :

// startBtn.disabled = true;

// а після завершення гри, тобто після рядка :

// if(index === data.length - 1) {
//   result.textContent = isWinner ? "Winner" : "Loser";
// }

// знову зробимо кнопку "Start game" АКТИВНОЮ :

// startBtn.disabled = false;



const startBtn = document.querySelector(".start-btn");
const result = document.querySelector(".result");
const container = document.querySelector(".container");

startBtn.addEventListener("click", handleClick);

function handleClick() {

  result.innerHTML = "";
// ...............
startBtn.disabled = true;     //   робимо кнопку "Start game" НЕ АКТИВНОЮ
// ...............

const promises = [...container.children].map(() => {

return new Promise((resolve, reject) => {
const random = Math.random();

if(random > 0.5) {
      resolve(`🤩`);
    } else {
      reject(`😋`);
}
})
})

Promise.allSettled(promises)
.then(data => {

data.forEach((item, index) => {

container.children[index].textContent = "";

const isWinner =
                 data.every((item) => item.status  === 'fulfilled') ||
                 data.every(item => item.status  === 'rejected');

setTimeout(() => {
container.children[index].textContent = item.value || item.reason;

if(index === data.length - 1) {
  result.textContent = isWinner ? "Winner" : "Loser";
// ...............
startBtn.disabled = false;    //   коли відобразили результат у віконцях знову робимо кнопку "Start game" АКТИВНОЮ
// ...............

}

}, 1000 * (index + 1))
})

})
}

//...............

// Властивість/атрибут disabled :

// У JavaScript (і HTML) властивість/атрибут disabled використовується для вимкнення (блокування) елементів інтерфейсу, зазвичай кнопок (<button>), полів вводу (<input>), списків (<select>) тощо.

// Ось що конкретно воно робить:

//     1) Блокує взаємодію з боку користувача:
//       -  На кнопку не можна натиснути.
//       -  В поле не можна клікнути, виділити текст або ввести дані.
//       -  Елемент не реагує на події миші чи клавіатури.

//     2) Візуальні зміни:
//       - Браузер автоматично робить такий елемент сірим/напівпрозорим (зазвичай через CSS :disabled), щоб візуально показати, що він недоступний.

//     3) Не відправляється у формі:
//       - Якщо disabled стоїть на <input> всередині <form>, значення цього поля не  буде відправлено на сервер при сабміті форми.

// Приклади в коді:
// 1) HTML:
// <button disabled>Недоступна кнопка</button>

// 2) JavaScript (вмикання/вимикання):
// button.disabled = true;  // вимкнути кнопку
// button.disabled = false; // увімкнути кнопку


// ...............

// (02:40:00)  ОБЗОР написаного кода

// ...............

// (02:46:00)  ЗАДАЧКА з ДОМАШКИ (10. Модуль 10. Асинхронний JavaScript і проміси / Домашнє завдання / Завдання 2 - Генератор промісів)

// ...............

// Напиши скрипт, який після сабміту форми створює проміс. В середині колбека цього промісу через вказану користувачем кількість мілісекунд проміс має виконуватися (при fulfilled) або відхилятися (при rejected), залежно від обраної опції в радіокнопках. Значенням промісу, яке передається як аргумент у методи resolve/reject, має бути значення затримки в мілісекундах.
// Створений проміс треба опрацювати у відповідних для вдалого/невдалого виконання методах.
// Якщо проміс виконується вдало, виводь у консоль наступний рядок, де delay — це значення затримки виклику промісу в мілісекундах.

// `✅ Fulfilled promise in ${delay}ms`

// Якщо проміс буде відхилено, то виводь у консоль наступний рядок, де delay — це значення затримки промісу в мілісекундах.

// `❌ Rejected promise in ${delay}ms`

// ...............




const form = document.querySelector(".form");

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  event.preventDefault()
}