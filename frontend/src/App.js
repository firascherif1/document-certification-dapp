import React, { useState, useEffect } from "react";
import Web3 from "web3";
import contractABI from "./contractABI.json";
import "./App.css";
import blockchainImg from "./Blockchain1.jpg";

const CONTRACT_ADDRESS = "0x7F1aeA0A407aB5f6C5dB83F788A4b56923246144";

function App() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [account, setAccount] = useState(""); // vraie adresse Ethereum

  // Mapping adresse -> nom pour l'affichage
  const addressToName = {
    "0x070f4bEa44c2f326D5fe5E78Af3323A515509247": "Firas",
    "0xDd39eec08509EeeABD571DA0C08E7C18699302b8": "Melek",
    "0x6fD0D059E419b48759244Bc3e07F490BaF25DaC9": "Haitham",
  };

  const getFileHash = async (file) => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex =
      "0x" +
      hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
    return hashHex;
  };

  useEffect(() => {
    const init = async () => {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.enable();
        const accounts = await web3.eth.getAccounts();
        setAccount(accounts[0]); // garder l'adresse Ethereum pour les transactions
      } else {
        alert("Veuillez installer Metamask !");
      }

      window.ethereum?.on("accountsChanged", (accounts) => {
        setAccount(accounts[0]); // garder l'adresse Ethereum
        setMessage({ text: `Compte Metamask changé !`, type: "success" });
      });
    };
    init();
  }, []);

  const certifyDocument = async () => {
    if (!file) {
      setMessage({ text: "Veuillez choisir un fichier à certifier !", type: "error" });
      return;
    }

    const hash = await getFileHash(file);
    if (window.ethereum) {
      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(contractABI.abi, CONTRACT_ADDRESS);

      try {
        await contract.methods.certifyDocument(hash).send({ from: account }); // account = adresse Ethereum
        setMessage({ text: `Document certifié avec succès !`, type: "success" });
      } catch (error) {
        console.error("Erreur lors de la certification :", error);
        if (error?.message.includes("Document already certified")) {
          setMessage({ text: "Ce document est déjà certifié !", type: "error" });
        } else {
          setMessage({ text: "Erreur lors de la certification !", type: "error" });
        }
      }
    }
  };

  const verifyDocument = async () => {
    if (!file) {
      setMessage({ text: "Veuillez choisir un fichier à vérifier !", type: "error" });
      return;
    }

    const hash = await getFileHash(file);
    if (window.ethereum) {
      const web3 = new Web3(window.ethereum);
      const contract = new web3.eth.Contract(contractABI.abi, CONTRACT_ADDRESS);

      try {
        const result = await contract.methods.verifyDocument(hash).call();
        if (result[0]) {
          const timestamp = Number(result[2]);
          const ownerDisplayName = addressToName[result[1]] || result[1];
          setMessage({
            text: `Document certifié par ${ownerDisplayName} le ${new Date(
              timestamp * 1000
            ).toLocaleString()}`,
            type: "success",
          });
        } else {
          setMessage({ text: "Document non certifié !", type: "error" });
        }
      } catch (error) {
        console.error("Erreur lors de la vérification :", error);
        setMessage({ text: "Erreur lors de la vérification !", type: "error" });
      }
    }
  };

  // Nom affiché dans l'UI (optionnel)
  const displayName = account ? (addressToName[account] || account) : null;

  return (
    <div className="app-container">
      <div className="left-panel">
        <h1>DocuChain</h1>
        <h2>Certification Blockchain</h2>
        <p>
          La blockchain est une technologie de stockage et de transmission
          d’informations, transparente, sécurisée, et fonctionnant sans organe
          central de contrôle.
        </p>
        <p>
          Avec cet outil, vous pouvez certifier vos documents pour garantir leur
          authenticité et leur intégrité, ou vérifier si un document a déjà été
          enregistré.
        </p>
        <img src={blockchainImg} alt="Blockchain Illustration" className="illustration" />
      </div>

      <div className="right-panel">
        <div className="interaction-box">
          <h2>Fonctionnalités</h2>
          {!account ? (
            <p className="metamask-warning">
              ⚠️ Connectez-vous avec Metamask pour utiliser l’outil.
            </p>
          ) : (
            <p className="connected">✅ Connecté avec {displayName}</p>
          )}
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <br />
          <button onClick={certifyDocument}>Certifier</button>
          <button onClick={verifyDocument}>Vérifier</button>

          {message.text && (
            <p className={`message ${message.type}`}>{message.text}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
