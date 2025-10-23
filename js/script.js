async function acharClima() {
    const api_key = "96661c4b733fddc9c54115c1d4d44a6b";
    let clim_api = "";

    let cidadeNome = document.getElementById("cidade").value;
    
    // textos do html para exibir informações
    let temp = document.getElementById("temp");
    let vento = document.getElementById("vento");
    let desc = document.getElementById("desc");
    let temp_max = document.getElementById("temp_max");
    let temp_min = document.getElementById("temp_min");
    let sens_term = document.getElementById("sens_term");
    let dir_vento = document.getElementById("dir_vento");
    
    clim_api = `https://api.openweathermap.org/data/2.5/weather?q=${cidadeNome}&appid=${api_key}&units=metric&lang=pt_br`;
    let result = await fetch(clim_api);
    let climaCidade = await result.json();
    
    temp.innerHTML = `Temperatura: ${climaCidade.main.temp}°C`;
    temp_max.innerHTML = `Temperatura maxima: ${climaCidade.main.temp_max}°C`;
    temp_min.innerHTML = `Temperatura minima: ${climaCidade.main.temp_min}°C`;
    vento.innerHTML = `Velocidade do vento: ${climaCidade.wind.speed}m/s`;
    dir_vento.innerHTML = `Ângulo do vento: ${climaCidade.wind.deg}°`;
    desc.innerHTML = `Descrição: ${(climaCidade.weather[0].description)}`;
    sens_term.innerHTML = `Sensação termica: ${climaCidade.main.feels_like}°C`;
}