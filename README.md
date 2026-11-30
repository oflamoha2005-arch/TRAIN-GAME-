# Railway Puzzle Maker

A portable, English-language train track puzzle book maker. No installation, server, account, or internet access is required.

## Use

1. Open `web/index.html` in a modern browser.
2. Set the title, author, an independent count for Easy (6×6), Medium (7×7), Hard (8×8), and Expert (9×9), optional seed, and one or two puzzles per page. Set a level to 0 to omit it; choose 1–1000 puzzles total.
3. Choose one of 24 opening-page templates. Include or remove the welcome, rules, worked example, and answer pages. Choose 4, 5, or 6 solutions per answer page independently of the puzzle page layout.
4. Optionally upload one background for the opening page and one for the rest of the book. Adjust each image's opacity. All pages have a white base.
5. Click **Generate puzzles**, browse the preview, then **Create book / Save PDF**. In the print dialog choose **Save as PDF**, Letter paper, and enable background graphics.

Each selected difficulty gets its own section page. Generation uses a seeded random route and checks each puzzle for a unique solution. The seed lets you reproduce a book. Large books may take longer to generate and print; browser print performance depends on your computer.

Share the `web` folder to give the tool to someone else. Uploaded images stay in the browser session and are never sent to a server.




