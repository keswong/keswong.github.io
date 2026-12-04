# AI4CoDev Team — Excel website editor

1. Open `AI4CoDev_Team_Content_Template.xlsx` and edit your content.
2. In **Settings**, set `Show People Page` to `Yes` or `No`. When `No`, the People navigation links are hidden and `people.html` redirects to Home (the HTML file still exists in the repository).
3. In **Projects**, use a unique `Project ID` for each project, e.g. `cps` or `teacher-competency`.
4. In **ProjectMap**, add one row per skill/feature. `Project ID` associates it with a project; `Node ID` must be unique within the project; `Parent ID` points to its predecessor/parent node (leave blank for a starting node). Set `Order`, `Stage`, `Status`, `Description`, and `Visible`. Multiple children can share the same Parent ID to make branching pathways.
5. Save and close Excel; double-click `Update_Website.bat`.
6. Open `index.html` and `projects.html` locally to preview. Select a project to load its interactive map in an embedded frame.
7. Upload changed website files to GitHub when ready. Do not upload your Excel workbook if you want to keep it private.

The workbook's `PageText` sheet manages fixed page text; `Home` manages the homepage hero and triangle. Avoid changing `Key` or `Page` columns. The update script only changes `assets/js/site-data.js`. No Google account or external API is needed.


## About page: Team Lead and Researchers
Edit the `AboutTeam` worksheet to control the Team Lead section, clickable profile pop-up, photograph URL, biography, research interests, and Researchers invitation. Set `Display / Show Team Lead` or `Display / Show Researchers` to `No` to hide a section. Save Excel and run `Update_Website.bat`. Use a publicly accessible HTTPS image URL for the team lead photograph; otherwise a neutral silhouette is shown.

## Copyright footer
In Settings, edit the Value for `footer_copyright` (cell B4). Use `{year}` for the automatically updated current year. Save and close Excel, run `Update_Website.bat`, and refresh the website. The setting applies to all pages with a copyright footer.

### Publication project tags
In Publications, enter the matching Projects worksheet `Project ID` in column H. For multiple projects, separate IDs with semicolons (e.g. `cps; teacher-competency`). Leave blank for unassigned papers. The publication list groups by year, newest first; Order breaks ties. Project names and Accent Colour / Secondary Colour are inherited automatically. Run Update_Website.bat after editing Excel.

## Publication project tags and short labels

Use `PublicationTags` to define the publication filter and tag labels independently of the featured `Projects` sheet. Each row has `Project ID`, `Short Label`, `Accent Colour`, and `Secondary Colour`. Existing featured IDs are `cps` and `teacher-competency`; change their short labels freely without changing their IDs or full project titles. For a non-featured project, add a unique ID and short label here, then enter that ID in `Publications` → `Project ID`. No entry in `Projects` is needed. Multiple IDs can be separated by commas or semicolons. Colours are optional (featured project colours or default teal are used if blank). Unregistered IDs display as literal labels. `Map ID` still controls research strand filters on featured project pages. Run `Update_Website.bat` after spreadsheet edits.
