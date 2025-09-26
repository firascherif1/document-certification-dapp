# Document Certification DApp 📑🔗

Cette application décentralisée (**DApp**) permet de **certifier** et de **vérifier** des documents sur la blockchain Ethereum.  
Elle utilise **React (frontend)**, **Solidity (smart contract)** et **Web3.js** pour l’interaction avec la blockchain.

---

## 🚀 Fonctionnalités

- 📂 **Téléverser un document** et générer son empreinte SHA-256.  
- ✅ **Certifier** le document sur la blockchain (horodatage + adresse du propriétaire).  
- 🔍 **Vérifier** si un document a déjà été certifié, par qui et à quelle date.  
- 👤 Affiche automatiquement le **nom du propriétaire** (mappé à une adresse connue).  
- 🌐 Intégration avec **MetaMask** pour la gestion des comptes.

---

## 🛠️ Technologies utilisées

- **Solidity** : Smart contract `DocumentCertifier`  
- **Truffle** : Compilation et déploiement des contrats  
- **Ganache** : Blockchain locale pour le développement  
- **React.js** : Interface utilisateur  
- **Web3.js** : Communication avec Ethereum  
- **MetaMask** : Portefeuille et interaction utilisateur  

---

## ⚙️ Installation et exécution

### 1️⃣ Cloner le projet
```bash
git clone https://github.com/firascherif1/document-certification-dapp.git
cd document-certification-dapp
````

### 2️⃣ Lancer Ganache

* Démarrer **Ganache** (GUI ou CLI)
* Configurer le réseau dans `truffle-config.js`

### 3️⃣ Déployer le smart contract

```bash
truffle migrate --reset
```

### 4️⃣ Lancer le frontend React

```bash
cd frontend
npm install
npm start
```

---

## 🖼️ Aperçu

Interface simple et intuitive permettant de :

* Importer un fichier
* Le certifier
* Le vérifier


---

## 👨‍💻 Auteurs

* **Firas Cherif** ✨
* **Melek Khemakehm** ✨
* **Haithem Ben Elbey** ✨
