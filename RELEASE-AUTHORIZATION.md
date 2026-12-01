# Separate official release authorization

Current state: publishing disabled; downloads coming soon; automatic updates disabled.

The connected Quantum account service is required before official publication. Its server must verify the current session, active OWNER role, approved device proof and current password. Approval must bind the exact version, repository and SHA-256 hashes and expire within three minutes. GitHub credentials stay server-side.

An eventual explicit Owner approval must enumerate all five actions:
1. Upload the exact official installer.
2. Publish the GitHub stable release.
3. Activate the website download control.
4. Activate the verified signed launcher update feed.
5. Publish the official release announcement.

The public website currently enforces a closed release state at its server. A GitHub release alone cannot activate downloads there. Activation requires a separately reviewed website change after Owner approval. Keep release-policy.json false and the production template outside .github/workflows until that review.

The existing draft and its existing private assets are preserved. Do not publish, replace, delete, or reupload them as part of website deployment. Preparing a draft is not authorization to execute any of the five public actions.
