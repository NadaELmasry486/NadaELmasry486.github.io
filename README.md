# Nada Elmasry — Personal Portfolio Website

A modern, responsive, bilingual (**English LTR** & **Arabic RTL**) personal portfolio website built with **HTML5**, **CSS3**, and **Vanilla JavaScript** — designed for an **AI Engineer | Data Analyst**.

---

## 1. Project Structure

```text
portofolio/
│
├── index.html                  # Main semantic HTML5 page
│
├── css/
│   ├── style.css               # Design system, Dark/Light palettes, and section layouts
│   ├── animations.css          # Loading screen, scroll reveal, and motion rules
│   └── responsive.css          # Mobile, tablet, and desktop breakpoints
│
├── js/
│   ├── config.js               # Central configuration file (edit links, images, and APIs here)
│   ├── translations.js         # Complete English & Arabic dictionary
│   ├── theme.js                # Dark / Light mode toggle & localStorage persistence
│   ├── animations.js           # Animated canvas particles, scroll reveal, parallax & cursor
│   └── main.js                 # Dynamic renderers, navigation, contact form & feedback logic
│
├── assets/
│   ├── images/
│   │   ├── profile/            # Place your personal profile photo here
│   │   ├── projects/           # Place your project screenshots/images here
│   │   └── certificates/       # Certificate images (12 included)
│   ├── icons/                  # Optional organization logos (NTI, GDG, Huawei, ITI)
│   └── cv/                     # Place your CV PDF file here
│
└── README.md                   # This documentation guide
```

---

## 2. How to Run the Website Locally

Because this website uses pure HTML5, CSS3, and Vanilla JavaScript, you do not need Node.js or any build step. Running it through a simple local server is recommended so browser features and relative paths behave exactly as they do online:

### Option A: Using VS Code Live Server (Easiest)
1. Open this folder in **Visual Studio Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` and choose **Open with Live Server**.

### Option B: Using Python (Built-in)
Open a terminal inside the project folder and run:

```bash
python -m http.server 5500
```

Then open your browser and go to: `http://localhost:5500`

---

## 3. How to Change Your Profile Image

1. Copy your photo (for example `nada.jpg`) into `assets/images/profile/`.
2. Open `js/config.js` and find `profile.imagePath`:
   ```js
   profile: {
     ...
     imagePath: "assets/images/profile/nada.jpg",
   }
   ```
3. Save the file and refresh the website. The Hero placeholder will automatically be replaced by your photo.

---

## 4. How to Add Project Images

1. Copy your project images into `assets/images/projects/` (for example `malaaz.jpg` and `enerwise.jpg`).
2. Open `js/config.js` and scroll to `projects`.
3. Update `imagePath` for each project:
   ```js
   imagePath: "assets/images/projects/malaaz.jpg",
   ```

---

## 5. How to Add Project Links & Descriptions

1. Open `js/config.js` and find the `projects` array.
2. For each of the two projects (`Malaaz` and `ENERWISE`), fill in:
   - `description.en` and `description.ar` (your English and Arabic project descriptions)
   - `projectUrl` (demo, report, or Power BI / live link)
   - `githubUrl` (your GitHub repository URL)

Example:
```js
projectUrl: "https://your-project-link.com",
githubUrl: "https://github.com/your-username/enerwise",
```

---

## 6. How to Add Certificate Images and Links

1. Copy your certificate images into `assets/images/certificates/` (e.g., `my-new-cert.jpg`).
2. Open `js/config.js` and scroll to the `certificates` array — add as many entries as you like.
3. Fill in each certificate's English and Arabic details, image path, and verification URL:
   ```js
   {
     id: 1,
     title: { en: "Supervised Machine Learning", ar: "التعلم الآلي الموجه" },
     organization: { en: "DeepLearning.AI", ar: "DeepLearning.AI" },
     date: { en: "2026", ar: "2026" },
     imagePath: "assets/images/certificates/cert-1.png",
     url: "https://coursera.org/verify/...",
   },
   ```
   > **Note:** Clicking a certificate (or **View Certificate**) opens its image in an on-page viewer. `url` is optional — when set, an extra **Verify** button links to it.
> Empty fields (dates, descriptions, links, CV, GitHub) are simply hidden on the site — no placeholder text is shown to visitors.

---

## 7. How to Update Skills

Skills are organized by category directly in `index.html` inside the `#skills` section (`Programming`, `Data Analysis`, `Data Visualization`, `Machine Learning`, `Big Data`, `Database`, and `Artificial Intelligence`).

