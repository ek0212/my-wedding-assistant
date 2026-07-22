# 05 - Draft Vendor Reply

Simulated session. Fictional data.

## User Prompt

```text
Draft a reply to Harbor Loft based on the current task tracker.
```

## Agent Reads

- `.agents/skills/draft-wedding-message/SKILL.md`
- `wiki/planning/todo.md`
- `wiki/vendors/vendors.md`
- `wiki/decisions/decisions.md`

## Draft

```text
Subject: Re: June 14 wedding details and open questions

Hi Lena,

Thank you. We are currently planning around 105-115 guests.

Our preferred ceremony time is 5:00 PM, pending final photographer timeline
confirmation. We are still deciding whether to use house sound or bring an
outside DJ, and we will send the DJ insurance and equipment details if we go
that route.

Could you also confirm whether the ceremony-to-dinner chair flip is still
available if our final count stays under 120?

Best,
Mina and Theo
```

## Files Changed

- None by default. Drafting does not send.

## Optional Follow-Up

If the user approves the draft, the agent can update `wiki/planning/todo.md` to
mark the reply as sent. Sending still requires explicit user approval.

## Why This Matters

The agent drafts from current repo state and respects approval boundaries.
