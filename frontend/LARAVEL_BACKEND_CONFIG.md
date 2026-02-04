# Configuration Backend Laravel 12 Requise

## 📋 Routes API à Implémenter

Voici les routes que votre backend Laravel doit implémenter pour que le frontend fonctionne correctement.

## 🔐 Authentification

### Routes d'Authentification (non protégées)

```php
// Dans routes/api.php

Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);

// Routes protégées par Sanctum
Route::middleware(['auth:sanctum'])->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
});
```

### Exemple de Controller d'Authentification

```php
<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if (!Auth::attempt($request->only('email', 'password'))) {
            throw ValidationException::withMessages([
                'email' => ['Les informations d\'identification fournies sont incorrectes.'],
            ]);
        }

        $user = User::where('email', $request->email)->firstOrFail();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $token,
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie',
        ]);
    }

    public function user(Request $request)
    {
        return response()->json($request->user());
    }
}
```

## 🌐 Configuration CORS

Dans `config/cors.php` :

```php
<?php

return [
    'paths' => ['api/*'],
    'allowed_methods' => ['*'],
    'allowed_origins' => [
        'http://localhost:3000',
        'https://equa-shop.preview.emergentagent.com',
    ],
    'allowed_origins_patterns' => [],
    'allowed_headers' => ['*'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
```

## 📦 Format des Réponses Attendues

### 1. Panier (Cart)

**GET `/api/client/cart`**
```json
{
  "items": [
    {
      "id": "1",
      "cart_id": "1",
      "product_id": "1",
      "quantity": 2,
      "selected_size": "M",
      "selected_color": "Rouge",
      "created_at": "2025-01-01T00:00:00",
      "product": {
        "id": "1",
        "name": "T-Shirt",
        "price": 29.99,
        "image": "https://...",
        "shop": {
          "name": "Ma Boutique"
        }
      }
    }
  ]
}
```

**POST `/api/client/cart/items`**
Body:
```json
{
  "product_id": "1",
  "quantity": 2,
  "selected_size": "M",
  "selected_color": "Rouge"
}
```

Response:
```json
{
  "message": "Produit ajouté au panier.",
  "item": { ... }
}
```

### 2. Produits (Products)

**GET `/api/visitor/products?page=1`**
```json
{
  "data": [
    {
      "id": "1",
      "name": "T-Shirt",
      "description": "Un super t-shirt",
      "price": 29.99,
      "image": "https://...",
      "sizes": ["S", "M", "L", "XL"],
      "colors": ["Rouge", "Bleu", "Vert"],
      "category": "Vêtements",
      "stock": 50,
      "shop_id": "1",
      "shop": {
        "id": "1",
        "name": "Ma Boutique"
      },
      "created_at": "2025-01-01T00:00:00",
      "updated_at": "2025-01-01T00:00:00"
    }
  ],
  "current_page": 1,
  "last_page": 5,
  "per_page": 12,
  "total": 60
}
```

### 3. Boutiques (Shops)

**GET `/api/visitor/shops?page=1`**
```json
{
  "data": [
    {
      "id": "1",
      "name": "Ma Boutique",
      "description": "La meilleure boutique",
      "image": "https://...",
      "rating": 4.5,
      "products_count": 25,
      "created_at": "2025-01-01T00:00:00",
      "updated_at": "2025-01-01T00:00:00"
    }
  ],
  "current_page": 1,
  "last_page": 3,
  "per_page": 20,
  "total": 45
}
```

**GET `/api/visitor/shops/{shop}`**
```json
{
  "id": "1",
  "name": "Ma Boutique",
  "description": "La meilleure boutique",
  "image": "https://...",
  "rating": 4.5,
  "created_at": "2025-01-01T00:00:00",
  "updated_at": "2025-01-01T00:00:00",
  "products": [...]
}
```

### 4. Commandes (Orders)

**GET `/api/client/orders`**
```json
[
  {
    "id": "1",
    "user_id": "1",
    "total": 59.98,
    "status": "pending",
    "shipping_address": "123 Rue de la Paix, Paris",
    "created_at": "2025-01-01T00:00:00",
    "updated_at": "2025-01-01T00:00:00",
    "items": [
      {
        "id": "1",
        "order_id": "1",
        "product_id": "1",
        "quantity": 2,
        "price": 29.99,
        "product": {
          "id": "1",
          "name": "T-Shirt",
          "image": "https://..."
        }
      }
    ]
  }
]
```

**POST `/api/client/checkout`**
Body:
```json
{
  "shipping_address": "123 Rue de la Paix, Paris"
}
```

Response:
```json
{
  "message": "Commande créée avec succès.",
  "order": { ... }
}
```

### 5. Favoris (Favorites)

**POST `/api/client/favorites/{productId}`**
Response:
```json
{
  "message": "Produit ajouté aux favoris." 
  // ou "Produit retiré des favoris."
}
```

**GET `/api/client/favorites`**
```json
[
  {
    "id": "1",
    "name": "T-Shirt",
    "price": 29.99,
    "image": "https://...",
    "shop": {
      "name": "Ma Boutique"
    }
  }
]
```

## 🔧 Configuration Sanctum

Dans `config/sanctum.php` :

```php
'stateful' => explode(',', env('SANCTUM_STATEFUL_DOMAINS', sprintf(
    '%s%s',
    'localhost,localhost:3000,127.0.0.1,127.0.0.1:8000,::1',
    Sanctum::currentApplicationUrlWithPort()
))),
```

## 📝 Migration Base de Données

Assurez-vous d'avoir les tables suivantes :

- `users` (name, email, password)
- `shops` (name, description, image, rating)
- `products` (name, description, price, image, sizes, colors, category, stock, shop_id)
- `carts` (user_id)
- `cart_items` (cart_id, product_id, quantity, selected_size, selected_color)
- `orders` (user_id, total, status, shipping_address)
- `order_items` (order_id, product_id, quantity, price)
- `favorites` (user_id, product_id)

## ✅ Checklist Configuration

- [ ] Laravel Sanctum installé (`composer require laravel/sanctum`)
- [ ] Migrations exécutées
- [ ] Routes API créées
- [ ] Controllers implémentés
- [ ] CORS configuré
- [ ] Middleware `auth:sanctum` sur les routes protégées
- [ ] Format JSON des réponses conforme
- [ ] Pagination configurée (12 pour produits, 20 pour shops)

## 🧪 Test des Routes

```bash
# Test Login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"password"}'

# Test Get Products
curl http://localhost:8000/api/visitor/products

# Test Get Cart (avec token)
curl http://localhost:8000/api/client/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```
