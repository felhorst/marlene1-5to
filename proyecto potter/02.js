// Ejercicio 2: Inmutabilidad de `const`

// 1. Declara la constante `PI`
const PI= 3.14;

// 2. Intenta reasignar `PI` (esto debería causar un error)
//const PI= 3.14;

// 3. Declara un objeto `circle`
const circle = {
  radius: 10
};

// 4. Modifica la propiedad `radius` de `circle`
circle.radius = 15;

// ¿Qué valor esperas para `radius`?
console.log(circle);