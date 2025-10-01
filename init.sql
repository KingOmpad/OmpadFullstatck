-- Initialize the Note It database
CREATE DATABASE IF NOT EXISTS noteit_db;
USE noteit_db;

-- Create notes table
CREATE TABLE IF NOT EXISTS notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_title (title),
    INDEX idx_created_at (created_at),
    INDEX idx_updated_at (updated_at)
);

-- Insert sample data (optional)
INSERT INTO notes (title, content) VALUES 
('Welcome to Note It!', 'This is your first note. You can edit or delete it anytime.'),
('Getting Started', 'Here are some tips for using Note It:\n\n• Click the "New Note" button to create a new note\n• Use the search bar to find specific notes\n• Click the edit icon to modify a note\n• Click the trash icon to delete a note\n\nHappy note-taking!');
