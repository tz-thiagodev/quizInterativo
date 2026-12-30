const bancoPerguntas = [
    {
        numeroPerg: 1,
        perg: "Onde Jesus nasceu?",
        optA: 'Roma',
        optB: 'Belém',
        optC: 'Grécia',
        optD: 'Jerusalém',
        optCorreta: 'B',
    }, 
    {
        numeroPerg: 2,
        perg: "Qual é a mãe de Jesus?",
        optA: 'Maria Madalena',
        optB: 'Marta',
        optC: 'Ele não teve mãe',
        optD: 'Manuela',
        optCorreta: 'A'
    },

]

let perguntaAtual = 0
let qtsAcertos = 0
const popUpAcerto = document.querySelector('#popUpAcerto')
const popUpErro = document.querySelector('#popUpErro')


console.log(bancoPerguntas[perguntaAtual])





//separacao

function mostrarPergunta() {

    let btnInicio = document.querySelector("#espacoBtnInicio")

    let telaPergunta = document.querySelector(".centralizacaoDiv")

    elemento = bancoPerguntas[perguntaAtual]

    let perguntaNova = ''

console.log(elemento.numeroPerg)
        perguntaNova = `<div id="espacoPerguntas">
            <h2>Pergunta ${elemento.numeroPerg}</h2>
            <p>${elemento.perg}?</p>

            <div id="espacoBotoes">
                <button onclick="validarResposta('A')">${elemento.optA}</button>
                <button onclick="validarResposta('B')">${elemento.optB}</button>
                <button onclick="validarResposta('C')">${elemento.optC}</button>
                <button onclick="validarResposta('D')">${elemento.optD}</button>
            </div>
            
        </div>` 

    telaPergunta.innerHTML = perguntaNova
    btnInicio.innerHTML = '' 
}

console.log(perguntaAtual)

function validarResposta(optEscolhida) {
    console.log(optEscolhida)
    if(optEscolhida === elemento.optCorreta) {

        popUpAcerto.showModal()

        setTimeout(() => {
        popUpAcerto.close();
        }, 2000)

        qtsAcertos++     
    } else {
        popUpErro.showModal()

        setTimeout(() => {
        popUpErro.close();
        }, 2000)        
    }
    
    if (perguntaAtual == bancoPerguntas.length - 1) {
        analiseFim()
        
    } else {
        perguntaAtual++
        mostrarPergunta()
    }

}

function analiseFim() {
let btnInicio = document.querySelector("#espacoBtnInicio")

    let telaPergunta = document.querySelector(".centralizacaoDiv")

    elemento = bancoPerguntas[perguntaAtual]

    let perguntaNova = ''

    console.log(elemento.numeroPerg)
        perguntaNova = `<div id="espacoPerguntas">
            <h2>Fim do quiz!</h2>
            <p>Acertos: ${qtsAcertos}/${bancoPerguntas.length}</p>

            <div id="espacoBotoes">
                <button onclick="location.reload()">Refazer Teste</button>
                
            </div>
            
        </div>` 

    telaPergunta.innerHTML = perguntaNova
    btnInicio.innerHTML = '' 

}