let age = prompt('введите свой возраст')

if (age < 18) {
    alert('вы еще молоды')
} else if (age < 50) {
    alert('вам нужно работать')
} else if (age < 59) {
    alert('вам скоро на пенсию')
} else if (age < 100) {
    alert('вы пенсионер')
} else {
    alert('что то пошло не так')
}

let time = prompt("введите время")

if (time < 6) {
    alert('часа ночи')
} else if (time < 10) {
    alert(' часов утра')
} else if (time < 15) {
    alert(' часа дня')
} else if (time < 23) {
    alert('часов вечера')
} else {
    alert('что то пошло не так')
}

let a = Number(prompt("введите первое число"))
let b = Number(prompt("введите второе число"))
let c = Number(prompt("ведите третье число"))

if (isNaN(a) || isNaN(b) || isNaN(c)) {
    alert('что то пошло не так')
} else if (
    (a > b && a < c) || (a < b && a > c)
) {
    alert('среднее число ' + a)
} else if (
    (b > a && b < c) || (b < a && b > c)
) {
    alert('среднее число ' + b)
} else {
    alert('среднее число ' + c)
}