import Foundation

// --- 1. Defining Data Structures with Enums and Structs ---

// An Enum to represent the different types of activities.
// Using an enum makes the code safer and more readable than using simple strings.
enum ActivityType: String {
    case running = "Running"
    case cycling = "Cycling"
    case weightlifting = "Weightlifting"
}

// A Struct to define a fitness challenge.
// Structs in Swift are value types, which is great for data that doesn't need a persistent identity.
struct Challenge {
    let name: String
    let activity: ActivityType
    let goal: Double // e.g., 5.0 for 5km running, 100.0 for 100kg lifting

    // A computed property to get a descriptive string for the goal.
    var goalDescription: String {
        switch activity {
        case .running, .cycling:
            return "\(goal) km"
        case .weightlifting:
            return "\(goal) kg"
        }
    }
}

// --- 2. A Class to Manage User Data ---

// A Class to represent a user.
// Classes are reference types, which is useful for objects that have an identity and can be shared.
class User {
    let name: String
    private(set) var completedChallenges: [Challenge] = []

    init(name: String) {
        self.name = name
    }

    // Method to add a completed challenge to the user's list.
    func acceptChallenge(challenge: Challenge) {
        print("\(name) has accepted the challenge: '\(challenge.name)'!")
        // In a real app, you would track progress here. For this simulation, we'll just complete it.
        completeChallenge(challenge)
    }

    private func completeChallenge(challenge: Challenge) {
        completedChallenges.append(challenge)
        print("Challenge completed! '\(challenge.name)' added to progress.")
    }

    // Method to print the user's progress.
    func viewProgress() {
        print("\\n--- Fitness Progress for \(name) ---")
        if completedChallenges.isEmpty {
            print("No challenges completed yet. Time to get started!")
        } else {
            for (index, challenge) in completedChallenges.enumerated() {
                print("\(index + 1). \(challenge.name) (\(challenge.activity.rawValue)) - Goal: \(challenge.goalDescription)")
            }
        }
        print("------------------------------------")
    }
}


// --- 3. Simulation ---

print("--- Swift Fitness Challenge Tracker ---")

// Create some challenges.
let marathonPrep = Challenge(name: "5K Run", activity: .running, goal: 5.0)
let weekendCycle = Challenge(name: "Weekend Cycle", activity: .cycling, goal: 20.0)
let strengthGoal = Challenge(name: "Lift 100kg", activity: .weightlifting, goal: 100.0)

// Create a user.
let user = User(name: "Alex")
print("Created user: \(user.name)\\n")

// Simulate the user accepting challenges.
user.acceptChallenge(challenge: marathonPrep)
print()
user.acceptChallenge(challenge: strengthGoal)

// View the final progress.
user.viewProgress()
