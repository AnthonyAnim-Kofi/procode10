
// supabase/seed.js
//
// This is a script to "seed" your Supabase database with initial project data.
// It will populate the `language_projects` table with the projects we've created.
//
// --- How to Run ---
// 1. Make sure you have `node` and `npm` installed.
// 2. Install dependencies (if you haven't already):
//    - `npm install @supabase/supabase-js dotenv`
// 3. Ensure your `supabase/.env` file is set up with your Supabase credentials.
// 4. Run the script from the root of your project:
//    - `node supabase/seed.js`

import { createClient } from '@supabase/supabase-js';
import 'dotenv/config';
import fs from 'fs';
import path from 'path';

// --- Helper to read project files ---
const readProjectFile = (fileName) => {
  // Note: Adjust the path if your script's execution context changes.
  // This assumes you run `node supabase/seed.js` from the project root.
  return fs.readFileSync(path.join(process.cwd(), 'src/lib/projects', fileName), 'utf-8');
};

// --- Project Data ---

// Language IDs
const PYTHON_ID = '00ae957c-5f3e-4541-89b1-e28b218e020f';
const JAVASCRIPT_ID = '4d565265-bae3-4947-9672-502927123aa7';
const JAVA_ID = '3825e94c-829d-4f71-b7e2-310cc817946e';
const CPP_ID = '5d872fb9-17b7-4916-b500-b1ee34e08623';
const HTML_ID = '7b76528e-c081-41bf-b2fb-8393d6ec82b1';
const TYPESCRIPT_ID = '49f9da80-bc79-4959-96d6-6de1880e277d';
const CSHARP_ID = 'b13c5afc-88b9-4206-8f2f-c19aa4d585de';
const GO_ID = 'a824845b-3019-4805-9212-cb79b7020119';
const RUST_ID = 'f038c095-7e93-47aa-9e20-7de5989ef874';
const RUBY_ID = '89fe500c-ab39-4fe2-99dd-9905c9e11669';
const SWIFT_ID = '81ca738c-0b2e-456d-bcf9-1eb3aeeddc44';

