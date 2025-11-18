// --- AJAX pour envoyer un message ---
function EnvoyerMessage(Message) {

fetch("php.php", {
    method: "POST",
    headers: {
        "Content-Type": "x/json",
},
    body: JSON.stringify({ message: Message })
})

.then(response => {
    if (!response.ok) {
        throw new Error("Erreur HTTP : " + response.status);
}
    return response.json();
})

.then(data => {
    console.log("Message envoyé :", data);
    AfficherMessage(Message);    
})

.catch(error => {
    console.error("Erreur réseau :", error);
});
}

// contenu du message et condition sur les caracteres

const MessageInput = document.getElementById ('MessageInput')
const ContenuMessage = document.getElementById('ContenuMessage').addEventListener("Message Envoyé");
const BouttonEnvoie = document.getElementById ('BouttonEnvoie')
  if (ContenuMessage.lenght < 3) {
    ErreurElement.ContenuMessage = "Le message doit contenir au moins 3 caractères.";
    EnvoyerMessageViaAjax(ContenuMessage); 
  }
