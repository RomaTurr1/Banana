// for (let i = 1; i <= 99; i++){
//     console.log(i)
// }

// let i = 1
// let sum = 0
// while (i <= 10){
//     sum = sum + i;
//     i++
// }
// console.log(sum)

// let i = 1
// do{
//     console.log(i)
//     i++
// }while(click === 0)

// for(let i = 1; i <= 5; i++){
//     if(i === 2) continue
//     console.log(i)
// }

// for(let i = 1; i <= 20; i++){
//     if(i % 2 === 1){
//         console.log(i)
//     }
// }

// let password = "1234"
// let attempt
// let i = 0
// while(attempt !== password){
//     attempt = prompt("Введите пж пароль")
//     i++
// }
// alert("Пароль угадан с "  + i + " попытки")

//1
// for(let i = 1; i < 10; i++){
//     console.log("9x" +i+ "=" +(i * 9))
// }

//2
// let i = 1
// let sum = 0
// while(i <= 50){
//     if(i % 2 === 0){
//         sum += i;
//     }
//     i++
// }
// console.log(sum)

// 1
// let b = 20
// let sum = 0
// for(let a = 2; a <= b; a++){
//     sum += a;
// }
// console.log(sum)

//2
// let n = 5
// let sum = 1
// for(let i = 1; i <= n; i++){
//     sum *= i
// }
// console.log(sum)

//3
// let n = 20
// let sum = 0
// for(let i = 1; i <= n; i++){
//     if(n % i === 0){
//         sum++
//     }
// }console.log("Итого = ",sum)

//4
// let n = 20
// for(let i = 1; i <= n; i++){
//     if(n % i === 0){
//         console.log(i)
//     }
// }

//5
// let n = 11
// let sum = 0
//    for(let i = 1; i <= n; i++){
//         if(n % i === 0){
//             console.log(i)
//             sum++
//         }
//     }
//     if(sum > 2){
//         console.log("Составное")
//     }else(console.log("Простое"))

//6
// for (let n = 2; n <= 200; n++) {
//   let isPrime = true;

//   for (let i = 2; i < n; i++) {
//     if (n % i === 0) {
//       isPrime = false;
//       break;
//     }
//   }
//   if (isPrime) console.log(n);
// }

//7
// let num = 12345
// let sum = 0
// while (num > 0) {
//   let digit = num % 10; // последняя цифра
//   sum += digit;
//   num = (num - digit) / 10; // убираем последнюю цифру
// }
// console.log(sum); // 15

//8
// let num = 12345
// let sum = 0
// while (num > 0) {
//   let digit = num % 10; // последняя цифра
//   sum = sum * 10 + digit;
//   num = (num - digit) / 10; // убираем последнюю цифру
// }
// console.log(sum);

// let nums = [1, 2, 3, 4, 5]
// console.log(nums.length)

// let arr = [1,2,3,4,5]
// arr.push(21)
// console.log(arr)

// arr.pop()
// console.log(arr)

// arr.unshift(50)
// console.log(arr)

// arr.shift()
// console.log(arr)

// arr.splice(3)
// console.log(arr)

// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i])
// }

// arr.sort()
// arr.reverse()
// console.log(arr)

// let a = [1,2]
// let b = [3,4]
// let c = b.concat(a)
// console.log(c)

// let grades = [30,90,100,70]
// let sum = 0
// for(let i = 0; i < grades.length; i++){
//     sum += grades
// }
// console.log("Average = ", sum/grades.length)

// let arr = [5,17,8,32,1,100,15]
// let min = arr[0]
// let max = arr[0]
// for(let i = 1; i < arr.length; i++){
//     if(arr[i] < min){
//         min = arr[i]
//     }
//     if(arr[i] > max){
//         max = arr[i]
//     }
// }
// console.log("Минимум: ", min, "Максимум: ", max)



// let fruits = ["🍓","🍌","🍉"]