// Array of project objects to be inserted into the database
const projectsToSeed = [
  {
    language_id: PYTHON_ID,
    title: 'The Quest for the Golden Key',
    description: 'A classic text-based adventure game. Explore rooms, find items, and unlock the treasure.',
    difficulty: 'beginner',
    estimated_minutes: 15,
    xp_reward: 100,
    instructions: 'Your goal is to find the key and unlock the treasure room. Use commands like "go north", "get key", and "unlock room" to play.',
    starter_code: readProjectFile('python_adventure.py'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: JAVASCRIPT_ID,
    title: 'Guess the Number (AI Simulation)',
    description: 'A simulation where the computer uses a binary search algorithm to guess a number. A great way to see a classic algorithm in action.',
    difficulty: 'beginner',
    estimated_minutes: 10,
    xp_reward: 75,
    instructions: 'The script will try to guess the number 42. Read the code and watch the console output to understand how the binary search algorithm narrows down the possibilities.',
    starter_code: readProjectFile('javascript_guessing_game.js'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: JAVASCRIPT_ID,
    title: 'Wumpus World AI Agent',
    description: 'An advanced simulation of the classic Wumpus World game. An AI agent uses logical inference to navigate a dangerous cave, avoid pits and the Wumpus, and find the gold.',
    difficulty: 'advanced',
    estimated_minutes: 30,
    xp_reward: 250,
    instructions: 'This script simulates an AI agent playing Wumpus World. The world is randomly generated. Watch the console to see the agent\'s thought process as it explores the cave and makes decisions based on what it perceives.',
    starter_code: readProjectFile('javascript_wumpus_world.js'),
    is_active: true,
    order_index: 2,
  },
  {
    language_id: JAVA_ID,
    title: 'Simple Banking System',
    description: 'A simulation of a bank account demonstrating object-oriented principles in Java. It handles deposits, withdrawals, and prints a statement.',
    difficulty: 'intermediate',
    estimated_minutes: 15,
    xp_reward: 125,
    instructions: 'The program creates a bank account, performs several transactions, and prints the final balance. Follow the main method to see the flow of operations.',
    starter_code: readProjectFile('java_banking.java'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: CPP_ID,
    title: 'Simple Inventory Management',
    description: 'A C++ program that uses classes and vectors to manage a product inventory. It demonstrates data structures and object-oriented programming.',
    difficulty: 'intermediate',
    estimated_minutes: 20,
    xp_reward: 150,
    instructions: 'The program initializes an inventory, adds products, and then prints a formatted table of all items and the total value. It showcases classes, vectors, and stream formatting.',
    starter_code: readProjectFile('cpp_inventory.cpp'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: HTML_ID,
    title: 'Personal Portfolio Template',
    description: 'A modern, single-page HTML template for a personal portfolio. It includes embedded CSS for styling and is fully responsive.',
    difficulty: 'beginner',
    estimated_minutes: 10,
    xp_reward: 50,
    instructions: 'This is a self-contained HTML file. Copy the code into an `index.html` file and open it in your browser to see the result. Customize the content to make it your own!',
    starter_code: readProjectFile('html_portfolio.html'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: TYPESCRIPT_ID,
    title: 'Strongly-Typed Contact Book',
    description: 'A demonstration of TypeScript\'s core features, like interfaces and type safety, used to build a reliable contact management system.',
    difficulty: 'intermediate',
    estimated_minutes: 15,
    xp_reward: 130,
    instructions: 'This script shows how TypeScript prevents common bugs. It defines a strict `Contact` interface and uses it in a `ContactBook` class. Check the comments to see examples of code that would cause a compile-time error.',
    starter_code: readProjectFile('ts_contact_book.ts'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: CSHARP_ID,
    title: 'Text-Based RPG Battle',
    description: 'A C# program that simulates a turn-based RPG battle. It showcases advanced OOP concepts like abstract classes, inheritance, and polymorphism.',
    difficulty: 'advanced',
    estimated_minutes: 25,
    xp_reward: 200,
    instructions: 'This script simulates a battle between a Hero and a Monster. Follow the code to see how abstract classes define a common character blueprint, and how derived classes implement unique behaviors.',
    starter_code: readProjectFile('csharp_rpg.cs'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: GO_ID,
    title: 'URL Shortener & Web Server',
    description: 'A simple, in-memory URL shortener that runs as a web server. This project demonstrates Go\'s strength in handling HTTP requests and concurrency.',
    difficulty: 'intermediate',
    estimated_minutes: 20,
    xp_reward: 175,
    instructions: 'This Go program starts a web server. The code runner will display the server status and instructions. To test it, you would typically use a tool like cURL in a separate terminal to interact with the running server.',
    starter_code: readProjectFile('go_url_shortener.go'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: RUST_ID,
    title: 'Log File Analyzer',
    description: 'A command-line tool that processes a block of text and counts log levels (INFO, WARNING, ERROR). It showcases Rust\'s power in data processing and memory safety.',
    difficulty: 'intermediate',
    estimated_minutes: 20,
    xp_reward: 180,
    instructions: 'This script simulates reading a log file and generating a summary. It uses a HashMap to count occurrences and demonstrates Rust\'s efficient string processing and ownership model.',
    starter_code: readProjectFile('rust_log_analyzer.rs'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: RUBY_ID,
    title: 'Markdown to HTML Converter',
    description: 'A script that converts a string of basic Markdown into HTML. This project showcases Ruby\'s powerful and elegant string manipulation methods and regular expressions.',
    difficulty: 'intermediate',
    estimated_minutes: 15,
    xp_reward: 140,
    instructions: 'The script defines a sample Markdown text, processes it through a converter class, and prints the final HTML. It demonstrates how to handle headers, bold/italic text, and lists.',
    starter_code: readProjectFile('ruby_markdown_converter.rb'),
    is_active: true,
    order_index: 1,
  },
  {
    language_id: SWIFT_ID,
    title: 'Fitness Challenge Tracker',
    description: 'A simple data model for a fitness app that tracks workout challenges. It showcases Swift\'s strong typing with enums, structs, and classes.',
    difficulty: 'intermediate',
    estimated_minutes: 15,
    xp_reward: 160,
    instructions: 'This script simulates a user accepting and completing fitness challenges. It demonstrates how Swift\'s data modeling features can be used to build safe and expressive applications.',
    starter_code: readProjectFile('swift_fitness_tracker.swift'),
    is_active: true,
    order_index: 1,
  },
];


// --- Seeding Logic ---

async function seed() {
  // 1. Initialize Supabase client
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    console.error('Error: SUPABASE_URL and SUPABASE_SERVICE_KEY must be set in a .env file in the /supabase directory.');
    process.exit(1);
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  console.log('Supabase client initialized.');

  // 2. Extract titles for cleanup
  const projectTitles = projectsToSeed.map(p => p.title);

  // 3. Delete existing projects with the same titles to avoid duplicates
  console.log('Deleting existing projects to prevent duplicates...');
  const { error: deleteError } = await supabase
    .from('language_projects')
    .delete()
    .in('title', projectTitles);

  if (deleteError) {
    console.error('Error deleting existing projects:', deleteError.message);
    process.exit(1);
  }
  console.log('Existing projects cleared.');

  // 4. Insert the new projects
  console.log('Inserting new projects...');
  const { data, error: insertError } = await supabase
    .from('language_projects')
    .insert(projectsToSeed)
    .select();

  if (insertError) {
    console.error('Error inserting projects:', insertError.message);
    process.exit(1);
  }

  console.log(`\n✅ Success! ${data.length} projects have been seeded into the 'language_projects' table.`);
  console.log('You can now see them on the "Projects" page of your application.');
}

// Run the seed function
seed().catch(console.error);
