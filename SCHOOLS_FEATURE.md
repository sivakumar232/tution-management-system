# Schools Management Feature

## New Feature Added ✅

### Schools Screen
A new dedicated screen to manage schools, similar to the Students screen.

**Access:** Drawer Navigation → Schools

## Features

### 1. View Schools List
- See all added schools
- Count of total schools
- Clean, organized list view
- Book icon for each school

### 2. Add New School
- Click **"+"** button in top bar
- Enter school name
- Click checkmark to save
- Schools appear instantly in list

### 3. Edit School
- Click **edit** icon (pencil) next to any school
- Modify the name
- Click checkmark to save
- Cancel with **×** button

### 4. Delete School
- Click **trash** icon next to any school  
- Confirm deletion in alert dialog
- School removed from list

### 5. School Dropdown in Add Student
- When adding/editing a student
- School field now has a dropdown
- Shows all schools you've added
- Select from list or choose "None"
- Current selection shows checkmark

## How It Works

### Adding Schools

1. Open app drawer
2. Click **"Schools"**
3. Click **"+"** button (top right)
4. Type school name (e.g., "St. Mary's School")
5. Click checkmark
6. School added to list!

### Using Schools When Adding Students

1. Go to Add Student form
2. Under **"Academic Details"**
3. Click **"School"** dropdown field
4. Select from your schools list
5. Or choose "None" to clear
6. School automatically fills in

## Navigation Structure

```
Drawer Menu
├── Home
├── Students
├── Schools ⭐ NEW
├── Fee Management
└── Reports
```

## UI Components

### Schools Screen
```
[☰ Menu]  Schools  [+ Add]
─────────────────────────
5 schools
─────────────────────────

📚 St. Mary's High School   [✏️] [🗑️]
📚 Government School         [✏️] [🗑️]
📚 Delhi Public School       [✏️] [🗑️]
📚 Ryan International        [✏️] [🗑️]
📚 Kendriya Vidyalaya       [✏️] [🗑️]
```

### School Dropdown (in Add Student)
```
Academic Details
───────────────
Grade: [1] [2] [3] [4] [5] [6] [7] [8] [9] [10]

School
┌────────────────────────────────┐
│ St. Mary's High School     [▼] │
└────────────────────────────────┘
  ├── None
  ├── St. Mary's High School ✓
  ├── Government School
  ├── Delhi Public School
  ├── Ryan International
  └── Kendriya Vidyalaya
```

## Files Created

1. ✅ `src/screens/SchoolsScreen.js` - Schools management screen
2. ✅ `src/store/useSchoolStore.js` - Schools state management
3. ✅ `src/services/storage/schoolService.js` - Schools CRUD operations
4. ✅ `src/constants/routes.js` - Updated with SCHOOLS route

## Files Updated

1. ✅ `src/navigation/DrawerNavigator.js` - Added Schools screen
2. ✅ `src/components/layout/DrawerContent.js` - Added Schools nav item
3. ✅ `src/screens/AddStudentScreen.js` - Added school dropdown

## Data Storage

Schools are stored in: `data/schools.json`

```json
{
  "schools": [
    {
      "id": "uuid-v4",
      "name": "St. Mary's High School",
      "createdAt": "2026-06-08T10:30:00.000Z"
    }
  ]
}
```

## Benefits

✅ **Consistent School Names** - No typos or variations  
✅ **Quick Selection** - Just tap instead of typing  
✅ **Easy Management** - Add/edit/delete schools centrally  
✅ **Clean Data** - Standardized school names across all students  
✅ **Time Saving** - Especially when adding multiple students from same school

## Empty State

When no schools are added:
```
     📚
  No schools added
  
Add schools to quickly select
when adding students
```

## Usage Example

**Before (manual typing):**
- Student 1: "st marys school"
- Student 2: "St. Mary's School"  
- Student 3: "St Marys"
❌ Three variations, hard to report

**After (dropdown):**
- All students: "St. Mary's High School"
✅ Consistent, clean data

## Tips

1. **Add schools first** before adding students
2. **Use full school names** for clarity
3. **Edit if needed** - names can be changed anytime
4. **Delete unused** schools to keep list clean
5. **Optional field** - students can have no school

## Integration

The school field:
- ✅ Appears in Add Student form
- ✅ Appears in Edit Student form
- ✅ Shows in Student Detail screen
- ✅ Can be filtered in reports
- ✅ Optional - not required

Perfect for tuition centers working with students from multiple schools!
