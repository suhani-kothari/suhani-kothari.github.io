# Personal Portfolio Website - Suhani Kothari

A premium, responsive, **one-page** personal portfolio website built from scratch using clean **HTML5, CSS3, and JavaScript**. Designed with a modern, dark Gen-Z theme utilizing glassmorphism elements, orbiting visual badges, a profile photo frame with auto-fallback, and smooth section transitions.

## 📁 Project Structure

```
suhani-portfolio/
├── index.html        # Main webpage containing all portfolio sections & project modals
├── style.css         # Custom design variables, styling, responsive rules, and orbiting animations
├── script.js         # Navigation scroll-spy, mobile toggler, header styling, and modal handlers
├── profile.jpeg      # Your profile photo (place your profile.jpeg or profile.jpg here)
├── resume.pdf        # Placeholder resume file (replace with your actual CV pdf)
└── README.md         # Documentation, running, and deployment guides
```

---

## 🚀 How to Run Locally

You don't need any complex frameworks to view or run this website. Here are three simple ways:

### Option 1: Direct File Launch (No Setup)
1. Navigate to the project folder (`suhani-portfolio`).
2. Double-click the `index.html` file, or drag-and-drop it into any modern web browser (Chrome, Edge, Firefox, Safari).
3. Scroll through the page, or click header links to jump between sections smoothly!

### Option 2: Live Server in VS Code (Recommended)
1. Open the project folder in **VS Code**.
2. Click the extensions icon on the left bar (or press `Ctrl+Shift+X`).
3. Search for **"Live Server"** (by Ritwick Dey) and click **Install**.
4. Once installed, open `index.html` and click the **"Go Live"** button at the bottom-right corner of the VS Code window.
5. The site will automatically launch in your browser and reload whenever you edit and save any of your HTML, CSS, or JS files!

### Option 3: Python Simple HTTPServer (Command Line)
If you have Python installed, run this command in your project directory:
```bash
# Python 3
python -m http.server 8000
```
Then open your browser and navigate to `http://localhost:8000`.

---

## 🎨 How to Customize for Yourself

This codebase is structured to be beginner-friendly. Look for comments inside `index.html` mapping customizable fields.

1. **Change Name & Titles**:
   - In `index.html`, edit the text inside `<span class="logo-text">Suhani</span>` or main heading tags.
   - Update `<title>` tag and `<meta>` description headers on the page for SEO indexing.
2. **Swap the Profile Photo**:
   - Save your portrait photo as a JPEG in the `suhani-portfolio` folder and name it exactly `profile.jpeg` or `profile.jpg`.
   - If you want to use a different filename or extension (like `.png`), open `index.html`, find the `<img>` tag on line 110, and change the source file reference.
   - **Failover Safe**: If your file is missing or takes too long to load, the website will display a beautiful gradient circle card with your initials "SK" automatically!
3. **Update Contact Details**:
   - Edit the links inside `contact` section in `index.html` to point to your email address, LinkedIn profile, and GitHub profile.
4. **Swap the Resume**:
   - Replace the default `resume.pdf` in the root folder with your own PDF. Ensure the file name is kept exactly as `resume.pdf` (or update the file links in `index.html`).

---

## 🌐 How to Deploy to GitHub Pages

GitHub Pages is a free hosting service that lets you deploy HTML/CSS/JS websites directly from a GitHub repository. Follow these steps:

### Step 1: Create a GitHub Repository
1. Log in to your [GitHub account](https://github.com).
2. Click the **"+"** icon in the top right corner and select **"New repository"**.
3. Name your repository (e.g., `suhani-portfolio` or `username.github.io`).
4. Keep it **Public** (required for free GitHub Pages).
5. Leave "Add a README" and other files unchecked (since we already have them).
6. Click **"Create repository"**.

### Step 3: Push your Code to GitHub
Open your terminal (Command Prompt, Git Bash, or VS Code terminal) in the project directory and run the following commands:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Commit changes
git commit -m "Initial commit of one-page portfolio website"

# Link your local repo to GitHub (replace with your repository's URL)
git branch -M main
git remote add origin https://github.com/suhani-kothari/your-repo-name.git

# Push your code
git push -u origin main
```

### Step 4: Enable GitHub Pages
1. Go to your repository on the GitHub website.
2. Click on the **Settings** tab (gear icon at the top of the repository page).
3. In the left sidebar, click on **Pages** (under the "Code and automation" section).
4. Under **"Build and deployment"**, look at **Source** (should be set to *Deploy from a branch*).
5. Under **Branch**, change from *None* to **`main`** (and keep the folder as `/ (root)`).
6. Click **Save**.

### Step 5: Access your Live Site!
After saving, wait 1-2 minutes. Refresh the settings page, and you will see a banner at the top of the Pages screen saying:
> **"Your site is live at https://suhani-kothari.github.io/your-repo-name/"**

Click the link to view your live, interactive, personal portfolio website! ✨
