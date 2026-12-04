# Researcher profiles — Excel control

1. Open `AI4CoDev_Team_Content_Template.xlsx` → **AboutTeam**.
2. Find `Display | Researchers Mode`. Enter **OFF** to show the “Interested in joining the team?” invitation or **ON** to show researcher cards.
3. Keep `Display | Show Researchers` set to **Yes**. Setting this to No hides the entire Researchers section.
4. In **ResearcherProfiles**, add one row per researcher. Set **Visible = Yes** for cards you want to display.
5. Columns: Name, Role, Photo Path (local), Research Focus (short tag), Biography (pop-up), Email, Profile Link, Order, Visible.
6. Photo Path (local) accepts a public https image URL, or a relative path such as `assets/images/researcher.jpg`. Place local images in that folder before publishing.
7. Save and close Excel, then double-click `Update_Website.bat`. Refresh `about.html`.

**OFF** is the initial setting. No real researcher details are published by default; the example researcher row is marked Visible = No.