To add a new skill to an existing category:
1. Open `index.html` and locate `<section id="skills">`.
2. Copy one `<li class="skill-pill">...</li>` inside the category's `<ul class="skill-pills">` list and update its short badge text and skill name.

---

## 8. How to Update Experience and Training

1. Open `js/config.js` and scroll to `experience` and `training`.
2. Update the `date`, `description` (`en` and `ar`), optional `logoPath` (inside `assets/icons/`), and `certificateUrl` for training programs (`Huawei AI Training`, `Huawei Big Data Training`, `ITI Data Analysis Training`).

---

## 9. How to Add Your CV Link & GitHub Profile

1. **CV File (Recommended):** Place your PDF inside `assets/cv/` (for example `assets/cv/Nada_Elmasry_CV.pdf`), then open `js/config.js` and set:
   ```js
   cvUrl: "assets/cv/Nada_Elmasry_CV.pdf",
   ```
   *(Or paste an external Google Drive / Dropbox PDF link.)*
2. **GitHub URL:** In `js/config.js` under `contact`, set:
   ```js
   githubUrl: "https://github.com/your-username",
   ```

---

## 10. How to Configure EmailJS (Contact Form)

The Contact Form is designed to deliver messages directly to **`nadaelmasry.4869@gmail.com`** using [EmailJS](https://www.emailjs.com/) (free tier available for static websites).

1. Create a free account at [https://www.emailjs.com/](https://www.emailjs.com/).
2. In the EmailJS dashboard, go to **Email Services** → **Add New Service**, connect your Gmail (`nadaelmasry.4869@gmail.com`), and copy the **Service ID**.
3. Go to **Email Templates** → **Create New Template**.
   - Set **To Email** to `nadaelmasry.4869@gmail.com` (or `{{to_email}}`).
   - Use these template variables in your email body/subject so they match the form:
     - `{{from_name}}`
     - `{{from_email}}`
     - `{{reply_to}}`
     - `{{subject}}`
     - `{{message}}`
   - Save and copy the **Template ID**.
4. Go to **Account** → **General** and copy your **Public Key**.
5. Open `js/config.js` and fill in the `emailjs` block:
   ```js
   emailjs: {
     serviceId: "your_service_id",
     templateId: "your_template_id",
     publicKey: "your_public_key",
     recipientEmail: "nadaelmasry.4869@gmail.com",
   },
   ```
   > **Security Note:** EmailJS Public Keys are safe for client-side use. Never put private API keys or passwords inside front-end JavaScript files.

---

## 11. How to Add the Google Form URL (Reviews & Feedback)

1. Create your feedback form on [Google Forms](https://forms.google.com/) (for example with a 1–5 Linear Scale rating question and a Paragraph feedback question).
2. Click **Send** → **Link** tab, copy the published form URL, and paste it into `js/config.js`:
   ```js
   feedback: {
     googleFormUrl: "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform",
     googleFormEntryIds: {
       rating: "",   // Optional: e.g. "entry.123456789"
       message: "",  // Optional: e.g. "entry.987654321"
     },
   },
   ```
3. *(Optional)* To pre-fill visitors' star rating and feedback message automatically when the Google Form opens, use Google Forms' **Get pre-filled link** feature to inspect the `entry.XXXXXXXXX` parameter names and paste them into `googleFormEntryIds`.

---

## 12. How to Change Website Content & Translations

- **Text in English & Arabic:** Edit `js/translations.js`. Every heading, paragraph, button, placeholder, and alert message has matching `en` and `ar` entries.
- **Enabling Optional Sections:** In `js/config.js`, `sections.showAchievements` and `sections.showTestimonials` are `false` by default and can be enabled later when you are ready to add real content.

---

## 13. How to Deploy the Website

Because this is a static site (HTML/CSS/JS), you can host it for free on any of these platforms:

### Option 1: GitHub Pages
1. Push this project folder to a GitHub repository.
2. Go to **Settings** → **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.

### Option 2: Netlify or Vercel
1. Create a free account on [Netlify](https://www.netlify.com/) or [Vercel](https://vercel.com/).
2. Drag and drop your project folder (or connect your GitHub repository).
3. Leave the build command empty and set the publish directory to `.` (root).
4. Your site will be live with HTTPS automatically.

---

## 14. Contact Form & Feedback Without EmailJS / Google Form

Until EmailJS or a Google Form is configured, **Send Message** and **Submit Feedback** open the visitor's email app with the message (and star rating) already filled in and addressed to the portfolio email. Once you add the EmailJS keys or the Google Form URL, they switch to those automatically.
