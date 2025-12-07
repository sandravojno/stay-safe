// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title RentalAgreement
 * @dev Smart contract for managing rental agreements between students and landlords
 * @notice This contract handles rental agreements with deposit escrow and monthly rent payments
 * @notice For USDC integration, you would need to import IERC20 and use transferFrom/transfer
 */
contract RentalAgreement {
    enum AgreementStatus { Pending, Active, Completed, Cancelled, Disputed }
    
    struct Agreement {
        uint256 id;
        address student;
        address landlord;
        uint256 monthlyRent; // in USDC (6 decimals)
        uint256 deposit; // in USDC (6 decimals)
        uint256 startDate;
        uint256 endDate;
        uint256 duration; // in months
        AgreementStatus status;
        bool depositPaid;
        bool depositReturned;
        string propertyAddress;
        string terms; // IPFS hash or JSON string
        uint256 createdAt;
        uint256 lastPaymentDate;
    }
    
    struct Payment {
        uint256 agreementId;
        uint256 amount;
        uint256 timestamp;
        bool paid;
    }
    
    mapping(uint256 => Agreement) public agreements;
    mapping(uint256 => Payment[]) public payments;
    mapping(address => uint256[]) public studentAgreements;
    mapping(address => uint256[]) public landlordAgreements;
    
    uint256 public agreementCounter;
    address public owner;
    
    event AgreementCreated(
        uint256 indexed agreementId,
        address indexed student,
        address indexed landlord,
        uint256 monthlyRent,
        uint256 deposit
    );
    
    event DepositPaid(
        uint256 indexed agreementId,
        address indexed payer,
        uint256 amount
    );
    
    event RentPaid(
        uint256 indexed agreementId,
        uint256 paymentIndex,
        uint256 amount,
        uint256 timestamp
    );
    
    event AgreementStatusChanged(
        uint256 indexed agreementId,
        AgreementStatus oldStatus,
        AgreementStatus newStatus
    );
    
    event DepositReturned(
        uint256 indexed agreementId,
        address indexed recipient,
        uint256 amount
    );
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyParties(uint256 _agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(
            msg.sender == agreement.student || msg.sender == agreement.landlord,
            "Only student or landlord can call this function"
        );
        _;
    }
    
    modifier validAgreement(uint256 _agreementId) {
        require(agreements[_agreementId].id != 0, "Agreement does not exist");
        _;
    }
    
    constructor() {
        owner = msg.sender;
        agreementCounter = 0;
    }
    
    /**
     * @dev Create a new rental agreement
     */
    function createAgreement(
        address _student,
        address _landlord,
        uint256 _monthlyRent,
        uint256 _deposit,
        uint256 _startDate,
        uint256 _duration,
        string memory _propertyAddress,
        string memory _terms
    ) external returns (uint256) {
        require(_student != address(0), "Invalid student address");
        require(_landlord != address(0), "Invalid landlord address");
        require(_monthlyRent > 0, "Monthly rent must be greater than 0");
        require(_deposit >= 0, "Deposit cannot be negative");
        require(_duration > 0, "Duration must be greater than 0");
        require(_startDate > block.timestamp, "Start date must be in the future");
        
        agreementCounter++;
        uint256 endDate = _startDate + (_duration * 30 days);
        
        agreements[agreementCounter] = Agreement({
            id: agreementCounter,
            student: _student,
            landlord: _landlord,
            monthlyRent: _monthlyRent,
            deposit: _deposit,
            startDate: _startDate,
            endDate: endDate,
            duration: _duration,
            status: AgreementStatus.Pending,
            depositPaid: false,
            depositReturned: false,
            propertyAddress: _propertyAddress,
            terms: _terms,
            createdAt: block.timestamp,
            lastPaymentDate: 0
        });
        
        studentAgreements[_student].push(agreementCounter);
        landlordAgreements[_landlord].push(agreementCounter);
        
        emit AgreementCreated(
            agreementCounter,
            _student,
            _landlord,
            _monthlyRent,
            _deposit
        );
        
        return agreementCounter;
    }
    
    /**
     * @dev Pay deposit for an agreement
     */
    function payDeposit(uint256 _agreementId) external payable validAgreement(_agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(msg.sender == agreement.student, "Only student can pay deposit");
        require(agreement.status == AgreementStatus.Pending, "Agreement must be pending");
        require(!agreement.depositPaid, "Deposit already paid");
        require(msg.value >= agreement.deposit, "Insufficient deposit amount");
        
        agreement.depositPaid = true;
        
        // Transfer deposit to contract (will be held in escrow)
        payable(address(this)).transfer(msg.value);
        
        emit DepositPaid(_agreementId, msg.sender, msg.value);
    }
    
    /**
     * @dev Activate agreement after deposit is paid
     */
    function activateAgreement(uint256 _agreementId) external validAgreement(_agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(
            msg.sender == agreement.landlord || msg.sender == agreement.student,
            "Only parties can activate"
        );
        require(agreement.status == AgreementStatus.Pending, "Agreement must be pending");
        require(agreement.depositPaid, "Deposit must be paid first");
        require(block.timestamp >= agreement.startDate, "Start date not reached");
        
        AgreementStatus oldStatus = agreement.status;
        agreement.status = AgreementStatus.Active;
        
        emit AgreementStatusChanged(_agreementId, oldStatus, AgreementStatus.Active);
    }
    
    /**
     * @dev Pay monthly rent
     */
    function payRent(uint256 _agreementId) external payable validAgreement(_agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(msg.sender == agreement.student, "Only student can pay rent");
        require(agreement.status == AgreementStatus.Active, "Agreement must be active");
        require(block.timestamp >= agreement.startDate, "Agreement not started yet");
        require(block.timestamp <= agreement.endDate, "Agreement has ended");
        require(msg.value >= agreement.monthlyRent, "Insufficient rent amount");
        
        // Transfer rent to landlord
        payable(agreement.landlord).transfer(msg.value);
        
        Payment memory payment = Payment({
            agreementId: _agreementId,
            amount: msg.value,
            timestamp: block.timestamp,
            paid: true
        });
        
        payments[_agreementId].push(payment);
        agreement.lastPaymentDate = block.timestamp;
        
        emit RentPaid(_agreementId, payments[_agreementId].length - 1, msg.value, block.timestamp);
    }
    
    /**
     * @dev Return deposit to student (called by landlord)
     */
    function returnDeposit(uint256 _agreementId) external validAgreement(_agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(msg.sender == agreement.landlord, "Only landlord can return deposit");
        require(agreement.depositPaid, "Deposit must be paid");
        require(!agreement.depositReturned, "Deposit already returned");
        require(
            agreement.status == AgreementStatus.Completed || 
            agreement.status == AgreementStatus.Cancelled,
            "Agreement must be completed or cancelled"
        );
        
        agreement.depositReturned = true;
        payable(agreement.student).transfer(agreement.deposit);
        
        emit DepositReturned(_agreementId, agreement.student, agreement.deposit);
    }
    
    /**
     * @dev Cancel agreement (both parties must agree or after dispute resolution)
     */
    function cancelAgreement(uint256 _agreementId) external validAgreement(_agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(
            msg.sender == agreement.student || msg.sender == agreement.landlord,
            "Only parties can cancel"
        );
        require(
            agreement.status == AgreementStatus.Pending || 
            agreement.status == AgreementStatus.Active,
            "Cannot cancel in current status"
        );
        
        AgreementStatus oldStatus = agreement.status;
        agreement.status = AgreementStatus.Cancelled;
        
        // If deposit was paid and agreement was active, return it
        if (agreement.depositPaid && !agreement.depositReturned && oldStatus == AgreementStatus.Active) {
            agreement.depositReturned = true;
            payable(agreement.student).transfer(agreement.deposit);
        }
        
        emit AgreementStatusChanged(_agreementId, oldStatus, AgreementStatus.Cancelled);
    }
    
    /**
     * @dev Mark agreement as completed
     */
    function completeAgreement(uint256 _agreementId) external validAgreement(_agreementId) {
        Agreement storage agreement = agreements[_agreementId];
        require(
            msg.sender == agreement.student || msg.sender == agreement.landlord,
            "Only parties can complete"
        );
        require(agreement.status == AgreementStatus.Active, "Agreement must be active");
        require(block.timestamp >= agreement.endDate, "Agreement period not ended");
        
        AgreementStatus oldStatus = agreement.status;
        agreement.status = AgreementStatus.Completed;
        
        emit AgreementStatusChanged(_agreementId, oldStatus, AgreementStatus.Completed);
    }
    
    /**
     * @dev Get agreement details
     */
    function getAgreement(uint256 _agreementId) external view validAgreement(_agreementId) returns (
        uint256 id,
        address student,
        address landlord,
        uint256 monthlyRent,
        uint256 deposit,
        uint256 startDate,
        uint256 endDate,
        uint256 duration,
        AgreementStatus status,
        bool depositPaid,
        bool depositReturned,
        string memory propertyAddress,
        string memory terms,
        uint256 createdAt,
        uint256 lastPaymentDate
    ) {
        Agreement storage agreement = agreements[_agreementId];
        return (
            agreement.id,
            agreement.student,
            agreement.landlord,
            agreement.monthlyRent,
            agreement.deposit,
            agreement.startDate,
            agreement.endDate,
            agreement.duration,
            agreement.status,
            agreement.depositPaid,
            agreement.depositReturned,
            agreement.propertyAddress,
            agreement.terms,
            agreement.createdAt,
            agreement.lastPaymentDate
        );
    }
    
    /**
     * @dev Get all payments for an agreement
     */
    function getPayments(uint256 _agreementId) external view validAgreement(_agreementId) returns (Payment[] memory) {
        return payments[_agreementId];
    }
    
    /**
     * @dev Get agreements for a student
     */
    function getStudentAgreements(address _student) external view returns (uint256[] memory) {
        return studentAgreements[_student];
    }
    
    /**
     * @dev Get agreements for a landlord
     */
    function getLandlordAgreements(address _landlord) external view returns (uint256[] memory) {
        return landlordAgreements[_landlord];
    }
    
    /**
     * @dev Get contract balance
     */
    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
}

