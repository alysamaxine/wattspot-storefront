# Predict, Then Run — `enrichProduct(row)`

Testing `enrichProduct(row)` in `CatalogViewModel.js`, which adds `isLowStock` (`row.stock > 0 && row.stock <= 2`) and `isSoldOut` (`row.stock === 0`) to each  row from Supabase

## 1. Predictions
1. Input 1 (Normal stock): `{ id: 1, name: "Katipunan Hub", stock: 6 }`
   -Predicted output: `{ id: 1, name: "Katipunan Hub", stock: 6, isLowStock: false, isSoldOut: false }`
2. Input 2 (Low stock boundary): `{ id: 2, name: "UP Town Center", stock: 2 }`
   - Predicted output: `{ id: 2, name: "UP Town Center", stock: 2, isLowStock: true, isSoldOut: false }`
3. Input 3 (Zero stock): `{ id: 3, name: "BGC High Street", stock: 0 }`
   - Predicted output: `{ id: 3, name: "BGC High Street", stock: 0, isLowStock: false, isSoldOut: true }`

## 2. Actual Output 
```json
// Input 1
{ "id": 1, "name": "Katipunan Hub", "stock": 6, "isLowStock": false, "isSoldOut": false }

// Input 2
{ "id": 2, "name": "UP Town Center", "stock": 2, "isLowStock": true, "isSoldOut": false }

// Input 3
{ "id": 3, "name": "BGC High Street", "stock": 0, "isLowStock": false, "isSoldOut": true }