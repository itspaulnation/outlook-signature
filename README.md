# Outlook signature

A small Outlook add-in that puts an email signature into new messages, replies and forwards by itself. It works in Outlook on the web, Windows, Mac and phones.

- `signature.js`: the signature and the code that inserts it. Change the wording at the top.
- `addin.html`: the page Outlook loads in the background.
- `manifest.xml`: the file you install in Outlook. It only points at the files here, so changing the signature doesn't mean installing it again.
- `index.html`: how to install it, and what to do if Outlook doesn't start it by itself.
