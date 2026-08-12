package main

import (
	"crypto/sha1"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net/http"
	"sync"
)

// --- 1. Data Structures ---

// URLStore holds the mapping from short codes to original URLs.
// It uses a mutex to handle concurrent read/write operations safely.
type URLStore struct {
	urls map[string]string
	mu   sync.RWMutex
}

// NewURLStore creates and initializes a new URLStore.
func NewURLStore() *URLStore {
	return &URLStore{
		urls: make(map[string]string),
	}
}

// Get retrieves a URL from the store. It uses a read lock.
func (s *URLStore) Get(code string) (string, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	url, ok := s.urls[code]
	return url, ok
}

// Put adds a new URL to the store and returns the short code.
func (s *URLStore) Put(url string) string {
	s.mu.Lock()
  defer s.mu.Unlock()

  // Create a short code using a SHA1 hash (and taking the first 6 chars).
	hasher := sha1.New()
	hasher.Write([]byte(url))
	code := hex.EncodeToString(hasher.Sum(nil))[:6]

	s.urls[code] = url
	return code
}


// --- 2. HTTP Handlers ---

// shortenHandler handles requests to create a new short URL.
// It expects a POST request with a JSON body like: {"url": "https://example.com"}
func (s *URLStore) shortenHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Only POST method is allowed", http.StatusMethodNotAllowed)
		return
	}

	var data struct {
		URL string `json:"url"`
	}

	if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
		http.Error(w, "Invalid JSON body", http.StatusBadRequest)
		return
	}

	if data.URL == "" {
		http.Error(w, "URL is required", http.StatusBadRequest)
		return
	}

	code := s.Put(data.URL)
	shortURL := fmt.Sprintf("http://localhost:8080/redirect/%s", code)

	fmt.Fprintf(w, "URL shortened successfully!\\n")
	fmt.Fprintf(w, "Original URL: %s\\n", data.URL)
	fmt.Fprintf(w, "Short URL: %s\\n", shortURL)
}

// redirectHandler handles redirecting a short URL to the original URL.
func (s *URLStore) redirectHandler(w http.ResponseWriter, r *http.Request) {
	code := r.URL.Path[len("/redirect/"):]
	url, ok := s.Get(code)
	if !ok {
		http.NotFound(w, r)
		return
	}

	// Redirect the user to the original URL
	http.Redirect(w, r, url, http.StatusFound)
}

// --- 3. Main Function ---

func main() {
	// Initialize the URL store
	store := NewURLStore()

	// Pre-populate with an example
	store.Put("https://www.google.com")

	// Set up the HTTP handlers
	http.HandleFunc("/shorten", store.shortenHandler)
	http.HandleFunc("/redirect/", store.redirectHandler)

	// Print instructions to the console
	fmt.Println("--- Go URL Shortener & Web Server ---")
	fmt.Println("Server is running on http://localhost:8080")
	fmt.Println("\\nAvailable Endpoints:")
	fmt.Println("  [POST] /shorten     - Create a short URL.")
	fmt.Println("  [GET]  /redirect/{code} - Redirect to the original URL.")

	fmt.Println("\\nExample Usage:")
	fmt.Println("1. To shorten a URL, run the following curl command in a new terminal:")
	fmt.Println(`  curl -X POST -H "Content-Type: application/json" -d '{"url": "https://www.anthropic.com"}' http://localhost:8080/shorten`)
	fmt.Println("\\n2. To test the redirect for the pre-populated example, open this URL in your browser:")
	fmt.Println("  http://localhost:8080/redirect/" + store.Put("https://www.google.com"))

	// Start the web server
	// Note: In a real code runner environment, this would block indefinitely.
	// The output above is what a user would see.
	err := http.ListenAndServe(":8080", nil)
	if err != nil {
		fmt.Println("Error starting server:", err)
	}
}
