// ==========================================
// Logiciel de suivi de budget
// ==========================================

// Variables globales pour stocker les données
let transactions = JSON.parse(localStorage.getItem('ef_transactions') || 'null');
let typeActuel = 'expense'; // Par défaut c'est une dépense
let filtreActuel = 'all';

// Fonction de lancement au chargement de la page
function initialisation() {
    // Affichage de la date en haut
    const dateDuJour = new Date();
    const optionsDate = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    const optionsHeure = { hour: '2-digit', minute: '2-digit' };
    
    document.getElementById('dateJour').innerHTML = 
        dateDuJour.toLocaleDateString('fr-FR', optionsDate) + 
        '<br>' + 
        dateDuJour.toLocaleTimeString('fr-FR', optionsHeure);

    // On met la date du jour par défaut dans le champ date
    document.getElementById('date-input').value = dateDuJour.toISOString().split('T')[0];

    // Si le stockage est vide, on charge les données de test (depuis data.js)
    if (!transactions) {
        transactions = DEMO_TRANSACTIONS;
        sauvegarder();
    }

    actualiserAffichage();
}

// Pour changer entre Revenu et Dépense dans le formulaire
function setType(t) {
    typeActuel = t;
    // Mise à jour visuelle des boutons
    document.getElementById('btnDepense').className = 'type-btn' + (t === 'expense' ? ' active-depense' : '');
    document.getElementById('btnRevenu').className = 'type-btn' + (t === 'income' ? ' active-revenu' : '');
}

// Pour filtrer la liste (Tout / Revenus / Dépenses)
function setFilter(f, bouton) {
    filtreActuel = f;
    // On nettoie les classes active des autres boutons
    const boutons = document.querySelectorAll('.btn-f');
    for (let i = 0; i < boutons.length; i++) {
        boutons[i].classList.remove('active');
    }
    bouton.classList.add('active');
    actualiserAffichage();
}

// Fonction pour ajouter un mouvement à la liste
function enregistrer() {
    const description = document.getElementById('desc-input').value.trim();
    const montant = parseFloat(document.getElementById('montant-input').value);
    const categorie = document.getElementById('cat-select').value;
    const dateChoisie = document.getElementById('date-input').value;

    // Vérifications de base
    if (description === "") return afficherMessage('⚠️ Il manque la description !');
    if (isNaN(montant) || montant <= 0) return afficherMessage('⚠️ Montant incorrect !');
    if (!dateChoisie) return afficherMessage('⚠️ Choisir une date !');

    // On crée l'objet transaction
    const nouvelleTransaction = {
        id: Date.now(),
        type: typeActuel,
        desc: description,
        amount: montant,
        cat: categorie,
        date: dateChoisie
    };

    // On l'ajoute au début du tableau
    transactions.unshift(nouvelleTransaction);

    sauvegarder();
    actualiserAffichage();

    // Reset des champs
    document.getElementById('desc-input').value = '';
    document.getElementById('montant-input').value = '';

    afficherMessage(typeActuel === 'income' ? '✅ Revenu ajouté' : '✅ Dépense ajoutée');
}

// Supprimer un élément
function supprimerMouvement(idUnique) {
    let nouveauTableau = [];
    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].id !== idUnique) {
            nouveauTableau.push(transactions[i]);
        }
    }
    transactions = nouveauTableau;
    sauvegarder();
    actualiserAffichage();
    afficherMessage('🗑️ Supprimé');
}

function sauvegarder() {
    localStorage.setItem('ef_transactions', JSON.stringify(transactions));
}

// Fonctions utilitaires de formatage
function formatPrix(nb) {
    return nb.toFixed(2).replace('.', ',') + ' €';
}

function formatMaDate(chaineDate) {
    const d = new Date(chaineDate);
    return d.toLocaleDateString('fr-FR');
}

