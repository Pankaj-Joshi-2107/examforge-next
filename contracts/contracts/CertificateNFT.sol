// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract CertificateNFT is ERC721URIStorage, Ownable {
    using Strings for uint256;

    uint256 private _nextTokenId;
    mapping(uint256 => bytes32) public certificateHashes;
    mapping(uint256 => uint256) public issueTimestamps;

    event CertificateIssued(address indexed recipient, uint256 tokenId, bytes32 certHash);
    event CertificateRevoked(uint256 tokenId);

    constructor() ERC721("ExamForge Certificate", "CERT") Ownable(msg.sender) {}

    function issueCertificate(
        address recipient,
        string memory uri,
        bytes32 certHash
    ) external onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(recipient, tokenId);
        _setTokenURI(tokenId, uri);
        certificateHashes[tokenId] = certHash;
        issueTimestamps[tokenId] = block.timestamp;
        emit CertificateIssued(recipient, tokenId, certHash);
        return tokenId;
    }

    function revokeCertificate(uint256 tokenId) external onlyOwner {
        require(_ownerOf(tokenId) != address(0), "CertificateNFT: nonexistent token");
        _burn(tokenId);
        delete certificateHashes[tokenId];
        delete issueTimestamps[tokenId];
        emit CertificateRevoked(tokenId);
    }

    function verifyCertificate(uint256 tokenId, bytes32 claimedHash) external view returns (bool) {
        return certificateHashes[tokenId] == claimedHash;
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function currentTokenId() external view returns (uint256) {
        return _nextTokenId;
    }
}
