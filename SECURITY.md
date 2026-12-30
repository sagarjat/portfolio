# Portfolio security and recovery

## Contact privacy

The site prepares a draft in the visitor’s mail app only after a click. It has no mailbox credentials, mail server, contact database or automatic submission endpoint. Draft text stays in the browser until the visitor opens the draft. Avoid entering credentials, customer data or access keys.

A tagged Gmail address allows filtering by recipient. The click and encoding reduce opportunistic address scraping. They cannot hide the recipient from someone who controls a browser or reads the code. For a confidential recipient, replace direct email with a server-side relay with rate limits and bot verification. Never put mail credentials in a client bundle.

## Checks before publishing

- Run `npm ci`, `npm audit`, `npm run build` and `npx playwright test`. Review the source and generated changes together. Commit only intended files.
- The production build adds a content security policy and integrity hashes for the main script and stylesheet. GitHub Pages must serve them unchanged. Someone able to replace the HTML can change these protections.
- Keep HTTPS enforcement, secret scanning, push protection, dependency alerts and the rules blocking force pushes and deletion on main enabled. Review Dependabot pull requests before merging and rebuild the site after dependency changes.
- Secure the GitHub and email accounts with passkeys or two-factor authentication. Keep recovery codes offline. Review access periodically.

## If a change looks unauthorized

1. From a trusted device, secure the account and recovery email. Review GitHub sessions, tokens, OAuth applications, deploy keys and collaborators. Revoke unfamiliar access and check the [security log](https://github.com/settings/security-log).
2. If the site is directing visitors to suspicious links or collecting data, unpublish it in [Pages settings](https://github.com/sagarjat/portfolio/settings/pages). Record the suspicious commit, deployment time and affected pages.
3. Inspect the changes against a trusted offline backup, including dependencies and the generated HTML. Rotate exposed credentials at the issuer. Check the contact recipient and verify that Pages still uses main and /docs.
4. Revert unauthorized changes in a new commit. Rebuild from reviewed source in a clean environment and run the checks above. Publish the corrected files and verify the live site, assets and contact flow. Notify affected visitors if their information was at risk.
