# NOTES — why this line

**Line:** `Your session has expired, please log in again. So has the password you were about to reset it with.`

- **Timing:** the notice lands at the exact moment the user is locked out. The punchline attacks the very next step the user was about to take (resetting the password), so it reads as the system talking back at the worst possible second.
- **Originality:** the obvious directions ("clear your cookies", "browsers am I right", "have you tried turning it off") are all taken. This one instead implies the session and the password died together, which is a fresher angle and stays true to the source notice, word for word.
- **Economy:** 99 characters, one added sentence, zero setup. The second sentence only works because the first is quoted verbatim, so no words are wasted re-explaining the joke.

Deterministic, dependency-free, Node 22. Writes the same line to stdout and to `line.txt` (root) and `output/line.txt` (mode 0644).
