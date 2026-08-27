# SCRIBBLES

A modern, responsive note-taking web application designed for capturing thoughts, ideas, and reminders in a clean and focused environment.

SCRIBBLES combines practical JavaScript functionality with a polished dark interface, providing users with an organized space to create, manage, search, and personalize their notes.

---

## Features

- Create new notes
- Edit existing notes
- Delete notes
- Search notes by title or content
- Mark notes as favorites
- View all notes
- View recent notes
- View favorite notes
- Persistent note storage using LocalStorage
- Custom font selection
- Multiple font sizes
- Text color customization
- Bold, italic, and underline formatting
- Adjustable letter spacing
- Adjustable line spacing
- Character counter
- Form validation
- Toast notifications
- Empty-state interface
- Search no-results state
- Responsive layout
- Keyboard shortcuts
- Modern dark UI

---

## Tech Stack

- HTML5
- CSS3
- JavaScript
- LocalStorage

---

## Core Functionality

### Note Management

Users can create notes with a title and content. Existing notes can be edited or deleted whenever needed.

### Search

The search system dynamically filters notes based on their title and content.

### Favorites

Notes can be marked as favorites and accessed through the Favorites view.

### Recent Notes

The Recent view displays the latest updated notes to provide quick access to recently modified content.

### Note Customization

SCRIBBLES allows users to personalize their note content with:

- Different fonts
- Font sizes
- Text colors
- Bold text
- Italic text
- Underlined text
- Letter spacing
- Line spacing

### Local Persistence

Notes are stored in the browser using LocalStorage, allowing them to remain available after refreshing or reopening the application in the same browser and device.

---

## LocalStorage

SCRIBBLES currently uses browser-based LocalStorage rather than a backend database.

The current storage schema version is:

```text
1.4.0