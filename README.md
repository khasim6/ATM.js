# ATM System in JavaScript

A simple yet functional ATM (Automated Teller Machine) system built with Node.js that allows users to perform basic banking operations interactively.

## Features

- **User Authentication**: Secure login with account number and PIN
- **Check Balance**: View current account balance
- **Withdraw Money**: Withdraw cash with validation for sufficient funds
- **Deposit Money**: Deposit money to your account
- **Transfer Funds**: Transfer money between accounts
- **Change PIN**: Update your security PIN
- **Multiple Transactions**: Perform multiple operations in one session
- **Input Validation**: All inputs are validated for security and accuracy

## Sample Test Accounts

| Account Number | PIN  | Name         | Balance |
|---------------|------|--------------|---------|
| 1001          | 1234 | John Doe     | $5000   |
| 1002          | 5678 | Jane Smith   | $3000   |
| 1003          | 9999 | Bob Johnson  | $10000  |

## Installation

1. Clone the repository:
```bash
git clone https://github.com/khasim6/ATM.js.git
cd ATM.js
```

2. Ensure you have Node.js installed on your system. Download from [nodejs.org](https://nodejs.org)

## Usage

Run the program using Node.js:

```bash
node ATM.js
```

### Interactive Menu

Once the program starts, you'll see:

```
╔════════════════════════════════╗
║    Welcome to ATM System       ║
║  Sample Accounts:              ║
║  Account: 1001, PIN: 1234      ║
║  Account: 1002, PIN: 5678      ║
║  Account: 1003, PIN: 9999      ║
╚════════════════════════════════╝
```

Follow the prompts to:
1. Enter your account number
2. Enter your PIN
3. Select operations from the menu

### Operations

1. **Check Balance** - View your current balance
2. **Withdraw Money** - Enter amount to withdraw
3. **Deposit Money** - Enter amount to deposit
4. **Transfer Money** - Transfer to another account
5. **Change PIN** - Update your security PIN
6. **Logout** - End current session and login with another account
7. **Exit** - Close the application

## Code Structure

### ATM Class Methods

- `constructor()` - Initialize ATM with sample accounts
- `login(accountNumber, pin)` - Authenticate user
- `logout()` - End current session
- `checkBalance()` - Display current balance
- `withdraw(amount)` - Withdraw funds
- `deposit(amount)` - Deposit funds
- `transfer(recipientAccount, amount)` - Transfer to another account
- `changePin(oldPin, newPin)` - Update PIN
- `displayMenu()` - Show available operations

### Main Functions

- `promptQuestion(question)` - Promise-based input handler
- `mainMenu()` - Main interactive loop

## Example Workflow

```javascript
// Login with account 1001, PIN 1234
// Check balance: $5000
// Withdraw: $500 → New balance: $4500
// Deposit: $1000 → New balance: $5500
// Transfer: $300 to account 1002
// Change PIN: 1234 → 4321
// Logout and Exit
```

## Requirements

- Node.js (version 10.0 or higher)
- Command line/Terminal access

## Features Explained

### Security
- PIN validation on login
- PIN change functionality
- Account number validation

### Validation
- Positive amount validation
- Sufficient funds checking
- Valid recipient account verification

### User Experience
- Clear menu interface
- Informative messages with ✓ and ✗ indicators
- Multiple transaction support
- Session management

## Future Enhancements

- Database integration for persistent storage
- Transaction history
- Receipt generation
- Withdrawal limits
- Account blocking after failed attempts
- Multiple currency support
- Email notifications
- GUI interface with Electron

## License

This project is open source and available under the MIT License.

## Author

**khasim6**

## Contributing

Feel free to fork this project and submit pull requests for any improvements.

## Support

If you encounter any issues or have suggestions, please open an issue in the repository.

---

**Note**: This is a demonstration project for educational purposes. For a production ATM system, additional security measures and backend integration with actual banking systems would be required.
