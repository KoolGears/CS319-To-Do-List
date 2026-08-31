# How to Test the To-Do List Application Locally

## Quick Start - No Setup Required

### Method 1: Direct File Opening (Simplest)
1. Navigate to the project folder: `c:\Users\blueg\CS319-To-Do-List-1`
2. Double-click `index.html`
3. The application opens in your default browser

**Note:** This method works for most features. Some browsers may restrict localStorage access for file:// URLs, but this is rare.

### Method 2: Using Python Built-in Server (Recommended)
No installation needed if you have Python 3:

```bash
cd c:\Users\blueg\CS319-To-Do-List-1
python3 server.py
```

Then open your browser to: `http://localhost:8000`

### Method 3: Using Windows Batch Script
Double-click the `start-server.bat` file in the project folder

### Method 4: Using Node.js Server
If you have Node.js installed:

```bash
cd c:\Users\blueg\CS319-To-Do-List-1
node server.js
```

Then open your browser to: `http://localhost:8000`

---

## Testing Checklist

### 1. Adding Tasks
- [ ] Click "+ Add Task" button
- [ ] Modal dialog appears with form fields
- [ ] Type a task description (e.g., "Buy groceries")
- [ ] Click "Create Task"
- [ ] Task appears in the list
- [ ] Repeat to add multiple tasks

### 2. Task Properties
- [ ] Add a task with priority "High"
- [ ] Verify it shows a red priority badge
- [ ] Add a task with priority "Medium"
- [ ] Verify it shows a yellow priority badge
- [ ] Add a task with priority "Low"
- [ ] Verify it shows a green priority badge

### 3. Due Dates and Times
- [ ] Add a task with only a due date
- [ ] Add a task with due date and time
- [ ] Add a task with no due date
- [ ] Verify tasks appear in chronological order:
  - Tasks with date+time appear first
  - Then tasks with date only
  - Then tasks with no date
  - Completed tasks appear at bottom

### 4. Completing Tasks
- [ ] Check the checkbox on a task
- [ ] Verify task gets strikethrough text
- [ ] Verify task becomes dimmed (faded)
- [ ] Uncheck the checkbox
- [ ] Verify task returns to normal styling

### 5. Editing Tasks
- [ ] Hover over a task
- [ ] Verify "Edit" button appears (fades in)
- [ ] Click the Edit button
- [ ] Modal opens with task data pre-filled
- [ ] Modal title says "Edit Task"
- [ ] Submit button says "Save Changes"
- [ ] Change the task text
- [ ] Change the priority
- [ ] Click "Save Changes"
- [ ] Verify task updates in the list

### 6. Deleting Tasks
- [ ] Click the "Delete" button on any task
- [ ] Verify task is immediately removed
- [ ] Verify the task counter updates

### 7. Task Counter
- [ ] Create 3 tasks
- [ ] Verify counter shows "3 active, 0 completed"
- [ ] Complete 1 task
- [ ] Verify counter shows "2 active, 1 completed"
- [ ] Delete 1 task
- [ ] Verify counter shows correct updated counts
- [ ] Delete all tasks
- [ ] Verify counter shows "No tasks"

### 8. Filtering
- [ ] Create several tasks with mixed completion status
- [ ] Click "All" filter
- [ ] Verify all tasks appear
- [ ] Click "Active" filter
- [ ] Verify only incomplete tasks appear
- [ ] Click "Completed" filter
- [ ] Verify only completed tasks appear
- [ ] Click "All" again to return to full view

### 9. Clear Completed
- [ ] Create 3 tasks and complete 2 of them
- [ ] Click "Clear Completed" button
- [ ] Confirmation dialog appears
- [ ] Click "OK"
- [ ] Verify completed tasks are removed
- [ ] Verify incomplete tasks remain

### 10. Clear All
- [ ] Verify you have tasks in the list
- [ ] Click "Clear All" button
- [ ] Confirmation dialog appears with warning message
- [ ] Click "Cancel" (nothing should happen)
- [ ] Click "Clear All" again
- [ ] Click "OK"
- [ ] Verify ALL tasks are removed
- [ ] Verify counter shows "No tasks"

### 11. Empty State
- [ ] Clear all tasks (or delete all individually)
- [ ] Verify friendly message appears: "No tasks to show"
- [ ] Message is centered and styled nicely

### 12. localStorage Persistence
- [ ] Add several tasks with different priorities and dates
- [ ] Refresh the browser page (F5 or Ctrl+R)
- [ ] Verify all tasks reappear exactly as they were
- [ ] Complete a task
- [ ] Refresh the page
- [ ] Verify the task completion status is preserved

