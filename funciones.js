
    function mostrardatos(){
    var nombre = document.getElementById("nombre").value;
    var apellido = document.getElementById("apellido").value;
    var  documento = document.getElementById("documento").value;
    var correo = document.getElementById("correo").value;
    var edad = document.getElementById("edad").value;   

    alert ("hola "+ nombre +"" + apellido +" documento: "+ documento +" correo: "+ correo +" edad: "+ edad );
    }

    function validarformulario() {

        var nombre = document.getElementById("nombre").value;
        var apellido = document.getElementById("apellido").value;
        var documento = document.getElementById("documento").value;
        var correo = document.getElementById("correo").value;
        var edad = document.getElementById("edad").value;   
        if (nombre == ""|| apellido == "" || documento == "" || correo == "" || edad == "") {
            alert("por favor complete todos los campos");
            return false;
        }
        else {
            alert("datos enviados correctamente");
        }
        if (edad ||edad>80) {
            alert("el usuario no cumple con la edad requerida");
            return false;
        }
    }