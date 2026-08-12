using System;

// --- 1. Abstract Base Class ---
// This class defines the common blueprint for all characters in the game.
// It cannot be instantiated on its own.
public abstract class GameCharacter
{
    public string Name { get; protected set; }
    public int Health { get; protected set; }
    public int AttackPower { get; protected set; }
    private static Random random = new Random();

    public GameCharacter(string name, int health, int attackPower)
    {
        Name = name;
        Health = health;
        AttackPower = attackPower;
    }

    // Abstract method that must be implemented by derived classes
    public abstract void PerformAttack(GameCharacter target);

    public void TakeDamage(int damage)
    {
        Health -= damage;
        if (Health < 0) Health = 0;
        Console.WriteLine($"{Name} takes {damage} damage and has {Health} health remaining.");
    }

    public bool IsAlive()
    {
        return Health > 0;
    }

    // A shared method to get a random damage value
    protected int GetRandomDamage(int basePower)
    {
        // Damage will be between 80% and 120% of base power
        return random.Next((int)(basePower * 0.8), (int)(basePower * 1.2) + 1);
    }
}

// --- 2. Derived Classes ---

// The Hero class, inheriting from GameCharacter
public class Hero : GameCharacter
{
    public Hero(string name) : base(name, 100, 20) {}

    // Implementing the abstract attack method
    public override void PerformAttack(GameCharacter target)
    {
        int damage = GetRandomDamage(AttackPower);
        Console.WriteLine($"Hero {Name} attacks {target.Name} with a mighty sword!");
        target.TakeDamage(damage);
    }

    // A special ability unique to the Hero
    public void Heal()
    {
        int healAmount = 25;
        Health += healAmount;
        Console.WriteLine($"Hero {Name} uses a potion and heals for {healAmount} health. Current health: {Health}");
    }
}

// The Monster class, inheriting from GameCharacter
public class Monster : GameCharacter
{
    public Monster(string name) : base(name, 80, 15) {}

    // Implementing the abstract attack method differently
    public override void PerformAttack(GameCharacter target)
    {
        int damage = GetRandomDamage(AttackPower);
        Console.WriteLine($"Monster {Name} lunges at {target.Name} with sharp claws!");
        target.TakeDamage(damage);
    }
}

// --- 3. Battle Simulation Class ---
public class Battle
{
    private Hero hero;
    private Monster monster;

    public Battle(Hero hero, Monster monster)
    {
        this.hero = hero;
        this.monster = monster;
    }

    public void Start()
    {
        Console.WriteLine("--- The Battle Begins! ---");
        Console.WriteLine($"{hero.Name} (Hero) vs. {monster.Name} (Monster)\\n");

        int turn = 1;
        while (hero.IsAlive() && monster.IsAlive())
        {
            Console.WriteLine($"--- Turn {turn} ---");

            // Hero's turn
            // Simple AI: Heal if health is low, otherwise attack.
            if (hero.Health < 30) {
                hero.Heal();
            } else {
                hero.PerformAttack(monster);
            }

            // Check if monster is defeated
            if (!monster.IsAlive()) break;

            Console.WriteLine(); // Spacer

            // Monster's turn
            monster.PerformAttack(hero);

            Console.WriteLine();
            turn++;
        }

        Console.WriteLine("--- The Battle Ends! ---");
        if (hero.IsAlive())
        {
            Console.WriteLine($"Victory! The Hero {hero.Name} has defeated the {monster.Name}.");
        }
        else
        {
            Console.WriteLine($"Defeat! The Monster {monster.Name} has vanquished the Hero.");
        }
    }
}

// --- 4. Main Program Execution ---
public class Program
{
    public static void Main(string[] args)
    {
        // Create the characters
        Hero player = new Hero("Sir Gideon");
        Monster beast = new Monster("Goblin Grunt");

        // Start the battle simulation
        Battle epicBattle = new Battle(player, beast);
        epicBattle.Start();
    }
}
