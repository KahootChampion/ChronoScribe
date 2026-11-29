# ChronoScribe
ChronoScribe is a lightweight task scheduling tool that converts time estimates into an organized daily schedule. Provide a list of tasks with their estimated durations, and ChronoScribe calculates sequential start and end times for each task.  Built as a learning project to explore regular expressions, and Chrome extension development.

## Input Format

ChronoScribe expects each task to be provided on a separate line, following this format:

`<Task description> - <number> <time unit>`

The time estimate must appear at the end of each line and be separated from the task description by a hyphen (`-`).

**Supported time units:**
- `minute`, `minutes`
- `min`, `mins`
- `hour`, `hours`
- `hr`, `hrs`

**Examples:**
```text
Review pull requests - 30 minutes
Fix authentication bug - 1 hour
Write unit tests - 45 mins
Update documentation - 2 hrs
Prepare presentation - 1.5 hours
