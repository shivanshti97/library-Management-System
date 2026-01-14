# Role-Based Access Setup

## ✅ What's Been Added

1. **Role Selection During Signup** - Users can now choose "Student" or "Teacher" when signing up
2. **Automatic Student Record Creation** - When a user signs up as "Student", a student record is automatically created
3. **Role Display** - User's role is shown in the header after login
4. **Default Student SQL** - Script to add yourself as a default student

## 🎯 How It Works

### During Signup:
1. User fills in name, email, password
2. User selects role: **Student** or **Teacher**
3. If role is "Student", a student record is automatically created in the `students` table
4. Role is stored in user metadata in Supabase Auth

### Role Usage:
- **Student**: Can view books, see their issued books
- **Teacher**: Can issue books to students, manage books, view all issues

## 📝 Add Yourself as Default Student

### Option 1: Sign Up as Student (Recommended)
1. Go to Sign Up page
2. Fill in your details
3. Select **"Student"** as role
4. Complete signup
5. A student record will be created automatically

### Option 2: Add Manually via SQL
1. Go to Supabase Dashboard → SQL Editor
2. Open `ADD_DEFAULT_STUDENT.sql`
3. Update the values:
   ```sql
   INSERT INTO students (display_name, email, dept, course, year) 
   VALUES 
   ('Your Name', 'your-email@example.com', 'CSE', 'B.Tech', '3')
   ON CONFLICT DO NOTHING;
   ```
4. Replace with your actual information
5. Run the SQL

## 🔐 Role-Based Features

### Students Can:
- ✅ View books catalog
- ✅ See their own issued books
- ✅ View their profile

### Teachers Can:
- ✅ Issue books to students
- ✅ Add/edit books
- ✅ View all issues
- ✅ Manage students
- ✅ View returns and overdue books

## 📋 Current Implementation

- Role is stored in `auth.users.raw_user_meta_data.role`
- Student records are in `students` table
- Role is displayed in the header
- Student records are auto-created when signing up as student

## 🆘 Troubleshooting

### Role not showing?
- Make sure you selected a role during signup
- Check Supabase Dashboard → Authentication → Users → Your user → User Metadata
- Should see: `{"role": "student"}` or `{"role": "teacher"}`

### Student record not created?
- Check Supabase Dashboard → Table Editor → students
- Verify the email matches your signup email
- You can manually add using `ADD_DEFAULT_STUDENT.sql`

### Want to change your role?
- Go to Supabase Dashboard → Authentication → Users
- Click on your user
- Edit User Metadata → Add/update `role` field
- Log out and log back in

---

**Note**: Email confirmation is still enabled. After signing up, check your email and confirm your account before logging in.

