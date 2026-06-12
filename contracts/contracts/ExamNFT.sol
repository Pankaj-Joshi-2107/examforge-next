// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Strings.sol";

contract ExamNFT is ERC721URIStorage, Ownable {
    using Strings for uint256;

    uint256 private _nextTokenId;
    mapping(uint256 => bytes32) public examCommitments;
    mapping(uint256 => bool) public verified;

    event ExamMinted(address indexed candidate, uint256 tokenId, bytes32 commitment);
    event ExamVerified(uint256 tokenId, bool passed);

    constructor() ERC721("ExamForge Exam", "EXAM") Ownable(msg.sender) {}

    function mintExam(
        address candidate,
        string memory uri,
        bytes32 commitment
    ) external onlyOwner returns (uint256) {
        uint256 tokenId = _nextTokenId++;
        _safeMint(candidate, tokenId);
        _setTokenURI(tokenId, uri);
        examCommitments[tokenId] = commitment;
        emit ExamMinted(candidate, tokenId, commitment);
        return tokenId;
    }

    function verifyExam(uint256 tokenId, bool passed) external onlyOwner {
        require(_ownerOf(tokenId) != address(0), "ExamNFT: nonexistent token");
        verified[tokenId] = passed;
        emit ExamVerified(tokenId, passed);
    }

    function tokenURI(uint256 tokenId) public view override returns (string memory) {
        return super.tokenURI(tokenId);
    }

    function currentTokenId() external view returns (uint256) {
        return _nextTokenId;
    }
}
