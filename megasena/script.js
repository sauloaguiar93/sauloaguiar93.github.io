// Jogos previamente cadastrados
const participantes = [
    { nome: "Thiago Melo" }, 
    { nome: "Rennan Brito" },
    { nome: "Antonio Oliveira" }, 
    { nome: "Lelis Aguiar" },
    { nome: "Hary Daniel" }, 
    { nome: "Cicero Lopes" },
    { nome: "Wanderson Pamplona" }, 
    { nome: "Diego Felix" },
    { nome: "Rafaella Nascimento" },
    { nome: "Jedson Cardoso" },
    { nome: "Claudio Padilha" },
    { nome: "André Melo" },
    { nome: "Wanderson Brito" },
    { nome: "Edriel Chagas" }, 
    { nome: "Paulo Ferreira" }, 
    { nome: "Carolina Costa" }, 
    { nome: "Edbruno Silva" }, 
    { nome: "Marcia Santos" }, 
    { nome: "Yasmim Pantoja" }, 
    { nome: "Yasmim Pantoja (José Moura)" },
    { nome: "Ilailson Rocha" },
    { nome: "Suely Aguiar" }, 
    { nome: "Raimundo Aguiar" }, 
    { nome: "Romero Santana" },
    { nome: "Nélio Dias" },
    { nome: "Ney Barros" },
    { nome: "Mayco Dias" },
    { nome: "Sara Aguiar" },
    { nome: "Romero Santana (Jose)"},
    { nome: "Romero Santana (Raquel)"},
    { nome: "Pedro Souza (Jedson)" },
    { nome: "Nonata Souza (Jedson)" },
    { nome: "Elder Thiago" },
    { nome: "Gilson Clê"},
    { nome: "Wander Melo" },
    { nome: "Fabiano Paz" },
    { nome: "Saulo Aguiar" }, 
    { nome: "Gustavo Christino" },
    { nome: "Tentem Souza" },
    { nome: "Manoel Neto" },
    { nome: "Romulo Kleber" }, 
    { nome: "Ronaldo Souza" },
    { nome: "Ronaldo Souza" },
    { nome: "Claudia Albuquerque" }, 
    { nome: "Fabricio Pereira" }, 
    { nome: "Jorzinaldo Correa" },
    { nome: "Marcus Né" }, 
    { nome: "Leandro Pedro" }, 
    { nome: "Frank Sampaio" }, 
    { nome: "Wesley Souza" },
    // { nome: "Marcos Almeida" },
    // { nome: "Frank Sampaio" },
    // { nome: "Romulo Rocha" },
    // { nome: "Romulo Rocha" },
    // { nome: "Antonio Oliveira" }, 
    // { nome: "Ronaldo Souza" },
    // { nome: "Ronaldo Souza" },
    // { nome: "Marcus Né" }, 
    // { nome: "Marcus Né" }, 
    // { nome: "Samuel Cordeiro" }, 
    // { nome: "Samuel Cordeiro" }, 
    // { nome: "Roberto Mendes" },
    // { nome: "Naldo Souza" }, 
    // { nome: "Reginaldo Sales" },  
    // { nome: "Maria Sousa" }, 
    // { nome: "Paulo Victor" }, 
    // { nome: "Kelly Gomes" }, 
    // { nome: "Carolina Costa" },
    // { nome: "Emerson Marcelo" },
    // { nome: "Claudia Albuquerque" },
    // { nome: "Antonio Freitas" }, 
    // { nome: "Tania Maria" },
    // { nome: "Tania Maria" },
  // { nome: "Ivanildo Tavares" },
  // { nome: "Benaldo Lima" },
  // { nome: "Maia Batista" },
  // { nome: "João Ricardo" }, 
  ];


  function displayParticipants() {
    const participantsList = document.getElementById('participantsList');
    participantsList.innerHTML = '';

    participantes.forEach(participante => {
      const li = document.createElement('li');
      li.className = 'list-group-item d-flex align-items-center gap-2';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = participante.nome;
      li.appendChild(nameSpan);

      if (participante.meiaCota) {
        const badge = document.createElement('span');
        badge.className = 'badge bg-light text-secondary border';
        badge.textContent = 'meia';
        li.appendChild(badge);
      }

      participantsList.appendChild(li);
    });
  }

