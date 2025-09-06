// Ejercicio 1: Diferencias entre `var` y `let`
function displayMessage() {
    var message= "Hello, world!";
    if (true) {
      let message = "Hello, JavaScript!";
      console.log(message);
  }
      console.log(message);
  }
  
  // Llama a la función
  displayMessage();