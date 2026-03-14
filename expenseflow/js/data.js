// ==========================================
//DONNEES DE TEST
// Permet d'avoir des exemples au premier lancement
// ==========================================

const DEMO_TRANSACTIONS = [
    { 
        id: 1, 
        type: 'income',  
        desc: 'Virement stage',     
        amount: 800,  
        cat: 'Salaire',      
        date: '2026-03-01' 
    },
    { 
        id: 2, 
        type: 'expense', 
        desc: 'Loyer CROUS',             
        amount: 420,  
        cat: 'Logement',      
        date: '2026-03-02' 
    },
    { 
        id: 3, 
        type: 'expense', 
        desc: 'Courses semaine',        
        amount: 52.30, 
        cat: ' Alimentation',  
        date: '2026-03-05' 
    },
    { 
        id: 4, 
        type: 'expense', 
        desc: 'Netflix / Spotify',  
        amount: 9.99,  
        cat: ' Loisirs',       
        date: '2026-03-06' 
    },
    { 
        id: 5, 
        type: 'expense', 
        desc: 'Carte Transport',        
        amount: 88.80, 
        cat: ' Transport',     
        date: '2026-03-03' 
    }
];

// Couleurs utilisées pour les barres de catégories
const COULEURS_APP = [
    '#7c6aff', '#ff6a8a', '#6affd4', '#fbbf24', '#f87171',
    '#4ade80', '#60a5fa', '#e879f9', '#fb923c', '#a3e635'
];