// for(let fruit of fruits){
//     console.log(fruit)
// }

// let numbers = [1,2,3]
// numbers.forEach((num, i)=>{ 
//     console.log(i + ":" + num)
// })

// let numbers = [1,2,3]
// let doubled = numbers.map(num => num * 2);
// console.log(doubled)

// let numbers = [1,2,3,4,5,6,7,8]
// let even = numbers.filter(num => num % 2 === 0)
// console.log(sum)

// let numbers = [1,2,3,4]
// let sum = numbers.reduce((acc, num) =>
//     acc + num, 0
// )
// console.log(sum)

// let students = ["Aliya", "Eduard", "Almat"]
// students.forEach((name,i) => console.log(i+1 + " ->", name))

// let arr = [2,4,6]
// let result = arr.map(x => x * 3)
// console.log(result)

// let ages = [15,18,21,13,30,50,51,48]
// let adults = ages.filter(age => age >= 18)
// console.log(adults) 

// let prices = [100, 200, 300]
// let total = prices.reduce((acc, p) => acc + p, 0)
// console.log("Сумма: ", total)

// let change = document.getElementById("text")
// let btn = document.getElementById("changeBtn")

// btn.addEventListener('click', ()=>{
//     change.textContent = "Bye"
//     change.style.backgroundColor = "red"
//     change.style.width = "200px"
// })
// const div = document.createElement("div")

// div.textContent = "I was made for loving you baby"

// document.body.append(div)

// // append(el) 
// // prepend(el) 
// // before(el) 
// // after(el) 
// // replaceWith(el) 

// const p = document.createElement("p")
// p.textContent = "Абзац"
// const h1 = document.querySelector("h1")
// h1.after(p)

// const list = document.getElementById("list")
// const fruits = ["Apple", "Banana", "Orange"]

// for(let fruit of fruits){
//     const li = document.createElement("li")
//     li.textContent =  fruit
//     list.append(li)
// }
// if(lastElementChild)
//     list.lastElementChild.remove()

// // remove - удаляет элемент
// // lastElementChils - последний элемент массива

// const addBtn = document.getElementById("addBtn")
// const delBtn = document.getElementById("delBtn")
// const container = document.getElementById("container")

// addBtn.addEventListener("click", ()=>{
//     const box = document.createElement("div")
//     box.textContent = "New element"
//     box.style.background = "black"
//     box.style.margin = "10px"
//     box.style.padding = "10px"
//     box.style.width = "100px"
//     box.style.height = "100px"
//     box.style.color = "white"
//     box.style.borderRadius = "35px"
//     container.append(box)
// })
// delBtn.addEventListener("click", ()=>{
//     if(container.lastElementChild)
//         container.lastElementChild.remove()
// })

// const box = document.getElementById("box")
// box.addEventListener('click', ()=>{
//     let newBox = document.createElement("div")
//     newBox.style.backgroundColor = "blue"
//     newBox.style.width = "200px"
//     newBox.style.height = "200px"
//     box.append(newBox)
// })

// const click = document.getElementById("btnOpen")
// const modalWindow = document.getElementById("modalContainer")

// click.addEventListener("click", ()=>{
//     modalWindow.style.display = "block"
// })

// const modal = document.getElementById("modal");
// const openBtn = document.getElementById("openModal");
// const closeBtn = document.getElementById("closeModal");

// openBtn.addEventListener("click", ()=>{
//     modal.style.display = "block"
// })
// closeBtn.addEventListener("click", ()=>{
//     modal.style.display = "none"
// })

// console.log(window)
// window.innerWidth ширина области просмотра
// window.innerHeight высота области просмотра
// window.location объект описывающий url страницы
// window.navigator информация о браузере и устройстве 
// window.history история переходов 
// window.screen размеры и свойства экрана 
// window.alert() всплывающее окно
// window.prompt() для ввода данных
// window.confirm() принимает ответ true or false
// window.setTimeout/setInterval таймеры