const jogos = [
];

  function calculateTotal() {
    const amountPerPerson = 60;
    const totalCotas = participantes.reduce((s, p) => s + (p.meiaCota ? 0.5 : 1), 0);
    const totalAmount = totalCotas * amountPerPerson;

    document.getElementById('totalValue').textContent = `R$ ${totalAmount.toFixed(2)}`;
  }

  const participantsModal = document.getElementById('participantsModal');
  participantsModal.addEventListener('shown.bs.modal', calculateTotal);

  function displayGames() {
    let gamesHTML = "<h3 class='mb-4'>Jogos Cadastrados</h3>";

    jogos.forEach((jogo, index) => {
      let jogoHTML = jogo.map(num =>
        `<span class="number">${num}</span>`
      ).join('');

      gamesHTML += `
        <div class="game-card" id="jogo-${index}">
          <div class="game-header">
            <span class="game-title">Jogo ${index + 1}</span>
            <span class="badge bg-success" id="acertos-${index}">Acertos: 0</span>
          </div>
          <div class="game-numbers">${jogoHTML}</div>
        </div>
      `;
    });

    document.getElementById('gamesList').innerHTML = gamesHTML;
  }

  function checkNumbers() {
    const drawnNumbers = document.getElementById('drawnNumbers').value.split(',').map(Number);
    const validDrawnNumbers = drawnNumbers.filter(num => !isNaN(num) && num > 0 && num <= 60);

    let acertos6 = 0;
    let acertos5 = 0;
    let acertos4 = 0;
    let acertos3 = 0;
    let acertos2 = 0;
    jogos.forEach((jogo, index) => {
      const matchedNumbers = jogo.filter(num => validDrawnNumbers.includes(num));

      let jogoHTML = jogo.map(num =>
        validDrawnNumbers.includes(num)
        ? `<span class="number matched">${num}</span>`
        : `<span class="number">${num}</span>`
      ).join('');

      document.getElementById(`jogo-${index}`).innerHTML = `
        <div class="game-header">
          <span class="game-title">Jogo ${index + 1}</span>
          <span class="badge bg-success">Acertos: ${matchedNumbers.length}</span>
        </div>
        <div class="game-numbers">${jogoHTML}</div>
      `;

      switch (matchedNumbers.length) {
        case 6:
          acertos6++;
          break;
        case 5:
          acertos5++;
          break;
        case 4:
          acertos4++;
          break;
        case 3:
          acertos3++;
          break;
        case 2:
          acertos2++;
          break;
      }
    });

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = `
      <div class="results-card">
        <div class="results-title">Resultado da Conferência</div>
        <div class="result-row">
          <span class="result-label">6 acertos</span>
          <span class="result-value ${acertos6 > 0 ? 'highlight' : ''}">${acertos6}</span>
        </div>
        <div class="result-row">
          <span class="result-label">5 acertos</span>
          <span class="result-value ${acertos5 > 0 ? 'highlight' : ''}">${acertos5}</span>
        </div>
        <div class="result-row">
          <span class="result-label">4 acertos</span>
          <span class="result-value ${acertos4 > 0 ? 'highlight' : ''}">${acertos4}</span>
        </div>
        <div class="result-row">
          <span class="result-label">3 acertos</span>
          <span class="result-value ${acertos3 > 0 ? 'highlight' : ''}">${acertos3}</span>
        </div>
        <div class="result-row">
          <span class="result-label">2 acertos</span>
          <span class="result-value ${acertos2 > 0 ? 'highlight' : ''}">${acertos2}</span>
        </div>
      </div>
    `;
  }


  document.getElementById("drawnNumbers").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      checkNumbers();
    }
  });

  (function() {
  const url = new URL(window.location.href);
  url.searchParams.set('_', Date.now());
  window.history.replaceState(null, '', url.toString());
})();

window.onload = function() {
    displayGames();
    displayParticipants();
  };
