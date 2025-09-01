# Tests - Configuration Simple

## 🧪 Tests configurés

- ✅ **Tests des stores Zustand** - Vérifie que vos états globaux fonctionnent
- ✅ **Test de snapshot** - Vérifie que votre interface reste stable

## 🚀 Commandes

```bash
npm test          # Lancer tous les tests
npm run test:watch # Tests en mode watch
```

## 📁 Fichiers de tests

```
src/__tests__/
├── stores/store.test.ts    # Tests des stores (5 tests)
├── pages/home.test.tsx     # Test de snapshot (2 tests)
└── utils/test-utils.tsx    # Utilitaire de rendu
```

## ✅ Ce qui fonctionne

- **Stores Zustand** : Tests simples de vos 3 stores
- **Snapshot** : Vérifie que HomeView ne change pas
- **Configuration Jest** : Prête pour ajouter d'autres tests

Total : **5 tests qui passent** 🎉
