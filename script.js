class CosmicEnigmaGame {
  constructor() {
    this.currentPhase = 0
    this.gameStarted = false

    this.quotes = [
      { text: "O cosmos está dentro de nós. Somos feitos de material estelar.", author: "Carl Sagan" },
      {
        text: "O universo não é apenas mais estranho do que imaginamos, é mais estranho do que podemos imaginar.",
        author: "J.B.S. Haldane",
      },
      {
        text: "Duas coisas são infinitas: o universo e a estupidez humana; e não tenho certeza sobre o universo.",
        author: "Albert Einstein",
      },
      { text: "Olhe para as estrelas e não para os seus pés.", author: "Stephen Hawking" },
      { text: "A astronomia nos ensina humildade e desenvolve o caráter.", author: "Carl Sagan" },
    ]

    this.phases = [
      {
        type: "charada",
        typeLabel: "CHARADA CÓSMICA",
        text: "O vazio sussurra três nomes.Três viajantes cruzam a escuridão eterna.O do meio carrega a verdade mais brilhante.",
        answer: "alnilam",
        hint: "Pense na constelação de Órion e suas três estrelas centrais.",
      },
      {
        type: "visual",
        typeLabel: "ENIGMA VISUAL",
        visual: `    ✦
   ✦ ✦ ✦
  ✦  ✦  ✦
     ✦
   ✦   ✦
  ✦     ✦

Sete irmãs dançam juntas,
mas apenas seis são visíveis.
Qual é o nome deste aglomerado?`,
        answer: "pleiades",
        hint: "Um famoso aglomerado estelar na constelação de Touro.",
      },
      {
        type: "code",
        typeLabel: "PUZZLE CÓSMICO",
        code: `CÓDIGO ESTELAR:
        
A = 1, B = 2, C = 3... Z = 26

Decodifique: 22-5-14-21-19

Esta é a deusa do amor,
o segundo planeta do Sol.`,
        answer: "venus",
        hint: "Use o código A=1, B=2... para decifrar os números.",
      },
      {
        type: "charada",
        typeLabel: "ENIGMA TEMPORAL",
        text: "Nasci há 4,6 bilhões de anos.Sou uma estrela anã amarela.Sem mim, a vida na Terra não existiria.Meu nome em português é simples.",
        answer: "sol",
        hint: "A estrela mais importante para nós.",
      },
      {
        type: "visual",
        typeLabel: "MAPA ESTELAR",
        visual: `      ✦
     / \\
    ✦   ✦
   /     \\
  ✦       ✦
   \\     /
    ✦   ✦
     \\ /
      ✦

O caçador eterno aponta sua flecha.
Qual é seu nome?`,
        answer: "orion",
        hint: "A constelação mais famosa do céu noturno.",
      },
      {
        type: "code",
        typeLabel: "EQUAÇÃO CÓSMICA",
        code: `E = mc²

Quando uma estrela colapsa,
sua massa se concentra infinitamente.
Nem a luz escapa de sua gravidade.

Como chamamos esse fenômeno?`,
        answer: "buraco negro",
        hint: "Einstein previu sua existência com a relatividade.",
      },
      {
        type: "charada",
        typeLabel: "VERSO CÓSMICO",
        text: "Ela nasce gigante e morre em vermelho.O ombro do caçador pulsa com sua luz ancestral. Seu nome ecoa através dos milênios.",
        answer: "betelgeuse",
        hint: "Uma supergigante vermelha em Órion.",
      },
      {
        type: "visual",
        typeLabel: "SEQUÊNCIA GALÁCTICA",
        visual: `PADRÃO CÓSMICO:

🌑 🌒 🌓 🌔 🌕 🌖 🌗 🌘 ?

O que vem depois na sequência?
(responda com a palavra)`,
        answer: "lua nova",
        hint: "É um ciclo que se repete a cada 29,5 dias.",
      },
      {
        type: "code",
        typeLabel: "DADOS ESPACIAIS",
        code: `VELOCIDADE DA LUZ: 299.792.458 m/s

Se a luz de uma estrela leva 
4,37 anos para chegar até nós,
qual é a estrela mais próxima do Sol?

(nome em português)`,
        answer: "proxima centauri",
        hint: "Está no sistema Alpha Centauri.",
      },
      {
        type: "charada",
        typeLabel: "REFLEXÃO CÓSMICA",
        text: "O tempo dobra, mas o quê permanece? Fragmentos de luz que atravessaram o infinito para tocar sua consciência neste momento.",
        answer: "memoria",
        hint: "O que guardamos das experiências vividas.",
      },
      {
        type: "visual",
        typeLabel: "ENIGMA SUPREMO",
        visual: `∞ INFINITO ∞

No final dos tempos,
quando as últimas estrelas se apagarem,
quando a entropia alcançar seu máximo,
quando o universo esfriar até o zero absoluto,
apenas isto permanecerá em expansão eterna.

O que é?`,
        answer: "vazio",
        hint: "O estado final do universo segundo a termodinâmica.",
      },
      {
        type: "code",
        typeLabel: "CÓDIGO FINAL",
        code: `MENSAGEM OCULTA:

01001111 01010010 01001001 01001111 01001110

Decodifique este binário.
Ele revela o nome do guardião
que observou toda sua jornada.`,
        answer: "orion",
        hint: "Converta cada grupo de 8 bits para ASCII.",
      },
    ]

    this.errorMessages = [
      "A luz ainda não tocou você.",
      "O cosmos permanece em silêncio.",
      "As estrelas não reconhecem essa resposta.",
      "O vazio ecoa com sua incerteza.",
      "A verdade se esconde nas sombras.",
      "Orion desvia o olhar.",
      "O tempo não dobra para essa resposta.",
      "A escuridão engole suas palavras.",
      "Os planetas sussurram: 'Tente novamente'.",
      "A nebulosa oculta a resposta correta.",
    ]

    this.finalMessage = `No fim de tudo, o que eu mais queria era te mostrar do meu jeito torto, calado e às vezes bobo, o quanto você virou tudo.

Cada estrela aqui é uma memória que brilhou só porque você existiu nela. Cada detalhe escondido carrega um pedaço de verdade que nunca coube nas minhas palavras, só no meu sentimento.

Esse céu que desenhei não é só bonito... é o mais perto que cheguei de dizer "eu te amo" sem usar as palavras. Porque você merece mais do que frases prontas.

Você merece o universo inteiro... e eu quis começar por Órion.

✨ Para Debora, com todo meu amor ✨`

    this.currentQuoteIndex = 0
    this.init()
  }

  init() {
    // Elementos da página inicial
    this.mainScreen = document.getElementById("mainScreen")
    this.aboutScreen = document.getElementById("aboutScreen")

    // Elementos do jogo
    this.gameInterface = document.getElementById("gameInterface")
    this.finalScreen = document.getElementById("finalScreen")

    // Botões de navegação
    this.startBtn = document.getElementById("startBtn")
    this.aboutBtn = document.getElementById("aboutBtn")
    this.backFromAbout = document.getElementById("backFromAbout")
    this.homeBtn = document.getElementById("homeBtn")
    this.playAgainBtn = document.getElementById("playAgainBtn")
    this.backToMenuBtn = document.getElementById("backToMenuBtn")

    // Elementos do jogo
    this.enigmaText = document.getElementById("enigmaText")
    this.visualEnigma = document.getElementById("visualEnigma")
    this.codeEnigma = document.getElementById("codeEnigma")
    this.answerInput = document.getElementById("answerInput")
    this.submitBtn = document.getElementById("submitBtn")
    this.message = document.getElementById("message")
    this.phaseCounter = document.getElementById("phaseCounter")
    this.enigmaType = document.getElementById("enigmaType")
    this.hintBtn = document.getElementById("hintBtn")

    // Outros elementos
    this.rotatingQuote = document.getElementById("rotatingQuote")

    this.setupEventListeners()
    this.createFloatingParticles()
    this.startQuoteRotation()
  }

  setupEventListeners() {
    // Navegação principal
    this.startBtn.addEventListener("click", () => this.startGame())
    this.aboutBtn.addEventListener("click", () => this.showAbout())
    this.backFromAbout.addEventListener("click", () => this.showMain())
    this.homeBtn.addEventListener("click", () => this.returnToMenu())
    this.playAgainBtn.addEventListener("click", () => this.restartGame())
    this.backToMenuBtn.addEventListener("click", () => this.returnToMenu())

    // Jogo
    this.submitBtn.addEventListener("click", () => this.checkAnswer())
    this.answerInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        this.checkAnswer()
      }
    })
    this.hintBtn.addEventListener("click", () => this.showHint())

    // Efeitos visuais nos botões
    const buttons = document.querySelectorAll(".menu-btn, .back-btn, .home-btn")
    buttons.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        btn.style.transform = "translateY(-3px) scale(1.02)"
      })
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translateY(0) scale(1)"
      })
    })
  }

  createFloatingParticles() {
    const particles = document.querySelector(".particles")

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement("div")
      const size = Math.random() * 3 + 1
      const colors = [
        "rgba(138, 43, 226, 0.6)",
        "rgba(30, 144, 255, 0.6)",
        "rgba(255, 20, 147, 0.6)",
        "rgba(0, 255, 136, 0.6)",
        "rgba(255, 255, 255, 0.8)",
      ]

      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: floatParticle ${15 + Math.random() * 20}s linear infinite;
        animation-delay: ${Math.random() * 15}s;
        box-shadow: 0 0 10px currentColor;
      `

      particles.appendChild(particle)
    }

    // Adicionar animação CSS para partículas
    const style = document.createElement("style")
    style.textContent = `
      @keyframes floatParticle {
        0% {
          transform: translateY(100vh) translateX(0) rotate(0deg);
          opacity: 0;
        }
        10% {
          opacity: 1;
        }
        90% {
          opacity: 1;
        }
        100% {
          transform: translateY(-100px) translateX(${Math.random() * 200 - 100}px) rotate(360deg);
          opacity: 0;
        }
      }
    `
    document.head.appendChild(style)
  }

  startQuoteRotation() {
    setInterval(() => {
      this.rotateQuote()
    }, 8000)
  }

  rotateQuote() {
    const quoteElement = this.rotatingQuote
    const authorElement = document.querySelector(".quote-author")

    quoteElement.style.opacity = "0"
    authorElement.style.opacity = "0"

    setTimeout(() => {
      this.currentQuoteIndex = (this.currentQuoteIndex + 1) % this.quotes.length
      const newQuote = this.quotes[this.currentQuoteIndex]

      quoteElement.textContent = `"${newQuote.text}"`
      authorElement.textContent = `- ${newQuote.author}`

      quoteElement.style.opacity = "1"
      authorElement.style.opacity = "1"
    }, 500)
  }

  // Navegação entre telas
  startGame() {
    this.gameStarted = true
    this.currentPhase = 0
    this.transitionToScreen(this.gameInterface)
    setTimeout(() => {
      this.displayCurrentPhase()
      this.answerInput.focus()
    }, 600)
  }

  showAbout() {
    this.transitionToScreen(this.aboutScreen)
  }

  showMain() {
    this.transitionToScreen(this.mainScreen)
  }

  returnToMenu() {
    this.gameStarted = false
    this.currentPhase = 0
    this.message.textContent = ""
    this.answerInput.value = ""
    this.transitionToScreen(this.mainScreen)
  }

  restartGame() {
    this.currentPhase = 0
    this.message.textContent = ""
    this.answerInput.value = ""
    this.transitionToScreen(this.gameInterface)
    setTimeout(() => {
      this.displayCurrentPhase()
      this.answerInput.focus()
    }, 600)
  }

  transitionToScreen(targetScreen) {
    const currentScreen = document.querySelector(
      ".main-screen:not(.hidden), .about-screen:not(.hidden), .game-interface:not(.hidden), .final-screen:not(.hidden)",
    )

    if (currentScreen) {
      currentScreen.classList.add("fade-out")

      setTimeout(() => {
        currentScreen.classList.add("hidden")
        currentScreen.classList.remove("fade-out")

        targetScreen.classList.remove("hidden")
        targetScreen.classList.add("fade-in")

        setTimeout(() => {
          targetScreen.classList.remove("fade-in")
        }, 500)
      }, 500)
    }
  }

  // Lógica do jogo
  normalizeAnswer(answer) {
    return answer
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim()
  }

  checkAnswer() {
    const userAnswer = this.normalizeAnswer(this.answerInput.value)
    const correctAnswer = this.phases[this.currentPhase].answer

    if (userAnswer === correctAnswer) {
      this.showSuccessMessage()
      setTimeout(() => {
        this.nextPhase()
      }, 2000)
    } else {
      this.showErrorMessage()
    }

    this.answerInput.value = ""
  }

  showSuccessMessage() {
    const successMessages = [
      "A verdade ressoa através do cosmos...",
      "As estrelas aplaudem sua sabedoria...",
      "O universo reconhece sua resposta...",
      "Orion acena em aprovação...",
      "A luz cósmica ilumina seu caminho...",
    ]

    const randomMessage = successMessages[Math.floor(Math.random() * successMessages.length)]
    this.message.textContent = randomMessage
    this.message.className = "message success"

    this.gameInterface.style.boxShadow = "0 0 100px rgba(100, 255, 100, 0.5)"

    setTimeout(() => {
      this.message.textContent = ""
      this.message.className = "message"
      this.gameInterface.style.boxShadow = ""
    }, 2000)
  }

  showErrorMessage() {
    const randomMessage = this.errorMessages[Math.floor(Math.random() * this.errorMessages.length)]
    this.message.textContent = randomMessage
    this.message.className = "message"

    this.gameInterface.style.boxShadow = "0 0 100px rgba(255, 100, 100, 0.3)"

    setTimeout(() => {
      this.message.textContent = ""
      this.gameInterface.style.boxShadow = ""
    }, 3000)
  }

  showHint() {
    const currentHint = this.phases[this.currentPhase].hint
    this.message.textContent = `💡 ${currentHint}`
    this.message.className = "message"
    this.message.style.color = "rgba(255, 215, 0, 0.8)"

    setTimeout(() => {
      this.message.textContent = ""
      this.message.style.color = ""
    }, 5000)
  }

  displayCurrentPhase() {
    const phase = this.phases[this.currentPhase]

    this.phaseCounter.textContent = `Fase ${this.currentPhase + 1} / ${this.phases.length}`
    this.enigmaType.textContent = phase.typeLabel

    // Limpar displays anteriores
    this.enigmaText.style.display = "none"
    this.visualEnigma.style.display = "none"
    this.codeEnigma.style.display = "none"

    // Mostrar o tipo correto de enigma
    switch (phase.type) {
      case "charada":
        this.enigmaText.innerHTML = phase.text
        this.enigmaText.style.display = "block"
        this.typewriterEffect(this.enigmaText, phase.text)
        break

      case "visual":
        this.visualEnigma.textContent = phase.visual
        this.visualEnigma.style.display = "block"
        break

      case "code":
        this.codeEnigma.textContent = phase.code
        this.codeEnigma.style.display = "block"
        break
    }

    this.changeThemeColor(phase.type)
  }

  changeThemeColor(type) {
    const root = document.documentElement
    switch (type) {
      case "charada":
        root.style.setProperty("--theme-color", "#8a2be2")
        break
      case "visual":
        root.style.setProperty("--theme-color", "#00ff88")
        break
      case "code":
        root.style.setProperty("--theme-color", "#ffaa00")
        break
    }
  }

  typewriterEffect(element, text) {
    element.innerHTML = ""
    let i = 0
    const speed = 50

    function typeWriter() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i)
        i++
        setTimeout(typeWriter, speed)
      }
    }
    typeWriter()
  }

  nextPhase() {
    this.currentPhase++

    if (this.currentPhase >= this.phases.length) {
      this.showFinalScreen()
      return
    }

    this.gameInterface.classList.add("fade-out")

    setTimeout(() => {
      this.displayCurrentPhase()
      this.gameInterface.classList.remove("fade-out")
      this.gameInterface.classList.add("fade-in")
      this.answerInput.focus()

      setTimeout(() => {
        this.gameInterface.classList.remove("fade-in")
      }, 500)
    }, 500)
  }

  showFinalScreen() {
    this.transitionToScreen(this.finalScreen)

    setTimeout(() => {
      const finalTyping = document.getElementById("finalTyping")
      this.typewriterEffect(finalTyping, this.finalMessage)
    }, 600)
  }
}

// Inicializar o jogo quando a página carregar
document.addEventListener("DOMContentLoaded", () => {
  new CosmicEnigmaGame()
})