// alert("Привет это BOM")
// const ok = confirm("Ты понял что такое BOM?")
// console.log(ok)
// const name = prompt("Введите ваше имя ")
// console.log(name)

// console.log(location.href) 
// console.log(location.hostname)
// console.log(location.pathname)

// console.log(navigator.userAgent)
// console.log(navigator.language)
// console.log(navigator.onLine)

// if(!navigator.onLine){
//     alert("Проблемы с интернетом")
// }

// history.back() Назад как кнопка браузера
// history.forward() Вперед
// history.go(-2) Назад на 2 страницы

// console.log(screen.width)
// console.log(screen.height)
// console.log(screen.availWidth)
// console.log(screen.colorDepth)

// console.log("1")
// console.log("2")
// console.log("3")

// console.log("1")
// setTimeout(() =>{
//     console.log("2")
// }, 2000)
// console.log("3")

// let count = 0
// let timer = setInterval(() =>{
//     count++
//     console.log(count)
//     if(count === 5)
//     clearInterval(timer)
//     setTimeout(()=>{
//         console.log("Таймер остановился")
//     },6000)
// },1000)

// let sec = 0
// let timer;

// function startTimer(){
//     timer = setInterval(()=>{
//         sec++

//         document.getElementById("time").textContent = sec

//         // if(sec === 5) alert("Прошло 5 секунд!") выдает сообщение о прошедшем времени


//     }, 1000)
// }
// function stopTimer(){
//     clearInterval(timer)
// }
// function resetTimer(){
//     sec = 0
//     document.getElementById("time").textContent = 0
// }

// const LS_KEY = 'simple_list_items_v1';
// const THEME_KEY = 'simple_list_theme_v1';

// const addInput = document.getElementById('addInput');
// const addBtn = document.getElementById('addBtn');
// const listEl = document.getElementById('list');
// const emptyEl = document.getElementById('empty');
// const themeToggle = document.getElementById('themeToggle');
// const clearAll = document.getElementById('clearAll');
// const itemTemplate = document.getElementById('itemTemplate').content;

// let items = [];
// let editingIndex = null;

// function save(){ localStorage.setItem(LS_KEY, JSON.stringify(items)); }
// function load(){ try{ const raw = localStorage.getItem(LS_KEY); items = raw ? JSON.parse(raw) : []; } catch { items = []; } }

// function saveTheme(t){ localStorage.setItem(THEME_KEY, t); }
// function loadTheme(){ const t = localStorage.getItem(THEME_KEY); return t || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); }
// function applyTheme(theme){ if(theme==='dark') document.documentElement.setAttribute('data-theme','dark'); else document.documentElement.removeAttribute('data-theme'); saveTheme(theme); }

// function render(){
//   listEl.innerHTML = '';
//   if(items.length === 0){ emptyEl.classList.remove('hidden'); return; }
//   emptyEl.classList.add('hidden');
//   items.forEach((text, idx) => {
//     const node = itemTemplate.cloneNode(true);
//     const item = node.querySelector('.item');
//     const textEl = node.querySelector('.text');
//     const editBtn = node.querySelector('.editBtn');
//     const deleteBtn = node.querySelector('.deleteBtn');
//     const saveBtn = node.querySelector('.saveBtn');
//     const cancelBtn = node.querySelector('.cancelBtn');

//     textEl.textContent = text;

//     editBtn.onclick = () => startEdit(idx, item, textEl, editBtn, saveBtn, cancelBtn);
//     deleteBtn.onclick = () => { items.splice(idx,1); save(); render(); };
//     saveBtn.onclick = () => finishEdit(idx, item, textEl, editBtn, saveBtn, cancelBtn);
//     cancelBtn.onclick = () => cancelEdit(item, textEl, editBtn, saveBtn, cancelBtn, idx);
//     textEl.ondblclick = () => startEdit(idx, item, textEl, editBtn, saveBtn, cancelBtn);

