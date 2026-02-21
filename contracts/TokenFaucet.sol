// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IToken {
    function mint(address to, uint256 amount) external;
}

contract TokenFaucet {
    IToken public immutable token;

    uint256 public constant FAUCET_AMOUNT = 100 ether;
    uint256 public constant COOLDOWN_TIME = 1 days;
    uint256 public constant MAX_CLAIM_AMOUNT = 1000 ether;

    address public immutable admin;
    bool private paused;

    mapping(address => uint256) public lastClaimAt;
    mapping(address => uint256) public totalClaimed;

    event TokensClaimed(address indexed user, uint256 amount, uint256 timestamp);
    event FaucetPaused(bool paused);

    error Paused();
    error CooldownActive(uint256 remaining);
    error ClaimLimitReached();
    error NotAdmin();

    constructor(address tokenAddress) {
        token = IToken(tokenAddress);
        admin = msg.sender;
    }

    function requestTokens() external {
        if (paused) revert Paused();

        uint256 last = lastClaimAt[msg.sender];
        if (block.timestamp < last + COOLDOWN_TIME) {
            revert CooldownActive(last + COOLDOWN_TIME - block.timestamp);
        }

        if (totalClaimed[msg.sender] + FAUCET_AMOUNT > MAX_CLAIM_AMOUNT) {
            revert ClaimLimitReached();
        }

        lastClaimAt[msg.sender] = block.timestamp;
        totalClaimed[msg.sender] += FAUCET_AMOUNT;

        token.mint(msg.sender, FAUCET_AMOUNT);

        emit TokensClaimed(msg.sender, FAUCET_AMOUNT, block.timestamp);
    }

    function canClaim(address user) public view returns (bool) {
        if (paused) return false;
        if (totalClaimed[user] >= MAX_CLAIM_AMOUNT) return false;
        if (block.timestamp < lastClaimAt[user] + COOLDOWN_TIME) return false;
        return true;
    }

    function remainingAllowance(address user) external view returns (uint256) {
        if (totalClaimed[user] >= MAX_CLAIM_AMOUNT) return 0;
        return MAX_CLAIM_AMOUNT - totalClaimed[user];
    }

    function setPaused(bool _paused) external {
        if (msg.sender != admin) revert NotAdmin();
        paused = _paused;
        emit FaucetPaused(_paused);
    }

    function isPaused() external view returns (bool) {
        return paused;
    }
}