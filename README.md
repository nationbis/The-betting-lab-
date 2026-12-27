# The Betting Lab — Personal Game Day Command Center

A premium black-and-gold Next.js prototype for a personalized multi-sport workspace.

## Included
- Personal game board with focus, grid, and list layouts
- Sport filters: NFL, NBA, MLB, NHL, NCAA Football, NCAA Basketball, Soccer
- Add custom matchups and build a personal game-day lineup
- Streaming-provider preference selector and provider handoff placeholder
- Manual bet/selection tracker with open/won/lost states
- Local browser persistence for workspace settings, selected games, and tracked selections
- Responsive desktop and mobile navigation

## Run locally
1. Install Node.js 20+
2. Run `npm install`
3. Run `npm run dev`
4. Open http://localhost:3000

## Important implementation boundaries
This is a functional front-end prototype. Game cards are illustrative starter entries, not live fixtures or scores. Live schedules, scores, player stats, odds, identity, cloud sync, billing, and verified provider deep-links require selected vendors and credentials. The provider control currently saves the member's preference and demonstrates the handoff flow; it does not claim to launch a specific game stream. The Betting Lab does not host streams, accept wagers, or handle deposits.
