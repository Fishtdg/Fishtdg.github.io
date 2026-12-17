PORTFOLIO WEBSITE

See it      Double-click index.html.
Edit text   Open content.js in any text editor. All names, projects, skills
            and both languages are there, with instructions at the top.
Discs       The "discs" list at the top of content.js: order, colours, and
            which pages exist. Delete a block to remove a disc.
Colours     Background and text colours: first lines of style.css.
Diagrams    diagrams.js holds the network drawings, with instructions on top.
Cursor      The "cursor" line in content.js: its size, or 0 to turn it off.
Pictures    Everything in img/. To change the picture on a disc, replace
            img/disc-<page>.webp with a square image (about 760 x 760,
            transparent outside the printed ring) of the same name.
            IMPORTANT: most pictures also have a smaller .avif copy next to
            the .webp (same name), and visitors see the .avif. When you
            replace a .webp, delete its .avif too (or replace it as well):
            the site then simply uses the .webp.
Photos      The "photos" list in content.js. Each photo is in photos/small and
            photos/large under the same name (plus an optional .avif copy,
            as above).
Fonts       In fonts/, served by the site itself (no Google request).
Tab title   The <title> line in index.html.
Add a CV    Put the PDF in this folder and write its file name on the "cv"
            line of content.js. The button then appears by itself.
Speed       sw.js keeps pictures and fonts on a returning visitor's device,
            so their next visit is instant. After you replace a picture, a
            returning visitor sees the new one from the visit after.
            backup/ holds a zip of the site as it was before the speed work.
Go online   Upload the whole folder to any static host
            (GitHub Pages, Netlify, Cloudflare Pages). Nothing to install.

Using this for someone else? Replace everything in content.js, the <title>
line in index.html, and you are done. If the page goes blank after an edit,
a comma or a quote is missing in content.js.
