let temperature = prompt("Enter the temperature");
temperature = parseFloat(temperature);

let scale = prompt("Is it Celsius or Fahrenheit? Type C or F: ");
scale = scale.toLowerCase();

function convertTemperature(scale, temperature) {
    if (scale == "c") {
        return (temperature * 9 / 5) + 32;
    } else {
        return (temperature - 32) * 5 / 9;
    }
}

let result = convertTemperature(scale, temperature);

let output = "";

if (scale == "c") {
    output = temperature + "°C = " + result.toFixed(1) + "°F";
} else {
    output = temperature + "°F = " + result.toFixed(1) + "°C";
}

document.getElementById("results").innerHTML = output;