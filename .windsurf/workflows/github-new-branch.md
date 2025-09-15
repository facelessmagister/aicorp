---
description: Use this flow to create a new github branch. This workflow creates a new branch from the current branch, stages changes, commits them with a user-provided message, and pushes to GitHub.  Use it when a project is already connected to a repository.
auto_execution_mode: 1
---

# GitHub: Commit Changes on a New Branch

## Description
This workflow creates a new branch from the current branch, stages changes, commits them with a user-provided message, and pushes to GitHub.  Use it when a project is already connected to a repository.

1. Ask the user for the new branch name and a short commit message.
2. Create and switch to the new branch:
   - `git checkout -b <branch-name>`
3. Stage all modified and new files:
   - `git add .`
4. Commit the changes:
   - `git commit -m "<commit message>"`
5. Push the branch to the remote using the upstream flag (GitHub docs explain that `git push` requires remote and branch names:contentReference[oaicite:4]{index=4}):
   - `git push -u origin <branch-name>`
6. Optionally suggest opening a Pull Request via the GitHub CLI:
   - `gh pr create --fill`
7. Summarize what was committed and return the URL of the branch.
