# Trois requêtes HTTP observées 

Site étudié : https://suguline.com

| N° | Ressource (colonne « Nom ») | Méthode | URL complète | Code de statut | Type | 
|---|---|---|---|---|---| 
| 1 | accessoires-et-bijoux | GET | https://suguline.com/categorie-de-produit/accessoires-et-bijoux | 200 | document | 
| 2 | / | GET | https://suguline.com | 200 | document | 
| 3 | parfums | GET | https://suguline.com/categorie-de-produit/parfums | 200 | document |

Q1. Au total il y'a 21 demandes
Q2. Non, je n'ai pas vu de code commencant par 3 ou 4. Un code 404 signifie que la ressource est introuvable: Not Found
Q3.  Dans http://localhost:3000/api/produits?q=mil,  localhost est l'adresse du serveur, 3000 est le numéro du port sur lequel le chemin écoute, /api/produits est le chemin vers une ressource et q=mil est le paramètre de cherche.