//     listEl.appendChild(node);
//   });
// }

// function startEdit(idx, itemEl, textEl, editBtn, saveBtn, cancelBtn){
//   if(editingIndex !== null) return;
//   editingIndex = idx;
//   const old = items[idx];
//   const inp = document.createElement('input');
//   inp.type = 'text';
//   inp.value = old;
//   inp.className = 'add-input';
//   textEl.replaceWith(inp);
//   editBtn.classList.add('hidden');
//   saveBtn.classList.remove('hidden');
//   cancelBtn.classList.remove('hidden');
//   inp.focus();
//   inp.onkeydown = (e) => {
//     if(e.key === 'Escape') cancelEdit(itemEl, inp, editBtn, saveBtn, cancelBtn, idx);
//   };
// }

// function finishEdit(idx, itemEl, editorEl, editBtn, saveBtn, cancelBtn){
//   const v = editorEl.value.trim();
//   if(!v){ cancelEdit(itemEl, editorEl, editBtn, saveBtn, cancelBtn, idx); return; }
//   items[idx] = v;
//   editingIndex = null;
//   save(); render();
// }

// function cancelEdit(itemEl, editorEl, editBtn, saveBtn, cancelBtn, idx){
//   editingIndex = null;
//   const textEl = document.createElement('div');
//   textEl.className = 'text';
//   textEl.textContent = items[idx] ?? '';
//   editorEl.replaceWith(textEl);
//   editBtn.classList.remove('hidden');
//   saveBtn.classList.add('hidden');
//   cancelBtn.classList.add('hidden');
// }

// function addItem(){
//   const v = addInput.value.trim();
//   if(!v) return;
//   items.unshift(v);
//   addInput.value = '';
//   save(); render(); addInput.focus();
// }

// addBtn.onclick = addItem;

// themeToggle.onclick = () => {
//   const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
//   applyTheme(current === 'dark' ? 'light' : 'dark');
// };
// clearAll.onclick = () => { items = []; save(); render(); };

// load(); render(); applyTheme(loadTheme()); addInput.focus();

// const usersContainer = document.getElementById('users')
// const searchInput = document.getElementById('searchInput')
// const searchBtn = document.getElementById('searchBtn')

// searchBtn.addEventListener('click', ()=>{
//     const query = searchInput.value.trim();

    // if(!query){
    //     alert("Введите что-то внутри поиска ! А то убью.")
    //     return
    // }

    // fetch(`https://dummyjson.com/users/search?q=${query}`)
    //     .then(res => res.json())
    //     .then(data =>{
    //         usersContainer.innerHTML = ""

    //         if(data.users.length === 0){
    //             usersContainer.innerHTML = '<p>Пользователь не найден</p>'
    //             return
    //         }

    //         data.users.forEach(user =>{
    //             const card = document.createElement("div")
//                 card.classList.add("card")

//                 card.innerHTML = `
//                     <img src = "${user.image}" alt = "${user.firstName}">
//                     <h3>${user.firstName} ${user.lastName}<h3>
//                     <p>${user.age}</p>
//                     <button onclick = "openUser(${user.id})">Подробнее</button>
                    
//                 `;

//                 usersContainer.appendChild(card)
//             })
//         })
//         .catch(err => console.error("Ошибка при запросе", err))
    
// })
// function openUser(id){
//     window.location.href = `user.html?id =${id}`
// }

// const jokeBox = document.getElementById('jokeBox');
// const newJokeBtn = document.getElementById('newJokeBtn');

// async function getJoke() {
//   jokeBox.textContent = '🎭 Loading a joke...';

//   try {
//     const res = await fetch('https://v2.jokeapi.dev/joke/Any?type=single,twopart&safe-mode');
//     const data = await res.json();

