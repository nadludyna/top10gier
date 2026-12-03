# How an agent works on TOP 10 GIER

The page is finished and kept as it is: changes are small fixes.

- **Decisions.** Read `docs/DECISIONS.md` before changing what it covers. A new decision is a few
  lines there in the PR, under a dated heading, and the PR's review is its approval; rewriting or
  removing a recorded one is asked first.
- **A bug fails first.** A headless-browser check that shows it, then the fix, then the same check
  passing.
- **No excuse comments.** A comment says why, never excuses a workaround.
- **Shared kit.** The README layout, repo settings, topics, description and social preview
  follow the profile repo, [nadludyna/nadludyna](https://github.com/nadludyna/nadludyna); read its `AGENTS.md` before
  changing any of them.

## Shared with every nadludyna project

Word for word the rules in the profile's [AGENTS.md](https://github.com/nadludyna/nadludyna/blob/main/AGENTS.md) ("Working in this repo"): change them there and here together.

- **Ask about forks, not steps.** A clear task is done and shown, not announced. Ask only where there is a real choice (what to build, a design direction, a name for something new: a project, a feature, a mode) or before anything hard to undo (deleting, publishing, a release): once, with a recommendation. Rewording a label that is already there, so that it fits, is not a fork: do it and say so in the summary.
- **The agent merges its own work.** Work goes through a pull request; once its checks are green and the diff, read again, does what was asked, the agent squash-merges it. Green CI shows nothing broke, not that the right thing was done: that re-read is the agent's job. Talk about the change in plain words, not by PR number.
