# Welcome to the Simple Markdown to HTML Converter
# This script demonstrates Ruby's powerful string manipulation capabilities.

class MarkdownConverter
  # The main method to convert a Markdown string to HTML.
  def convert(markdown)
    html = markdown

    # 1. Convert Headers (e.g., # Title -> <h1>Title</h1>)
    # The 'gsub' method (global substitute) is perfect for this.
    # The regex /^# (.*)$/ matches lines starting with '# '.
    html = html.gsub(/^# (.*)$/, '<h1>\\1</h1>')

    # 2. Convert Bold Text (e.g., **text** -> <strong>text</strong>)
    # The regex /\*\*(.*?)\*\*/ finds text surrounded by double asterisks.
    # The '(.*?)' is a non-greedy capture group.
    html = html.gsub(/\*\*(.*?)\*\*/, '<strong>\\1</strong>')

    # 3. Convert Italic Text (e.g., *text* -> <em>text</em>)
    # The regex /\*(.*?)\*/ finds text surrounded by single asterisks.
    html = html.gsub(/\*(.*?)\*/, '<em>\\1</em>')

    # 4. Convert Unordered Lists (e.g., - item -> <li>item</li>)
    # We first wrap list items in <ul> tags and then convert each line.
    html = convert_lists(html)

    # Return the final transformed string.
    html
  end

  private

  # A helper method to handle list conversion.
  def convert_lists(text)
    # The 'gsub' method can take a block, which is very powerful.
    # This regex finds consecutive lines that start with '- '.
    text.gsub(/(\n- (.*))+/) do |list_match|
      # For each line in the matched list block...
      items = list_match.strip.split("\n").map do |item|
        # ...remove the '- ' and wrap it in <li> tags.
        "  <li>#{item.sub(/- /, '')}</li>"
      end
      # Join the list items and wrap the whole thing in <ul> tags.
      "\n<ul>\n#{items.join("\n")}\n</ul>\n"
    end
  end
end

# --- Simulation ---

puts "--- Ruby Markdown to HTML Converter ---"

# A sample Markdown document as a multi-line string.
markdown_input = <<~MARKDOWN
# My Awesome Document

This is a paragraph demonstrating some of Ruby's features.
Ruby is great for text processing!

- **Clean** and *readable* syntax
- Powerful standard library
- Great for web development (Ruby on Rails)

Let's see the HTML output.
MARKDOWN

puts "\n--- Original Markdown ---"
puts markdown_input
puts "-------------------------"

# Create a new converter and run the conversion.
converter = MarkdownConverter.new
html_output = converter.convert(markdown_input)

puts "\n--- Converted HTML ---"
puts html_output
puts "----------------------"
