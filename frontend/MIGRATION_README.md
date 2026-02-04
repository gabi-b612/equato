# Migration Supabase vers Laravel 12

## ✅ Migration Terminée

Ce projet a été migré de **Supabase** vers un **backend Laravel 12** avec authentification **Laravel Sanctum (tokens API)**.

## 📦 Modifications Principales

### 1. **Service API** (`src/lib/api.ts`)
- Configuration Axios avec intercepteurs
- Gestion automatique des tokens Bearer
- Services organisés : `authService`, `visitorService`, `clientService`
- Support des réponses paginées Laravel

### 2. **Hooks React Migrés**

#### `useAuth.tsx`
- ✅ Login avec Laravel Sanctum (token API)
- ✅ Register avec confirmation du mot de passe
- ✅ Logout
- ✅ Stockage du token et user dans localStorage
- ✅ Auto-déconnexion si token invalide (401)

#### `useProducts.tsx`
- ✅ Liste des produits (avec pagination Laravel)
- ✅ Détail d'un produit
- ✅ Utilise `/api/visitor/products`

#### `useShops.tsx`
- ✅ Liste des boutiques (avec pagination Laravel)
- ✅ Détail d'une boutique
- ✅ Utilise `/api/visitor/shops`

#### `useCart.tsx`
- ✅ Voir le panier
- ✅ Ajouter au panier
- ✅ Modifier la quantité
- ✅ Supprimer un article
- ✅ Vider le panier
- ✅ Utilise `/api/client/cart`

#### `useFavorites.tsx`
- ✅ Lister les favoris
- ✅ Toggle favori (ajouter/retirer)
- ✅ Utilise `/api/client/favorites`

#### `useOrders.tsx`
- ✅ Lister les commandes
- ✅ Voir une commande
- ✅ Passer commande (checkout)
- ✅ Annuler une commande
- ✅ Utilise `/api/client/orders`

### 3. **Pages Mises à Jour**

#### `Auth.tsx`
- ✅ Formulaire de connexion
- ✅ Formulaire d'inscription avec confirmation de mot de passe
- ✅ Redirection automatique si déjà connecté
- ✅ Gestion des erreurs affichées via toasts

### 4. **Supprimé**
- ❌ Dossier `src/integrations/supabase`
- ❌ Dépendance `@supabase/supabase-js`

## 🔧 Configuration

### Variables d'Environnement (.env)
```env
REACT_APP_BACKEND_URL=https://equa-shop.preview.emergentagent.com
```

### URL Laravel Attendues

#### Routes Publiques (Visitor)
- `GET /api/visitor/shops` - Liste des boutiques
- `GET /api/visitor/shops/{shop}` - Détail boutique
- `GET /api/visitor/products` - Liste des produits
- `GET /api/visitor/products/{product}` - Détail produit

#### Routes Authentifiées (Client)
Toutes les routes client nécessitent le header:
```
Authorization: Bearer {token}
```

**Authentification:**
- `POST /api/login` - Connexion
- `POST /api/register` - Inscription
- `POST /api/logout` - Déconnexion
- `GET /api/user` - Utilisateur connecté

**Panier:**
- `GET /api/client/cart` - Voir le panier
- `POST /api/client/cart/items` - Ajouter au panier
- `PATCH /api/client/cart/items/{item}` - Modifier quantité
- `DELETE /api/client/cart/items/{item}` - Retirer du panier
- `DELETE /api/client/cart/clear` - Vider le panier

**Favoris:**
- `POST /api/client/favorites/{productId}` - Toggle favori
- `GET /api/client/favorites` - Liste des favoris

**Commandes:**
- `GET /api/client/orders` - Liste des commandes
- `GET /api/client/orders/{order}` - Détail commande
- `POST /api/client/checkout` - Passer commande
- `POST /api/client/orders/{order}/cancel` - Annuler commande

**Profil:**
- `GET /api/client/profile` - Voir le profil
- `PUT /api/client/profile` - Modifier le profil

## 🔐 Authentification

### Flow d'Authentification Laravel Sanctum

1. **Login/Register**
   - L'utilisateur se connecte ou s'inscrit
   - Laravel retourne un token API dans la réponse: `{ token: "...", user: {...} }`
   - Le frontend stocke le token dans `localStorage.setItem('auth_token', token)`

2. **Requêtes Authentifiées**
   - Axios ajoute automatiquement le header `Authorization: Bearer {token}`
   - Via l'intercepteur dans `lib/api.ts`

3. **Déconnexion**
   - Appel à `/api/logout`
   - Suppression du token du localStorage
   - Redirection vers `/auth`

4. **Session Expirée (401)**
   - L'intercepteur Axios détecte le code 401
   - Nettoie automatiquement le localStorage
   - Redirige vers `/auth`

## 📋 Format des Réponses Laravel

### Réponses Paginées
```json
{
  "data": [...],
  "current_page": 1,
  "last_page": 5,
  "per_page": 12,
  "total": 60,
  "from": 1,
  "to": 12
}
```

### Réponse Authentification
```json
{
  "token": "1|abc123...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "created_at": "2025-01-01T00:00:00",
    "updated_at": "2025-01-01T00:00:00"
  }
}
```

## 🚀 Démarrage

```bash
# Installer les dépendances
cd /app/frontend
yarn install

# Démarrer le serveur de développement
yarn start
```

## 📝 Notes Importantes

1. **CORS**: Le backend Laravel doit avoir CORS configuré pour accepter les requêtes du frontend
2. **Pagination**: Les routes `/api/visitor/shops` et `/api/visitor/products` retournent des données paginées
3. **Token Storage**: Le token est stocké dans `localStorage` (pas de cookies)
4. **Middleware**: Les routes `/api/client/*` utilisent le middleware `auth:sanctum` sur Laravel

## 🐛 Debug

### Vérifier le Token
```javascript
console.log('Token:', localStorage.getItem('auth_token'));
console.log('User:', localStorage.getItem('user'));
```

### Tester une Route API
```javascript
import { api } from '@/lib/api';

// Test route publique
api.get('/api/visitor/products').then(console.log);

// Test route authentifiée
api.get('/api/client/cart').then(console.log);
```

## 📚 Structure des Fichiers

```
src/
├── lib/
│   └── api.ts                 # Service API + Axios config
├── hooks/
│   ├── useAuth.tsx            # Authentification
│   ├── useProducts.tsx        # Produits
│   ├── useShops.tsx           # Boutiques
│   ├── useCart.tsx            # Panier
│   ├── useFavorites.tsx       # Favoris
│   └── useOrders.tsx          # Commandes
├── pages/
│   ├── Auth.tsx               # Login/Register
│   ├── Index.tsx              # Accueil
│   ├── Products.tsx           # Liste produits
│   ├── ProductDetail.tsx      # Détail produit
│   ├── Shops.tsx              # Liste boutiques
│   ├── ShopDetail.tsx         # Détail boutique
│   ├── Cart.tsx               # Panier
│   ├── Profile.tsx            # Profil
│   └── NotFound.tsx           # 404
└── components/
    └── ui/                    # Composants Shadcn UI
```
