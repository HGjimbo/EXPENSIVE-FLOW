# 💸 ExpenseFlow — Tracker de Dépenses

> Projet personnel réalisé en fin de L2 par · byNJ

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## Aperçu

ExpenseFlow est une application web de gestion de budget personnel — entièrement en HTML, CSS et JavaScript vanilla. Les données persistent entre les sessions grâce au **localStorage**.

L'interface dark & moderne permet de suivre ses revenus et dépenses en temps réel, avec une répartition visuelle par catégorie.

---

## Fonctionnalités

-  Ajout de transactions (revenus / dépenses)
-  Statistiques en temps réel (solde, total revenus, total dépenses)
-  Catégorisation avec 9 catégories disponibles
-  Filtres (tout / revenus / dépenses)
-  Répartition des dépenses par catégorie avec barres animées
-  Suppression d'une transaction au survol
-  Persistance des données via **localStorage**
-  Notifications toast pour chaque action
-  Interface responsive

---

## Structure du projet

```
expenseflow/
├── index.html        # Structure HTML
├── css/
│   └── style.css     # Styles (dark theme, animations, responsive)
└── js/
    ├── data.js       # Données de démo + constantes
    └── app.js        # Logique principale (CRUD, rendu, localStorage)
```

---

## Lancer le projet

Aucune installation nécessaire. Il suffit d'ouvrir `index.html` dans un navigateur :

```bash
# Cloner le repo
git clone https://github.com/byNJ/expenseflow.git

# Ouvrir dans le navigateur
open index.html
```

---

## Ce que j'ai appris

- Architecture JavaScript en **modules séparés** (données / logique)
- Gestion complète du **CRUD** (Create, Read, Update, Delete) côté client
- Persistance des données avec **localStorage**
- **Rendu dynamique** du DOM sans framework
- Gestion d'**état global** (filtres, types, transactions)
- Animations CSS avancées et transitions fluides
- Design **responsive** avec CSS Grid

---

## Auteur

**byNJ** · L2 Informatique  
[GitHub](https://github.com/byNJ)
