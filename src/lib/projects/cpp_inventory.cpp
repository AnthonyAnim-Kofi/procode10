#include <iostream>
#include <vector>
#include <string>
#include <iomanip>

// Product class to represent an item in the inventory
class Product {
private:
    std::string name;
    int quantity;
    double price;

public:
    // Constructor to initialize a Product
    Product(std::string name, int quantity, double price)
        : name(name), quantity(quantity), price(price) {}

    // Getter methods
    std::string getName() const { return name; }
    int getQuantity() const { return quantity; }
    double getPrice() const { return price; }

    // Calculate the total value of this product stack
    double getTotalValue() const {
        return quantity * price;
    }
};

// Inventory class to manage a collection of products
class Inventory {
private:
    std::vector<Product> products;

public:
    // Add a product to the inventory
    void addProduct(const Product& product) {
        products.push_back(product);
    }

    // Display all products in a formatted table
    void displayInventory() const {
        std::cout << "--- Current Inventory ---" << std::endl;
        std::cout << std::left << std::setw(20) << "Product Name"
                  << std::setw(10) << "Quantity"
                  << std::setw(10) << "Price"
                  << std::setw(10) << "Total Value" << std::endl;
        std::cout << "--------------------------------------------------" << std::endl;

        for (const auto& product : products) {
            std::cout << std::left << std::setw(20) << product.getName()
                      << std::setw(10) << product.getQuantity()
                      << "$" << std::fixed << std::setprecision(2) << std::setw(9) << product.getPrice()
                      << "$" << std::fixed << std::setprecision(2) << std::setw(9) << product.getTotalValue() << std::endl;
        }
        std::cout << "--------------------------------------------------" << std::endl;
    }

    // Calculate the total value of the entire inventory
    double getTotalInventoryValue() const {
        double totalValue = 0.0;
        for (const auto& product : products) {
            totalValue += product.getTotalValue();
        }
        return totalValue;
    }
};

int main() {
    // Create an Inventory instance
    Inventory myInventory;

    std::cout << "Initializing inventory..." << std::endl;

    // Add some products to the inventory
    myInventory.addProduct(Product("Laptop", 10, 1200.50));
    myInventory.addProduct(Product("Mouse", 50, 25.00));
    myInventory.addProduct(Product("Keyboard", 30, 75.99));
    myInventory.addProduct(Product("Monitor", 20, 300.00));

    std::cout << "Products added." << std::endl << std::endl;

    // Display the current state of the inventory
    myInventory.displayInventory();

    // Display the total value of the inventory
    double totalValue = myInventory.getTotalInventoryValue();
    std::cout << std::endl << "Total Inventory Value: $" << std::fixed << std::setprecision(2) << totalValue << std::endl;

    return 0;
}
