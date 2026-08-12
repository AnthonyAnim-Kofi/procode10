// Welcome to the Strongly-Typed Contact Book
// This project demonstrates the power of TypeScript for ensuring data integrity.

// --- 1. Defining Strict Data Structures ---

// Using an 'interface' to define the shape of a Contact object.
// Any object that claims to be a 'Contact' MUST have these properties with these types.
interface Contact {
  id: number;
  name: string;
  email: string;
  phone?: string; // The '?' makes this property optional.
}

// --- 2. The ContactBook Class ---

class ContactBook {
  private contacts: Contact[] = [];
  private nextId: number = 1;

  // The 'addContact' method only accepts objects that match the 'Contact' interface.
  // TypeScript will show an error if you try to pass an invalid object.
  addContact(contact: Omit<Contact, 'id'>): void {
    const newContact = { ...contact, id: this.nextId++ };
    this.contacts.push(newContact);
    console.log(`Contact added: ${newContact.name}`);
  }

  // This method is guaranteed to return a Contact object or 'undefined'.
  findContactByName(name: string): Contact | undefined {
    return this.contacts.find(c => c.name.toLowerCase() === name.toLowerCase());
  }

  // This method is guaranteed to return an array of Contact objects.
  getAllContacts(): Contact[] {
    return this.contacts;
  }

  printAllContacts(): void {
    console.log("\n--- Contact Book ---");
    if (this.contacts.length === 0) {
      console.log("The contact book is empty.");
      return;
    }
    this.contacts.forEach(c => {
      console.log(
        `ID: ${c.id} | Name: ${c.name} | Email: ${c.email}` +
        (c.phone ? ` | Phone: ${c.phone}` : '')
      );
    });
    console.log("--------------------");
  }
}


// --- 3. Simulation ---

console.log("Initializing the TypeScript Contact Book...");
const myContactBook = new ContactBook();

// --- Adding Valid Contacts ---
// These objects match the 'Contact' interface, so TypeScript allows them.
myContactBook.addContact({ name: "Alice", email: "alice@example.com", phone: "123-456-7890" });
myContactBook.addContact({ name: "Bob", email: "bob@example.com" });


// --- TypeScript Error Demonstration ---

// The following code is commented out because it would cause a TypeScript error.
/*
  // ERROR: Property 'email' is missing in type '{ name: string; }'.
  myContactBook.addContact({ name: "Charlie" });

  // ERROR: Type 'number' is not assignable to type 'string | undefined'.
  myContactBook.addContact({ name: "David", email: "david@example.com", phone: 12345 });
*/
console.log("\n(Skipping invalid contacts that TypeScript would block...)");


// --- Using the Methods ---
myContactBook.printAllContacts();

console.log("\nSearching for 'Alice'...");
const foundContact = myContactBook.findContactByName("Alice");
if (foundContact) {
  console.log(`Found: ${foundContact.name} (${foundContact.email})`);
} else {
  console.log("Contact not found.");
}
