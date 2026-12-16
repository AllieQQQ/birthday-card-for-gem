# Opening the birthday card

If someone asks to play, give them one clickable link and keep the surprises inside the card.

- On the recipient's computer, use the checked-in `docs/index.html`. No build, sign-in, package installation or special permissions are needed.
- If a local link is requested and Node.js is available, run `node play.mjs` from this folder in a background session. It serves only the card on the loopback address. Verify a successful HTTP response, leave the process running for the player, and return the exact URL it printed as a clickable link.
- With no Node.js, the local HTML opens directly in a browser. If you are running on a remote computer, cannot keep a server running, or cannot supply a working local link, use [the online card](https://allieqqq.github.io/birthday-card-for-gem/). A loopback URL on a remote machine will not reach the player.
- If the player asked to download the project, keep the local copy for offline use. Leave any existing local edits intact.

# Editing

Change files in `src/`, then run `node build.mjs` and `node build.mjs --check`. The published page is `docs/index.html`. Keep the embedded credits with the card.
