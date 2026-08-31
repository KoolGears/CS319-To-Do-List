# CS319-To-Do-List

A modern, feature-rich to-do list application with persistent localStorage. Built with HTML, CSS, and vanilla JavaScript. No installation or server required!

## Features

✨ **Key Features:**
- ✅ Add, complete, edit, and delete tasks
- 💾 Persistent storage using browser localStorage
- 🔍 Filter tasks (All, Active, Completed)
- 🎨 Beautiful, responsive UI with gradient design
- ⌨️ Keyboard support and accessibility
- 🧹 Clear completed or all tasks with confirmation
- 📊 Task counter showing active and completed counts
- ⏰ Set due dates and times for tasks
- 🎯 Task priority levels (High, Medium, Low)
- 📅 Chronological task ordering
- 🎯 Clean, intuitive interface

## Project Structure

```
CS319-To-Do-List-1/
├── index.html          # Main HTML file with page structure
├── style.css           # Complete styling (gradients, animations, responsive design)
├── script.js           # JavaScript logic with TodoApp class
└── README.md           # This file
```

## Installation & Setup

**No installation required!** Simply open `index.html` in your web browser.

### Windows
1. Navigate to the project folder
2. Double-click `index.html`
3. Application opens in your default browser

### macOS/Linux
1. Open the project folder
2. Right-click `index.html`
3. Select "Open With" → Your preferred browser
4. Or drag and drop `index.html` into your browser window

## How to Use

1. **Add a Task:**
   - Click "Add Task" button to open the modal form
   - Enter task description (up to 200 characters)
   - Optionally set priority (None, Low, Medium, High)
   - Optionally set due date and time
   - Click "Create Task" to add to list

2. **Complete a Task:**
   - Click the checkbox next to a task
   - Completed tasks appear dimmed with strikethrough text
   - Toggle the checkbox again to mark as incomplete

3. **Edit a Task:**
   - Hover over a task to reveal the "Edit" button
   - Click "Edit" to modify the task
   - Update any field (description, priority, date, time)
   - Click "Save Changes" to update

4. **Delete a Task:**
   - Click the "Delete" button next to any task
   - Task is immediately removed

5. **Filter Tasks:**
   - **All:** Shows all tasks (default)
   - **Active:** Shows only incomplete tasks
   - **Completed:** Shows only completed tasks

6. **Clear Tasks:**
   - Click "Clear Completed" to remove finished tasks (with confirmation)
   - Click "Clear All" to remove all tasks (with confirmation warning)

7. **Task Counter:**
   - Shows the number of active tasks and completed tasks
   - Updates automatically as you add/complete/delete tasks
   - Shows "No tasks" when list is empty

8. **Task Organization:**
   - Tasks are automatically sorted chronologically by due date
   - Tasks with time set appear before those with only a date
   - Tasks without due dates appear after time-specific tasks
   - Completed tasks always appear at the bottom

## Technical Details

### Storage
- All tasks are saved to browser's localStorage
- Key: `todoList_tasks`
- Data persists even after browser restart
- Each task stores: id, text, priority, dueDate, dueTime, completed status, and creation timestamp

### Accessibility
- Semantic HTML structure for screen readers
- Proper form labels and input types
- Keyboard navigation support
- ARIA-friendly interface
- High contrast colors for readability
- Responsive design for all screen sizes

### Architecture
- **TodoApp Class:** Main application controller
  - Handles task management (add, delete, toggle)
  - Manages localStorage operations
  - Implements filtering logic
  - Renders UI dynamically

### Security
- All user input is HTML-escaped to prevent XSS attacks
- URL path validation prevents directory traversal on servers

### Browser Compatibility
- Works on all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires localStorage support (available in all modern browsers)
- Responsive design works on desktop, tablet, and mobile

## Customization

### Styling
- Edit `style.css` to customize colors, fonts, and layout
- Default colors: Purple gradient (#667eea to #764ba2)

### Task Format
Edit the `task` object in `script.js` to add more properties or change structure

## Troubleshooting

### Application Not Loading
- Ensure `index.html`, `style.css`, and `script.js` are all in the same folder
- Try a different browser
- Clear your browser cache (Ctrl+Shift+Del or Cmd+Shift+Del)

### localStorage Not Working
- Check if browser has localStorage enabled
- Ensure you're not in private/incognito mode (some browsers disable localStorage there)
- Try a different browser
- Check browser console (F12) for any error messages

**If tasks don't persist after refresh when opening locally:**
Some browsers restrict localStorage access for `file://` URLs. If you experience this:

**Option 1: Use a different browser** (Chrome and Firefox generally support localStorage for local files)

**Option 2: Use Python's built-in HTTP server**
```bash
# Navigate to project folder, then run:
python -m http.server 8000

# Open in browser: http://localhost:8000
```

**Option 3: Use Node.js HTTP server** (if Node.js is installed)
```bash
# Navigate to project folder, then run:
npx http-server -p 8000

# Open in browser: http://localhost:8000
```

### Styles or Script Not Applied
- Hard refresh the page (Ctrl+F5 or Cmd+Shift+R)
- Verify file paths are correct
- Check browser console for error messages (F12)

## Future Enhancements

Already implemented:
- ✅ Due dates and time tracking
- ✅ Task priority levels
- ✅ Task editing
- ✅ Task filtering
- ✅ Chronological sorting

Possible additions:
- 🏷️ Task categories/tags
- 🔄 Undo/Redo functionality
- 💾 Export/Import as JSON or CSV
- 🌙 Dark mode
- 📱 Progressive Web App (PWA) support

## License

This project is open source and available under the ISC License.
