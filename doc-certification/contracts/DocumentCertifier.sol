// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract DocumentCertifier {
    struct Document {
        address owner;
        uint256 timestamp;
    }

    // Mapping pour stocker les documents certifiés
    mapping(bytes32 => Document) private documents;

    // Événement déclenché lors de la certification
    event DocumentCertified(bytes32 indexed hash, address indexed owner, uint256 timestamp);

    // Fonction pour certifier un document
    function certifyDocument(bytes32 _docHash) public {
        require(_docHash != bytes32(0), "Invalid document hash");
        require(documents[_docHash].timestamp == 0, "Document already certified");

        documents[_docHash] = Document(msg.sender, block.timestamp);
        emit DocumentCertified(_docHash, msg.sender, block.timestamp);
    }

    // Vérifier si un document a été certifié
    function verifyDocument(bytes32 _docHash) public view returns (bool certified, address owner, uint256 timestamp) {
        Document memory doc = documents[_docHash];
        if (doc.timestamp == 0) {
            return (false, address(0), 0);
        }
        return (true, doc.owner, doc.timestamp);
    }
}
