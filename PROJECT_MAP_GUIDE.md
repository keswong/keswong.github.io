# Editing the three maps in Excel

Open `AI4CoDev_Team_Content_Template.xlsx` and save changes before double-clicking `Update_Website.bat`.

- **Projects:** Each project has a unique `Project ID`. Edit `Accent Colour` and `Secondary Colour` using six-digit HEX colours, e.g. `#167C80` and `#E8F5F2`. These control the project's map styling.
- **ProjectMaps:** Each row defines one independent map within a project. `Project ID` links to Projects; `Map ID` must be unique within that project. Edit `Map Title`, `Description`, `Order` and `Visible`.
- **ProjectMap:** Each row is a selectable node. `Project ID` and `Map ID` identify the containing map. `Node ID` must be unique within that map. Leave `Parent ID` blank for a root node; to create a branch, enter another node's `Node ID` as the `Parent ID`. Multiple rows may use the same parent to create parallel branches. Edit `Title`, `Description`, `Stage`, `Status`, `Order` and `Visible`.

**Example:** For CPS → Adaptiveness, the root node is `cps-adapt`; both `cps-generic` and `cps-subject` use `cps-adapt` as their Parent ID, so they branch separately.

The Projects page opens with no selected project. Click **Explore skill map** on a project card to load its details in the embedded frame. You may add, remove, reorder or hide maps using Excel. Keep Node IDs unique and avoid circular parent relationships. The Excel file stays local; upload only updated website files to GitHub.

### Research Outputs filters
In Publications, set Map ID to the matching ProjectMaps Map ID (e.g. adaptiveness or automation). Separate multiple IDs with commas. Blank IDs appear in All only.
