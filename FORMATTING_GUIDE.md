# Formatting Excel text

Type formatting tags directly into text cells, for example `We <b>DETERMINE</b> how support can be provided.`

Supported tags: `<b>`, `<strong>`, `<i>`, `<em>`, `<u>`, `<br>` and `<br/>`. Close paired tags and nest them properly. Other tags and attributes are not interpreted as HTML.

Supported in homepage text, PageText, collection card titles/descriptions, and profile dialog text. Diagram labels, URLs, email addresses, settings and project-map labels remain plain text. Save and close Excel, run Update_Website.bat, and refresh.

Brand colours: `<stakeholder>researchers, practitioners, and learners</stakeholder>` and `<gold>AI4CoDev</gold>`. On dark hero backgrounds these match the diagram exactly; on light backgrounds darker variants improve readability. Nest with `<b>` for bold colour text.

Email links: `<url href="mailto:kester.wong@nie.edu.sg">kester.wong@nie.edu.sg</url>` opens the visitor’s email application without an external-link arrow.
