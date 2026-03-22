# lighthouse

Lighthouse makes it easy to find a time that works for everyone. A better whentomeet and carb fit

## Keywords

- **Owner** — the person who created the event. Has full control over it.
- **Co-owner** — someone the owner has trusted with the same control. Can do everything the owner can, except delete the event.
- **Lighthouse link** — a secret link that proves you're an owner. Keep it safe — whoever has it has owner access.
- **Share link** — the public link you send to participants so they can fill in their availability.
- **Proposed time** — a meeting time anyone can put forward. It's just a suggestion until an owner confirms it.
- **Confirmation** — when an owner picks a proposed time and locks it in as the final meeting time.
- **Deadline** — after this date, no more availability submissions are accepted. Defaults to 30 days after the event is created.
- **Meeting block** — a time window you drag across the grid to see which slot fits the most people.
- **Slot** — a single time block in the grid (e.g. 30 minutes).
- **Heatmap** — the color on the grid showing how many people are free at each slot. Darker = more people available.

## Features

### Lighthouse link
- [ ] A secret lighthouse link is generated when the event is created — separate from the share link
- [ ] The lighthouse link is hidden by default, revealed behind a button
- [ ] The lighthouse link can be protected with an optional password
- [ ] Owner is asked for their email on creation — the lighthouse link is sent there straight away
- [ ] A warning appears if the owner tries to leave before their email is confirmed
- [ ] Co-owners are added by entering their email — they each get their own lighthouse link

### Access and recovery
- [ ] Owners and co-owners get to their lighthouse link via email
- [ ] Lost your link? Request it be resent — verified with a one-time code sent to your email
- [ ] Lost access to your email? Access is gone permanently. No exceptions.
- [ ] Emails are deleted from the server when the event is deleted

### Ownership
- [ ] Anyone can propose a time — only owners can confirm one
- [ ] Owners can't remove someone else's availability submission
- [ ] All owners get an email when a meeting is confirmed, no matter who confirmed it

### Proposed times and confirmation
- [ ] Anyone can propose a meeting time — it sits as a suggestion until acted on
- [ ] Multiple proposed times can be open at once
- [ ] When an owner confirms one, the rest are removed
- [ ] Once confirmed, the meeting is final — no more proposals accepted

### Availability filling
- [ ] Enter your name to get started
- [ ] Optionally set a password to protect your submission
- [ ] Click and drag to paint in when you're free
- [ ] Your selections are saved — refreshing the page won't lose them
- [ ] You can edit and resubmit as many times as you like
- [ ] Once the deadline passes, submissions are closed

### Timezone handling
- [ ] Your timezone is detected automatically
- [ ] Times are stored in UTC and shown in each person's local timezone

### Results
- [ ] Heatmap shows how many people are free at each slot
- [ ] Hover or tap a slot to see exactly who's free
- [ ] See at a glance who has and hasn't responded yet
- [ ] Results update live every 5 seconds
- [ ] Best slots ranked by overlap, with a full breakdown of who's in and who's out

### Meeting block
- [ ] Choose a duration (30min, 1hr, 1.5hr, 2hr, or custom)
- [ ] Drag the block across the grid to find the window that fits the most people

### After confirming
- [ ] A .ics calendar file is generated for easy sharing
- [ ] A Discord-ready timestamp is generated with a copy button
- [ ] All owners get an email notification

### Event expiry and deletion
- [ ] Events expire after the deadline — defaulting to 30 days from creation
- [ ] Expired events are read-only
- [ ] The owner can delete the event at any time — all data is permanently removed

### Mobile
- [ ] One day at a time, with swipe navigation and arrow button fallback
- [ ] Tap to select a slot, drag to paint multiple
- [ ] A dot on the day tab shows when you have slots selected
- [ ] Tap any slot to see who picked it
