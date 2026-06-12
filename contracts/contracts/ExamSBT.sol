// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

interface IERC5192 {
    event Locked(uint256 tokenId);
    event Unlocked(uint256 tokenId);
    function locked(uint256 tokenId) external view returns (bool);
}

contract ExamSBT is ERC721URIStorage, Ownable, IERC5192 {
    uint256 private _nextTokenId;
    mapping(uint256 => bool) private _tokenLocked;
    mapping(uint256 => bool) public revoked;
    mapping(uint256 => address) public originalMinters;

    event CertificateMinted(address indexed student, uint256 tokenId, string ipfsHash);
    event CertificateRevoked(uint256 tokenId, string reason);

    constructor() ERC721("ExamForge SBT", "EXSBT") Ownable(msg.sender) {}

    function mintCertificate(
        address student,
        string memory uri
    ) external onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(student, tokenId);
        _setTokenURI(tokenId, uri);
        _tokenLocked[tokenId] = true;
        originalMinters[tokenId] = student;
        emit CertificateMinted(student, tokenId, uri);
        emit Locked(tokenId);
        return tokenId;
    }

    function revokeCertificate(uint256 tokenId, string memory reason) external onlyOwner {
        require(_ownerOf(tokenId) != address(0), "ExamSBT: nonexistent");
        require(!revoked[tokenId], "ExamSBT: already revoked");
        revoked[tokenId] = true;
        _burn(tokenId);
        emit CertificateRevoked(tokenId, reason);
    }

    function verifyCertificate(uint256 tokenId) external view returns (bool valid, address owner) {
        if (revoked[tokenId]) return (false, address(0));
        address tokenOwner = _ownerOf(tokenId);
        if (tokenOwner == address(0)) return (false, address(0));
        return (true, tokenOwner);
    }

    // ERC-5192: soulbound — lock all transfers between real addresses
    function locked(uint256 tokenId) external view returns (bool) {
        return _tokenLocked[tokenId];
    }

    function _update(address to, uint256 tokenId, address auth) internal override returns (address) {
        address from = _ownerOf(tokenId);
        if (from != address(0) && to != address(0)) {
            revert("ExamSBT: soulbound — transfer not allowed");
        }
        return super._update(to, tokenId, auth);
    }

    function currentTokenId() external view returns (uint256) {
        return _nextTokenId;
    }
}