### 13. Responsive Design
- [ ] Open the application in desktop view
- [ ] Verify layout looks good
- [ ] Open browser DevTools (F12)
- [ ] Switch to mobile view (375px width)
- [ ] Verify layout is responsive
- [ ] Verify buttons stack vertically
- [ ] Verify text is readable
- [ ] Test on tablet size (768px)

### 14. Input Validation
- [ ] Try to create a task without description
- [ ] Verify error handling (form doesn't submit)
- [ ] Set today's date and try to set a past time
- [ ] Verify error: "Time cannot be in the past!"
- [ ] Set tomorrow's date (any time should work)
- [ ] Verify task is created

### 15. Button Hover Effects
- [ ] Hover over Add Task button
- [ ] Verify visual feedback (color change, slight lift)
- [ ] Hover over a task
- [ ] Verify Edit button fades in smoothly
- [ ] Move mouse away
- [ ] Verify Edit button fades out
- [ ] Hover over Clear buttons
- [ ] Verify hover effects work

### 16. Accessibility
- [ ] Tab through form fields
- [ ] Verify tab order is logical
- [ ] Verify form labels are associated with inputs
- [ ] Check that buttons have clear text labels
- [ ] Verify color contrast is sufficient
- [ ] Test with keyboard-only navigation

### 17. Edge Cases
- [ ] Create a task with maximum characters (200)
- [ ] Try to enter more than 200 characters
- [ ] Verify character counter shows 200/200
- [ ] Edit a task and clear the text
- [ ] Verify form doesn't submit (validation works)

---

## Browser Console Testing

Open browser DevTools (F12) and go to Console tab:

```javascript
// Check if tasks are stored
console.log(localStorage.getItem('todoList_tasks'));

// Clear all tasks from console (use carefully!)
// localStorage.removeItem('todoList_tasks');

// Check task data structure
const tasks = JSON.parse(localStorage.getItem('todoList_tasks') || '[]');
console.log(tasks);
```

---

## Expected Application Behavior

### Task Structure (localStorage format)
```javascript
{
  id: 1234567890,              // Timestamp when created
  text: "Buy groceries",       // Task description
  priority: "high",            // "high", "med", "low", or null
  dueDate: "2024-09-15",       // YYYY-MM-DD format
  dueTime: "14:30",            // HH:MM format (24-hour)
  completed: false,            // true or false
  createdAt: "2024-08-31T..."  // ISO 8601 timestamp
}
```

### Color Coding
- **High Priority:** Red (#FF5252)
- **Medium Priority:** Yellow (#FFC107)
- **Low Priority:** Green (#4CAF50)
- **No Priority:** Gray (#BDBDBD)

### Sorting Order
1. Incomplete tasks sorted by due date/time
2. Tasks with complete date+time first
3. Tasks with date only second
4. Tasks with no date last
5. Completed tasks always at bottom

---

## Troubleshooting

### Tasks Not Saving
- Check browser console for errors (F12 → Console)
- Verify localStorage is enabled (might be blocked for file:// URLs)
- Try using a local server instead of opening file directly

### Styles Not Applying
- Clear browser cache (Ctrl+Shift+Del)
- Ensure style.css is in the same folder as index.html
- Check that file paths are correct

### Button Click Not Working
- Open DevTools console and check for JavaScript errors
- Verify JavaScript file is loaded (check Network tab)
- Try refreshing the page

### Date/Time Validation Issues
- Ensure system time is correct
- Remember times are in 24-hour format (14:30 = 2:30 PM)
- Cannot set tasks in the past

---

## Performance Notes

The application is optimized for:
- Small to medium task lists (100+ tasks without issues)
- All modern browsers (Chrome, Firefox, Safari, Edge)
- Devices with at least 4GB RAM

localStorage limits:
- Typically 5-10MB per domain
- More than enough for thousands of tasks
- Each task averages ~150-200 bytes

---

## Testing Success Criteria

✅ All 17 test categories should pass
✅ No console errors or warnings
✅ Smooth animations and transitions
✅ Responsive design on all screen sizes
✅ Tasks persist after page refresh
✅ All confirmation dialogs work correctly
✅ Empty state displays properly
✅ Task counter updates accurately
✅ Filter buttons work correctly
✅ Priority colors display properly
✅ Task sorting is chronological
✅ Completed tasks appear at bottom
✅ Input validation prevents errors
✅ Edit button appears on hover only
✅ All keyboard shortcuts work

---

## Questions or Issues?

If you encounter any problems:
1. Check the console for error messages (F12 → Console)
2. Verify all files are in the same directory
3. Try using a different browser
4. Clear localStorage and try again
5. Try using the Python or Node.js server instead of file opening