//     if (data.type === 'single') {
//       jokeBox.textContent = data.joke;
//     } else if (data.type === 'twopart') {
//       jokeBox.textContent = `${data.setup}\n\n🤹 ${data.delivery}`;
//     } else {
//       jokeBox.textContent = '🤡 Could not fetch a joke!';
//     }
//   } catch (error) {
//     jokeBox.textContent = '❌ Error fetching joke!';
//     console.error(error);
//   }
// }

// newJokeBtn.addEventListener('click', getJoke);

// const student = {
//   name: 'Daria',
//   age: '20',
//   city: 'Almaty'
// }
// console.log(student.name) новый вид обращения
// console.log(student["city"]) старый вид

// let total = 0;
// const students = [
//   {name: 'Alia', grade: 80},
//   {name: 'Aibar', grade: 69},
//   {name: 'Umar', grade: 98}
// ]
// for(const s of students) total += s.grade
// console.log("Средняя оценка: ", (total/students.length).toFixed(2))

// const book = {
//   title: 'to be millionare',
//   author: 'Jhon Jhonson',
//   year: '2001',
//   rating: 87
// }
// console.log(`Книга: ${book.title}, от автора: ${book.author}, получила рейтинг: ${book.rating} баллов.`)

// let total = 0
// const products = [
//   {name: 'Apples', price: 1.20},
//   {name: 'Milk', price: 4.50},
//   {name: 'Paper', price: 12.90},
//   {name: 'Banana', price: 3.90}
// ]
// for(const s of products)  total += s.price
// console.log("Общая цена: ", (total).toFixed(2))

// const car = {
//   name: 'Audi',
//   engine: 2000
// }
// console.log(`Мощность машины ${car.name} равна: ${car.engine}!`)

// ZADANIE 1
// let sec = 0
// let timer;

// function startTimer(){
//     timer = setInterval(()=>{
//         sec++

//         document.getElementById("time").textContent = sec
//         if(sec === 5) alert("Прошло 5 секунд!")


//     },1000)
// }
// function stopTimer(){
//     clearInterval(timer)
// }

// const inputTime = document.getElementById("inputTime");
// const timeDisplay = document.getElementById("time");
// const startBtn = document.getElementById("startBtn");

// startBtn.addEventListener("click", () => {
//     let sec = inputTime.value

//     timeDisplay.textContent = sec;

//     const timer = setInterval(() => {
//         sec--;
//         timeDisplay.textContent = sec;

//         if (sec <= 0) {
//             clearInterval(timer);
//             alert("Время вышло");
//         }
//     }, 1000);
// });

// Практика к первой паре 



// 🧩 Задача 1

// Есть объект:

// const trip = {
//   from: "Almaty",
//   to: "Dubai",
//   passenger: {
//     name: "Dana",
//     passport: "KZ556213"
//   },
//   luggage: [
//     { type: "bag", weight: 7 },
//     { type: "suitcase", weight: 18 }
//   ]
// };
// const { passenger: {name}, from, luggage: [, {weight}] } = trip
// console.log(name, from, weight)


// Найти с помощью деструктуризации:

// имя пассажира

// город вылета

// вес второго чемодана

// 🧩 Задача 2

// Создай новый объект на основе:

// const car = {brand: "BMW", model: "X5", year: 2021};
// const updatedCar = {...car, color: "black", mileage: 12000}
// console.log(updatedCar)

// Добавь:

// color: "black", mileage: 12000


// через spread.

// 🧩 Задача 3

// Создай функцию:

logProducts("Order", "iPhone", "MacBook", "Watch")

// которая принимает всё кроме первого аргумента в rest.

class MovieTicket {
    constructor(hallNumber, seats, isIMAX){
        this.hallNumber = hallNumber
        this.seats = seats
        this.isIMAX = isIMAX
    }
    getInfo(){
        return `${this.hallNumber} - место ${this.seats}, цена ${this.isIMAX} ₸`
    }
}
const t = new MovieTicket("Dune 2", "A5", 2500);
console.log(t.getInfo())