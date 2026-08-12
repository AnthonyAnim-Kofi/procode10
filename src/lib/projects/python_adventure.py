# Welcome to "The Quest for the Golden Key" (Simulated)
# A simple text-based adventure game that runs as a non-interactive simulation.

def show_status(current_room, rooms, inventory):
    """Prints the player's current status."""
    print(f"> You are in the {current_room}")
    print(f"  {rooms[current_room]['description']}")
    if 'item' in rooms[current_room]:
        print(f"  You see a {rooms[current_room]['item']} here.")
    print("-" * 20)

def main():
    """The main function to run the game simulation."""
    print("--- Welcome to 'The Quest for the Golden Key' (Simulation) ---")
    print("The game will run automatically, showing a simulated player's journey.\\n")

    # Define the game world
    rooms = {
        'Great Hall': {
            'description': 'A vast, dusty hall with a high, arched ceiling. There are doors to the north and east.',
            'exits': {'north': 'Armory', 'east': 'Library'},
        },
        'Armory': {
            'description': 'A small, cluttered room filled with old weapons. A single door leads north.',
            'exits': {'south': 'Great Hall', 'north': 'Treasure Room'},
            'item': 'sword'
        },
        'Library': {
            'description': 'A quiet room with tall bookshelves. A faint glimmer catches your eye.',
            'exits': {'west': 'Great Hall'},
            'item': 'key'
        },
        'Treasure Room': {
            'description': 'A magnificent room filled with sparkling jewels and mountains of gold! You have won!',
            'exits': {},
            'locked': True
        }
    }

    # Player's initial state
    current_room = 'Great Hall'
    inventory = []

    # A pre-defined list of commands to simulate a playthrough
    simulated_commands = [
        "look",
        "go east",
        "get key",
        "inventory",
        "go west",
        "go north",
        "unlock room",
        "go north"
    ]

    show_status(current_room, rooms, inventory)

    # --- Simulation Loop ---
    for command_str in simulated_commands:
        print(f"Player command: '{command_str}'")
        command = command_str.lower().split()
        action = command[0]

        if action == 'go':
            direction = command[1]
            if direction in rooms[current_room]['exits']:
                next_room = rooms[current_room]['exits'][direction]
                if rooms.get(next_room, {}).get('locked', False):
                    print(f"  The door to the {next_room} is locked.")
                else:
                    current_room = next_room
            else:
                print("  You can't go that way.")

        elif action == 'get':
            item_to_get = command[1]
            if 'item' in rooms[current_room] and rooms[current_room]['item'] == item_to_get:
                inventory.append(item_to_get)
                print(f"  You picked up the {item_to_get}.")
                del rooms[current_room]['item']
            else:
                print(f"  You don't see a {item_to_get} here.")

        elif action == 'inventory':
            if inventory:
                print("  You are carrying: " + ", ".join(inventory))
            else:
                print("  Your inventory is empty.")

        elif action == 'unlock':
             if 'north' in rooms[current_room]['exits'] and rooms[current_room]['exits']['north'] == 'Treasure Room':
                if 'key' in inventory:
                    print("  You use the golden key to unlock the door...")
                    rooms['Treasure Room']['locked'] = False
                else:
                    print("  You don't have a key to unlock this door.")
             else:
                print("  There is no room to unlock here.")

        # Show status after each command
        show_status(current_room, rooms, inventory)

        # Check for win condition
        if current_room == 'Treasure Room':
            print("\\nCongratulations! The simulation has completed 'The Quest for the Golden Key'!")
            break

if __name__ == "__main__":
    main()
