// A simple Bank Account class to demonstrate Java OOP principles.
class BankAccount {
    private String accountHolderName;
    private String accountNumber;
    private double balance;

    // Constructor to initialize the account
    public BankAccount(String accountHolderName, String accountNumber, double initialBalance) {
        this.accountHolderName = accountHolderName;
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
        System.out.println("Account created for " + accountHolderName + " with initial balance: $" + initialBalance);
    }

    // Method to deposit money
    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited: $" + amount + ". New balance: $" + balance);
        } else {
            System.out.println("Deposit amount must be positive.");
        }
    }

    // Method to withdraw money
    public void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            System.out.println("Withdrew: $" + amount + ". New balance: $" + balance);
        } else if (amount > balance) {
            System.out.println("Withdrawal failed. Insufficient funds.");
        } else {
            System.out.println("Withdrawal amount must be positive.");
        }
    }

    // Method to print the account statement
    public void printStatement() {
        System.out.println("--- Account Statement ---");
        System.out.println("Account Holder: " + accountHolderName);
        System.out.println("Account Number: " + accountNumber);
        System.out.println("Final Balance: $" + balance);
        System.out.println("-------------------------");
    }
}

// Main class to run the simulation
public class BankingSimulation {
    public static void main(String[] args) {
        System.out.println("Starting Banking Simulation...");

        // Create a new bank account
        BankAccount myAccount = new BankAccount("John Doe", "123456789", 500.00);
        System.out.println();

        // Perform some transactions
        myAccount.deposit(250.00);
        myAccount.withdraw(150.00);
        myAccount.deposit(300.00);
        myAccount.withdraw(800.00); // This should fail
        System.out.println();

        // Print the final statement
        myAccount.printStatement();

        System.out.println("\nBanking Simulation Finished.");
    }
}
