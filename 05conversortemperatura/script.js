// Funciones de conversión
function celsiusAFahrenheit(c) {
  return (c * 9/5) + 32;
}

function celsiusAKelvin(c) {
  return c + 273.15;
}

function fahrenheitACelsius(f) {
  return (f - 32) * 5/9;
}

function fahrenheitAKelvin(f) {
  return celsiusAKelvin(fahrenheitACelsius(f));
}

function kelvinACelsius(k) {
  return k - 273.15;
}

function kelvinAFahrenheit(k) {
  return celsiusAFahrenheit(kelvinACelsius(k));
}

// Función principal para convertir según unidades
function convertirTemperatura(valor, desde, hacia) {
  if (desde === hacia) {
    return valor; // mismo tipo, sin cambios
  }

  switch (desde) {
    case "celsius":
      if (hacia === "fahrenheit") return celsiusAFahrenheit(valor);
      if (hacia === "kelvin") return celsiusAKelvin(valor);
      break;

    case "fahrenheit":
      if (hacia === "celsius") return fahrenheitACelsius(valor);
      if (hacia === "kelvin") return fahrenheitAKelvin(valor);
      break;

    case "kelvin":
      if (hacia === "celsius") return kelvinACelsius(valor);
      if (hacia === "fahrenheit") return kelvinAFahrenheit(valor);
      break;
  }

  return null; // caso no contemplado
}

// Manejo del botón y mostrar resultado
document.getElementById("convertBtn").addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("inputTemp").value);
  const desde = document.getElementById("inputUnit").value;
  const hacia = document.getElementById("outputUnit").value;
  const resultadoDiv = document.getElementById("result");

  if (isNaN(valor)) {
    resultadoDiv.textContent = "Por favor, ingresa un número válido.";
    return;
  }

  const resultado = convertirTemperatura(valor, desde, hacia);
  if (resultado === null) {
    resultadoDiv.textContent = "Conversión no válida.";
  } else {
    resultadoDiv.textContent = `Resultado: ${resultado.toFixed(2)} °${hacia === 'celsius' ? 'C' : hacia === 'fahrenheit' ? 'F' : 'K'}`;
  }
});