// Gère tout l'affichage
function actualiserAffichage() {
    // 1. Calcul des stats
    let totalRevenus = 0;
    let totalDepenses = 0;
    let nbIncomes = 0;
    let nbExpenses = 0;

    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === 'income') {
            totalRevenus += transactions[i].amount;
            nbIncomes++;
        } else {
            totalDepenses += transactions[i].amount;
            nbExpenses++;
        }
    }

    const solde = totalRevenus - totalDepenses;

    // Mise à jour du DOM
    document.getElementById('solde-total').textContent = formatPrix(solde);
    document.getElementById('total-plus').textContent = formatPrix(totalRevenus);
    document.getElementById('total-moins').textContent = formatPrix(totalDepenses);
    document.getElementById('nb-operations').textContent = transactions.length + " opération(s)";

    // 2. Affichage de la liste filtrée
    const zoneListe = document.getElementById('liste-mouvements');
    let htmlListe = "";
    let compteur = 0;

    for (let i = 0; i < transactions.length; i++) {
        const t = transactions[i];
        
        // On vérifie le filtre
        if (filtreActuel === 'all' || t.type === filtreActuel) {
            compteur++;
            const icone = t.cat.split(' ')[0];
            const nomCat = t.cat.split(' ').slice(1).join(' ');
            const signe = (t.type === 'income' ? '+' : '-');

            htmlListe += `
                <div class="tx-item">
                    <div class="tx-icon">${icone}</div>
                    <div class="tx-info">
                        <div class="tx-name">${t.desc}</div>
                        <div class="tx-meta">
                            <span>${nomCat}</span> • <span>${formatMaDate(t.date)}</span>
                        </div>
                    </div>
                    <div class="tx-amount ${t.type}">
                        ${signe}${formatPrix(t.amount)}
                    </div>
                    <button class="tx-delete" onclick="supprimerMouvement(${t.id})">×</button>
                </div>
            `;
        }
    }

    document.getElementById('count-tx').textContent = compteur;

    if (compteur === 0) {
        zoneListe.innerHTML = '<div class="vide">Aucune transaction trouvée.</div>';
    } else {
        zoneListe.innerHTML = htmlListe;
    }

    // 3. Répartition par catégories
    afficherCategories();
}

function afficherCategories() {
    const zoneCat = document.getElementById('liste-categories');
    let depensesParCat = {};
    let totalDesDepenses = 0;

    // On calcule les totaux par catégorie
    for (let i = 0; i < transactions.length; i++) {
        if (transactions[i].type === 'expense') {
            const c = transactions[i].cat;
            if (!depensesParCat[c]) depensesParCat[c] = 0;
            depensesParCat[c] += transactions[i].amount;
            totalDesDepenses += transactions[i].amount;
        }
    }

    let htmlCat = "";
    const entrees = Object.entries(depensesParCat);

    if (entrees.length === 0) {
        zoneCat.innerHTML = '<div class="vide-cat">Rien à analyser.</div>';
        return;
    }

    // Tri simple pour mettre les plus grosses dépenses en haut
    entrees.sort((a, b) => b[1] - a[1]);

    for (let i = 0; i < entrees.length; i++) {
        const nom = entrees[i][0];
        const valeur = entrees[i][1];
        const pourcentage = (valeur / entrees[0][1]) * 100; // Barre relative au max

        htmlCat += `
            <div class="cat-bar-item">
                <div class="cat-bar-label">
                    <span>${nom}</span>
                    <span>${formatPrix(valeur)}</span>
                </div>
                <div class="cat-bar-track">
                    <div class="cat-bar-fill" style="width:${pourcentage}%"></div>
                </div>
            </div>
        `;
    }
    zoneCat.innerHTML = htmlCat;
}

// Fonction pour les notifications
function afficherMessage(msg) {
    const alerte = document.getElementById('alerte-msg');
    alerte.textContent = msg;
    alerte.classList.add('show');
    setTimeout(() => {
        alerte.classList.remove('show');
    }, 2000);
}

// Au démarrage
initialisation();