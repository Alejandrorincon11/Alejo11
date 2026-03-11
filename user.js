// Ingresar usuario,contraseña y confirmar contraseña
let user = prompt("Ingresen su usuario")
let password = prompt("Ingrese su contraseña")
let password2 = prompt("Confirme su contraseña")

if(password!==password2) {
    alert ("Las contraseñas no coinciden")
} else if (password.length < 6 || password.length > 10){
    alert ("La contraseña tiene que tener mínimo 6 caractéres y máximo 10")
} else{
    alert ("Usuario creado con éxito")
}
