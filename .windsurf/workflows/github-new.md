---
description: use this workflow to initialise a NEW github repository. it initializes a new local Git repository, creates a remote repository on GitHub (using the GitHub CLI), and pushes the first commit to the main branch
auto_execution_mode: 1
---

# GitHub: Initialize Repo and First Commit

## Description
This workflow initializes a new local Git repository, creates a remote repository on GitHub (using the GitHub CLI), and pushes the first commit to the main branch.  It assumes you have Git and GitHub CLI installed and you’re authenticated with GitHub.

1. Ask the user for the repository name and whether it should be public or private.
2. Initialize git if it hasn’t been run yet:
   - `git init`
3. Stage all files and commit with an initial message (prompt the user for the message):
   - `git add .`
   - `git commit -m "<initial commit message>"`
4. Create the remote repository with the GitHub CLI (adjust flags for private repos):
   - `gh repo create <repo-name> --public --source=. --remote=origin`
5. Verify that the remote has been added by running `git remote -v`.  If not, add it:
   - `git remote add origin https://github.com/<your-username>/<repo-name>.git`
6. Rename the local branch to `main` (if necessary) and push the commit to GitHub:
   - `git branch -M main`
   - `git push -u origin main`
7. Summarize the actions taken and confirm that the repository is accessible at `https://github.com/<user>/<repo-name>`.

Note: The GitHub docs note that git push takes two arguments—remote and branch
docs.github.com
—so specifying git push origin main is required for the first push.