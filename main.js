// const oquvchi = {
//     ism:"Ozod",
//     age:17,
//     uylangan:true,
//     jinsi:undefined,
// }
// console.log(oquvchi);


// const oquvchi = {
//     login:1234,
//     password:55,
//     ism:"zzz",
//     group:2506,
// }

// const userLogin = +prompt("Login kiriting")
// const userPassword = +prompt("Parol kiriting")

// if(userLogin === oquvchi.login && userPassword === oquvchi.password){
//     alert(`Xush kelibsiz ${oquvchi.ism}`)
// }else{
//     alert("parol yoki login  xato")
// }

const userName = prompt("Ismingizni kiriting")
const userAge = +prompt("Yoshingizni kiriting")
const userNewParol = +prompt("Parolingizni kiriting")
const userNewLogin = +prompt("Login kiriting")

const oquvchi = {
    ism:userName,
    yosh:userAge,
    parol:userNewParol,
    login:userNewLogin,
}

console.log(oquvchi)
