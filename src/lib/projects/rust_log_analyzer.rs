use std::collections::HashMap;

// This function simulates analyzing a log file.
// It takes a string slice (&str) as input, which is a 'borrowed' reference,
// showcasing Rust's emphasis on memory safety without sacrificing performance.
fn analyze_logs(logs: &str) -> HashMap<String, u32> {
    // Create a mutable HashMap to store the counts of each log level.
    let mut log_counts = HashMap::new();

    // Iterate over each line in the multi-line string slice.
    for line in logs.lines() {
        // Trim whitespace from the line.
        let trimmed_line = line.trim();

        // Check for log levels and update the count.
        // The 'entry' API is an efficient way to handle map entries.
        if trimmed_line.contains("[INFO]") {
            *log_counts.entry("INFO".to_string()).or_insert(0) += 1;
        } else if trimmed_line.contains("[WARNING]") {
            *log_counts.entry("WARNING".to_string()).or_insert(0) += 1;
        } else if trimmed_line.contains("[ERROR]") {
            *log_counts.entry("ERROR".to_string()).or_insert(0) += 1;
        }
    }

    log_counts
}

fn main() {
    println!("--- Rust Log File Analyzer ---");

    // A multi-line string to simulate the contents of a log file.
    let log_data = r#"
[2024-07-30 10:00:00] [INFO] - Server started successfully on port 8080.
[2024-07-30 10:00:05] [INFO] - New user connection from 192.168.1.10.
[2024-07-30 10:01:23] [WARNING] - Deprecated API endpoint '/v1/status' was accessed.
[2024-07-30 10:02:00] [INFO] - User 'alice' logged in.
[2024-07-30 10:03:15] [ERROR] - Failed to connect to database: Connection refused.
[2024-07-30 10:03:16] [WARNING] - Retrying database connection in 5 seconds...
[2024-07-30 10:04:00] [INFO] - Scheduled maintenance job completed.
[2024-07-30 10:05:00] [ERROR] - Unhandled exception in payment processing module.
[2024-07-30 10:05:01] [ERROR] - Transaction ID 'xyz-123' failed.
    "#;

    println!("Analyzing log data...\\n");

    // Call the analysis function.
    // 'log_data' is borrowed here, not copied.
    let report = analyze_logs(log_data);

    // Print the summary report.
    println!("--- Log Analysis Report ---");
    if report.is_empty() {
        println!("No log levels found.");
    } else {
        // Iterate over the sorted keys of the HashMap for consistent output.
        let mut sorted_keys: Vec<_> = report.keys().collect();
        sorted_keys.sort();

        for key in sorted_keys {
            println!("{:<10}: {} occurrences", key, report[key]);
        }
    }
    println!("---------------------------");
}
