// Score par rapport aux differents caracteres
function ForceDuPassword() {
    const password = Passwordvalue.value;
    let score = 0
    let sécurité =''
}
if (/[a-z]/.test(password)) {
    score = +1 
}
if (/d/.test(password)) {
    score = +2;
}
if (/[A-Z]/.test(password)) {
    score = +1;
}
if (/a-zA-Z0-9/.test(password)) {
    score = +2
}

// définition de quand c'est faible , moyen , fort

if (score <= 8) { 
    sécurité = "Faible";
    //css couleur rouge
}
else if (score <= 14) { 
    sécurité = "moyen";
    //css couleur jaune
}
else if (score > 14 ) { 
    sécurité = "Fort";
    // css couleur vert
}