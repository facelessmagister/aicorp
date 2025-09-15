---
description: Use this workflow to commit and pusch changes to the CURRENT github  branch. 
auto_execution_mode: 1
---

# GitHub: Commit Changes on Current Branch

## Description
When you’re already on the correct branch, use this workflow to stage, commit, and push changes.

1. Ask the user for a commit message describing the changes.
2. Stage the desired files (or all files):
   - `git add .`
3. Commit the changes:
   - `git commit -m "<commit message>"`
4. Push the current branch:
   - `git push origin HEAD`
   > `git push` requires the remote (`origin`) and the branch name:contentReference[oaicite:5]{index=5}; using `HEAD` pushes whatever branch you’re currently on.
5. Confirm that the push succeeded and summarize the commit.
