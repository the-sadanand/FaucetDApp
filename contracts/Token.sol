// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract YourToken is ERC20 {
    uint256 public constant MAX_SUPPLY = 1_000_000 ether;
    address public immutable faucet;

    error NotFaucet();
    error MaxSupplyExceeded();

    constructor(address _faucet) ERC20("Faucet Token", "FCT") {
        faucet = _faucet;
    }

    function mint(address to, uint256 amount) external {
        if (msg.sender != faucet) revert NotFaucet();
        if (totalSupply() + amount > MAX_SUPPLY) revert MaxSupplyExceeded();
        _mint(to, amount);
    }
}