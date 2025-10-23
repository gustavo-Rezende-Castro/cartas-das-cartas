fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1")
  .then(r => r.json())
  .then(data => console.log(data))
  .catch(err => console.error("Erro:", err));
const deckId = "10kpwaeq49o3"; // seu deck_id

fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=2`)
  .then(r => r.json())
  .then(data => {
    console.log("Cartas compradas:");
    console.log(data.cards);
  })
  .catch(err => console.error("Erro:", err));
