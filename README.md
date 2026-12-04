# AI4CoDev Team website

Static multi-page website for GitHub Pages. **Use `EXCEL_WEBSITE_SETUP.md` for Excel-based updates.**

Edit `AI4CoDev_Team_Content_Template.xlsx`, save and close it, then double-click `Update_Website.bat` on Windows. This generates `assets/js/site-data.js`, which updates the website when you refresh the page. No Google Sheets connection or Python packages are required (Python itself is required).

To publish, upload the website HTML files and `assets` folder to the root of a GitHub Pages repository. Keep the Excel file and update scripts on your computer if you do not want them publicly downloadable.

## Motion layer
This site uses GSAP, ScrollTrigger, SplitText and Lenis (self-hosted in `assets/vendor`). Effects live in `assets/js/motion.js` and `assets/css/motion.css`; they switch off automatically for visitors who prefer reduced motion. See `THIRD_PARTY_AND_IMAGE_CREDITS.md`.
