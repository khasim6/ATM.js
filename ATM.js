// ATM System in JavaScript with User Input
const readline = require('readline');

class ATM {
  constructor() {
    this.accounts = {};
    this.currentUser = null;
    this.initializeSampleAccounts();
  }

  // Initialize sample accounts for testing
  initializeSampleAccounts() {
    this.accounts = {
      '1001': { pin: '1234', balance: 5000, name: 'John Doe' },
      '1002': { pin: '5678', balance: 3000, name: 'Jane Smith' },
      '1003': { pin: '9999', balance: 10000, name: 'Bob Johnson' }
    };
  }

  // Login to ATM
  login(accountNumber, pin) {
    if (this.accounts[accountNumber] && this.accounts[accountNumber].pin === pin) {
      this.currentUser = accountNumber;
      console.log(`\n✓ Welcome ${this.accounts[accountNumber].name}!\n`);
      return true;
    } else {
      console.log('\n✗ Invalid account number or PIN\n');
      return false;
    }
  }

  // Logout from ATM
  logout() {
    if (this.currentUser) {
      console.log('\n✓ Thank you for using ATM. Goodbye!\n');
      this.currentUser = null;
      return true;
    }
    return false;
  }

  // Check balance
  checkBalance() {
    if (!this.currentUser) {
      console.log('\n✗ Please login first\n');
      return null;
    }
    const balance = this.accounts[this.currentUser].balance;
    console.log(`\n✓ Your current balance is: $${balance}\n`);
    return balance;
  }

  // Withdraw money
  withdraw(amount) {
    if (!this.currentUser) {
      console.log('\n✗ Please login first\n');
      return false;
    }

    if (amount <= 0) {
      console.log('\n✗ Invalid amount\n');
      return false;
    }

    if (amount > this.accounts[this.currentUser].balance) {
      console.log('\n✗ Insufficient funds\n');
      return false;
    }

    this.accounts[this.currentUser].balance -= amount;
    console.log(`\n✓ Withdrawal successful! You withdrew $${amount}`);
    console.log(`✓ New balance: $${this.accounts[this.currentUser].balance}\n`);
    return true;
  }

  // Deposit money
  deposit(amount) {
    if (!this.currentUser) {
      console.log('\n✗ Please login first\n');
      return false;
    }

    if (amount <= 0) {
      console.log('\n✗ Invalid amount\n');
      return false;
    }

    this.accounts[this.currentUser].balance += amount;
    console.log(`\n✓ Deposit successful! You deposited $${amount}`);
    console.log(`✓ New balance: $${this.accounts[this.currentUser].balance}\n`);
    return true;
  }

  // Transfer money to another account
  transfer(recipientAccount, amount) {
    if (!this.currentUser) {
      console.log('\n✗ Please login first\n');
      return false;
    }

    if (!this.accounts[recipientAccount]) {
      console.log('\n✗ Recipient account not found\n');
      return false;
    }

    if (amount <= 0) {
      console.log('\n✗ Invalid amount\n');
      return false;
    }

    if (amount > this.accounts[this.currentUser].balance) {
      console.log('\n✗ Insufficient funds\n');
      return false;
    }

    this.accounts[this.currentUser].balance -= amount;
    this.accounts[recipientAccount].balance += amount;
    console.log(`\n✓ Transfer successful! You transferred $${amount} to account ${recipientAccount}\n`);
    return true;
  }

  // Change PIN
  changePin(oldPin, newPin) {
    if (!this.currentUser) {
      console.log('\n✗ Please login first\n');
      return false;
    }

    if (this.accounts[this.currentUser].pin !== oldPin) {
      console.log('\n✗ Incorrect current PIN\n');
      return false;
    }

    if (newPin.length < 4) {
      console.log('\n✗ New PIN must be at least 4 digits\n');
      return false;
    }

    this.accounts[this.currentUser].pin = newPin;
    console.log('\n✓ PIN changed successfully\n');
    return true;
  }

  // Display menu
  displayMenu() {
    console.log('\n--- ATM Menu ---');
    console.log('1. Check Balance');
    console.log('2. Withdraw Money');
    console.log('3. Deposit Money');
    console.log('4. Transfer Money');
    console.log('5. Change PIN');
    console.log('6. Logout');
    console.log('7. Exit');
    console.log('-------------------\n');
  }
}

// Interactive ATM System
const atm = new ATM();
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function promptQuestion(question) {
  return new Promise(resolve => {
    rl.question(question, resolve);
  });
}

async function mainMenu() {
  console.log('\n╔════════════════════════════════╗');
  console.log('║    Welcome to ATM System       ║');
  console.log('║  Sample Accounts:              ║');
  console.log('║  Account: 1001, PIN: 1234      ║');
  console.log('║  Account: 1002, PIN: 5678      ║');
  console.log('║  Account: 1003, PIN: 9999      ║');
  console.log('╚════════════════════════════════╝\n');

  let isLoggedIn = false;

  // Login
  while (!isLoggedIn) {
    const accountNumber = await promptQuestion('Enter your Account Number: ');
    const pin = await promptQuestion('Enter your PIN: ');
    isLoggedIn = atm.login(accountNumber, pin);
  }

  // Main operations loop
  let continueOperations = true;
  while (continueOperations) {
    atm.displayMenu();
    const choice = await promptQuestion('Enter your choice (1-7): ');

    switch (choice) {
      case '1':
        atm.checkBalance();
        break;

      case '2':
        const withdrawAmount = parseFloat(await promptQuestion('Enter amount to withdraw: $'));
        atm.withdraw(withdrawAmount);
        break;

      case '3':
        const depositAmount = parseFloat(await promptQuestion('Enter amount to deposit: $'));
        atm.deposit(depositAmount);
        break;

      case '4':
        const recipientAccount = await promptQuestion('Enter recipient account number: ');
        const transferAmount = parseFloat(await promptQuestion('Enter amount to transfer: $'));
        atm.transfer(recipientAccount, transferAmount);
        break;

      case '5':
        const oldPin = await promptQuestion('Enter your current PIN: ');
        const newPin = await promptQuestion('Enter your new PIN: ');
        atm.changePin(oldPin, newPin);
        break;

      case '6':
        atm.logout();
        continueOperations = false;
        isLoggedIn = false;

        // Ask if user wants to login again
        const anotherTransaction = await promptQuestion('Do another transaction? (yes/no): ');
        if (anotherTransaction.toLowerCase() === 'yes' || anotherTransaction.toLowerCase() === 'y') {
          continueOperations = true;
          // Login again
          while (!isLoggedIn) {
            const accNumber = await promptQuestion('Enter your Account Number: ');
            const userPin = await promptQuestion('Enter your PIN: ');
            isLoggedIn = atm.login(accNumber, userPin);
          }
        }
        break;

      case '7':
        console.log('\n✓ Thank you for using our ATM. Goodbye!\n');
        continueOperations = false;
        break;

      default:
        console.log('\n✗ Invalid choice. Please try again.\n');
    }
  }

  rl.close();
}

// Start the ATM
mainMenu().catch(err => console.error(err));