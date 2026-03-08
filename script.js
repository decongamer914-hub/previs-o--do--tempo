let chaveIA = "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"

async function cliqueiNoBotao () {
    let cidade = document.querySelector(".input-cidade").value
    let caixa = document.querySelector(".caixa-media")
    let chave = "2d4a367438556446139d38402a0e538d"
    

    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chave}&units=metric&lang=pt_br`

    let respostaServidor = await fetch (endereco)
    let dadosJson = await respostaServidor.json()
    console.log(dadosJson)

    caixa.innerHTML = `
    <h2 class="cidade">${dadosJson.name}</h2>
    <p class="temp">${dadosJson.main.temp}°C</p>
   <img class="icone-"src="https://openweathermap.org/img/wn/${dadosJson.weather[0].icon}.png" alt="Ícone do clima">
    <p class="umidade">${dadosJson.main.humidity}%</p> 
    <button class="botao-ia" onclick="pedirSugestaoRoupa()">Sugestão de Roupa</button>
    <p class="resposta-ia"></p>
 `
}

function detectaVoz () {
    let reconhecimento = new window.webkitSpeechRecognition()
     reconhecimento.lang = "pt-BR"
     reconhecimento.start()

     reconhecimento.onresult = function(event) {
    let textoTranscrito = event.result[0][0].transcript
    document.querySelector(".input-cidade").value = textoTranscrito
    cliqueiNoBotao()
  }
}

 async function pedirSugestaoRoupa () {
    let temperatura = document.querySelector(".temp").textContent
    let umidade = document.querySelector(".umidade").textContent
    let cidade = document.querySelector(".cidade").textContent

    let resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + chaveIA
        },
        body: JSON.stringify({
            "model": "meta-llama/llama-4-maverick-17b-128e-instruct",
            messages: [
                {
                    role: "user",
                    content: `Dada a temperatura de ${temperatura}, 
                    a umidade de ${umidade}% e a cidade de ${cidade}, 
                    qual roupa você recomendar para o clima atual?`
                }
            ]
        })
    })
    
    let dados = await resposta.json()
    document.querySelector(".resposta-ia").innerHTML = dados.choices[0].message.content
    console.log(dados)

}