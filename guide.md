# pqx

Most advanced, yet likable.

Draft UX principles

## [The affordance cycle](https://pqx.design/#the-affordance-cycle)

[Intuitive design makes sense at a glance.](https://pqx.design/#representation) [It sparks curiosity and reveals what’s possible.](https://pqx.design/#affordances) [Users understand what an action will do](https://pqx.design/#action) [and commit with confidence.](https://pqx.design/#command) [Each change](https://pqx.design/#event) [is easy to follow.](https://pqx.design/#transition) [Users see the result](https://pqx.design/#representation) [and discover what they can do next.](https://pqx.design/#affordances)

[Try the print order](https://pqx.design/)

### [Representation](https://pqx.design/#representation)

My draft order lists eight art prints at €50 each. The total is €400.

### [Affordances](https://pqx.design/#affordances)

An affordance is the availability of an action. I can change the quantity or send the order to print.

I point at the row or press Tab to reach the 8. On my phone I tap the row or zoom in. A + appears above the 8 and a − below it.

### [Action](https://pqx.design/#action)

**Make experimentation safe.** Users should know before they act that they can undo a change. Warn them before they do anything destructive or irreversible.

I press + three times. The quantity goes from 8 to 11 and the total rises to €550. I now need Mira’s approval to print. She hasn’t received a request yet.

### [Command](https://pqx.design/#command)

When I stop pressing +, the app sends one `ChangeQuantity` command for eleven prints. Three dots beside the number show that the app is saving.

To ask Mira, I have to choose “Request approval”. That sends a separate command.

### [Event](https://pqx.design/#event)

The server checks the command and accepts the change. The `QuantityChanged` event is the primary record of that decision.

### [Transition](https://pqx.design/#transition)

Keep everything else in place so users can follow what happened, even when someone else acted.

The dots turn into a checkmark. My draft now shows eleven prints for €550. I can ask Mira for approval, change the quantity again or undo my edit.

That puts me back at step one. If I choose Undo, the cycle runs again. The server records a second change, from eleven prints back to eight. Both events stay in the history.

**[Principles](https://pqx.design/#principles)**

[1 Representation](https://pqx.design/#principles-representation) · [2 Affordances](https://pqx.design/#principles-affordances) · [3 Action](https://pqx.design/#principles-action) · [4 Command](https://pqx.design/#principles-command) · [5 Event](https://pqx.design/#principles-event) · [6 Transition](https://pqx.design/#principles-transition) · [Collaboration](https://pqx.design/#collaboration) · [Foundations](https://pqx.design/#foundations) · [Some words on CRUD](https://pqx.design/#crud)

## [Representation](https://pqx.design/#principles-representation)

### [Skip the ceremony](https://pqx.design/#skip-the-ceremony)

Let people get straight to what they came to do. Ask only for what they need to take the next step.

> [I came here to draw](https://pqx.design/#before-canvas)
>
> **[Before](https://pqx.design/#before-canvas)** I have to get past three questions before I can draw a line.
>
> **[After](https://pqx.design/#after-canvas)** Give me the canvas. Ask about a team when I invite someone.

### [No edit mode](https://pqx.design/#no-edit-mode)

Show the work as people want to read it. Let them act on it right there.

- Give the content its natural structure. Leave out empty fields and placeholders.
- Offer each action where it makes sense. Keep the rest readable while someone acts.

> [Read an order](https://pqx.design/#before-actions)
>
> **[Before](https://pqx.design/#before-actions)** I have to piece the order together from a list of labels and values.
>
> **[After](https://pqx.design/#after-actions)** Show the order first. Let me discover the quantity controls on the row and “Send to print” at the total.

Point at the artwork, then at the total. On a phone, tap each one. With a keyboard, Tab from the quantity to “Send to print”. [Try it](https://pqx.design/#try-quantity-1)

### [Show what belongs together](https://pqx.design/#show-what-belongs-together)

Let people see at a glance what belongs together and what matters most.

- Put related things close together. Leave more space between groups than within them.
- Align items at the same level. Indent what belongs underneath.
- Give the work more space and emphasis than the controls around it.

> [The recipe title belongs with the ingredients](https://pqx.design/#before-align)
>
> **[Before](https://pqx.design/#before-align)** “Lemon cake” sits closer to the app name than to the ingredients. “Print” stands out most.
>
> **[After](https://pqx.design/#after-align)** Move the title closer to the ingredients. Give the recipe more space than the toolbar.

## [Affordances](https://pqx.design/#principles-affordances)

### [Read first. Invite experimentation.](https://pqx.design/#read-first-invite-experimentation)

Invite people to explore. Reveal the actions they can take as they show interest.

- Make the whole area respond. Don’t make people hunt for a control they can’t see yet.
- Respond to a pointer or keyboard focus. On touch screens, let people tap or zoom in to discover actions.
- Let people look around without committing to anything. Keep the layout still as actions appear.
- In an API, return the available actions with the current state. Say what each one requires and what it will do.

> [Discover the quantity controls](https://pqx.design/#before-reach)
>
> **[Before](https://pqx.design/#before-reach)** Point at the artwork or tap it. Nothing happens. You have to aim right at the 8 to find the +.
>
> **[After](https://pqx.design/#after-reach)** Point anywhere in the row or tap it. The + and − appear without moving the 8.

[Try it](https://pqx.design/#try-quantity-1)

### [Show the current state](https://pqx.design/#show-the-current-state)

Show which state applies right now. Let people discover how to switch.

- With three states, the difference is obvious. Make it just as clear with two.
- A toggle shows the current choice. A command names the action.
- Switch in one click when switching back is just as easy. Otherwise, explain the consequences before asking for confirmation.

> [Is this the current setting or the next one?](https://pqx.design/#before-toggle)
>
> **[Before](https://pqx.design/#before-toggle)** Does “Dark” mean it’s dark now, or will a click switch to dark?
>
> **[After](https://pqx.design/#after-toggle)** Switch between Auto, Light and Dark. The label always shows the current choice. Try it with just two choices, too.

## [Action](https://pqx.design/#principles-action)

### [Just edit it](https://pqx.design/#just-edit-it)

Let people start an edit right where they read. Ask for more only as the action requires it.

1. Let people type directly into text. A number may need a field with a unit.
2. Ask for missing information beside the edit. Explain errors where people can fix them.
3. If the action needs more room, open a panel or dialog and keep the work visible. Use a separate page only when the task needs the whole space.

> [Fit the controls around the content](https://pqx.design/#before-edit)
>
> **[Before](https://pqx.design/#before-edit)** The + takes up space to the right of the 10. When it disappears, the gap stays.
>
> **[After](https://pqx.design/#after-edit)** Line up the 10 with the total first. Then put + above the number and − below it. The number stays put.

[Try it](https://pqx.design/#try-quantity-2)

### [Show how far a change reaches](https://pqx.design/#show-how-far-a-change-reaches)

Before people commit, show what their action affects.

- If the action can affect a whole group, let people narrow its scope.
- Show which parts succeed or fail together and which can proceed independently.
- Check the facts the decision depends on when the command arrives. In event sourcing, [dynamic consistency boundaries](https://dcb.events/) let a decision span several entities.

> [One meeting or the whole series](https://pqx.design/#before-scope)
>
> **[Before](https://pqx.design/#before-scope)** I moved the meeting on 14 May to 11:00. Will “Save” move the other two as well?
>
> **[After](https://pqx.design/#after-scope)** Let me choose between 14 May and all three meetings. Show me which times will change before I confirm.

### [Make actions reversible](https://pqx.design/#make-actions-reversible)

Let people experiment with confidence. If an action takes effect immediately, make it easy to undo.

- Make it clear up front how to go back. Warn people before they do something destructive or irreversible.
- Distinguish cancelling an action, archiving something and deleting it.
- Undo only the intended action. Preserve later contributions.

> [Undo a quantity change](https://pqx.design/#before-undo)
>
> **[Before](https://pqx.design/#before-undo)** I added three prints by mistake. Now I have to remember the old quantity and type it in again.
>
> **[After](https://pqx.design/#after-undo)** Undo puts the eight back. The server records the change and its reversal.

[Try it](https://pqx.design/#try-undo-2)

## [Command](https://pqx.design/#principles-command)

### [Keep confirmations subtle](https://pqx.design/#subtle-confirmations)

Ask for as little confirmation as the consequences allow.

- A reversible action can take effect immediately. Make that clear before people act.
- Pressing Enter can be enough to confirm an edit. Tapping elsewhere only moves focus.
- If the consequences call for an explicit decision, name the action and what it affects.

> [Saving the quantity and sending the order](https://pqx.design/#before-commit)
>
> **[Before](https://pqx.design/#before-commit)** I press + twice. Do I have to send the order to print to save the quantity?
>
> **[After](https://pqx.design/#after-commit)** The app saves the quantity once, after the second click. The check confirms the new quantity. “Send to print” starts the print job.

[Try it](https://pqx.design/#try-quantity-2)

### [Name the action](https://pqx.design/#name-the-action)

Use a direct verb for what the user wants to do. When another system already made the decision, use `Observe` to report it.

## [Event](https://pqx.design/#principles-event)

### [Record the decision](https://pqx.design/#record-the-decision)

A command expresses intent. The server validates it and records its decision in an event.

### [Name what happened](https://pqx.design/#name-what-happened)

Use direct language for events. Name the decision the system made in terms the people involved would use.

> [Accept an invitation](https://pqx.design/#before-decision)
>
> **[Before](https://pqx.design/#before-decision)** “RecordAcceptance” sounds like someone has already decided.
>
> **[After](https://pqx.design/#after-decision)** I ask the system to accept. When it agrees, it records “Accepted”.

The app asks the server to `ChangeQuantity`. The server records `QuantityChanged`. [Try it](https://pqx.design/#try-quantity-4)

## [Transition](https://pqx.design/#principles-transition)

### [The principle of least movement](https://pqx.design/#the-principle-of-least-movement)

Keep things in place while people read or reach for them.

- Position the content first. Fit controls around it so they can appear and disappear without leaving awkward gaps.
- Keep the layout steady on hover, focus and selection.
- When something has to move, let people follow it. Keep the rest still.

> [Keep the link under my pointer](https://pqx.design/#before-quiet)
>
> **[Before](https://pqx.design/#before-quiet)** Move from Overview to Orders. Each arrow pushes the next link aside. When it disappears, the link jumps back.
>
> **[After](https://pqx.design/#after-quiet)** Leave room for the arrow between the links. I can move across the menu without chasing a link.

The quantity stays put as + and − appear. [Try it](https://pqx.design/#try-quantity-1)

### [Fake it until you make it (but be true to what you promise)](https://pqx.design/#fake-it-until-you-make-it-but-be-true-to-what-you-promise)

Show the expected result right away when you can predict it. Make clear what still awaits confirmation.

- Update all affected values together. Show that the work is still in progress.
- Confirm success only when the system has accepted the action.
- If it fails, restore the last confirmed state. Explain what happened and let people try again.

> [Show the change while it saves](https://pqx.design/#before-saving)
>
> **[Before](https://pqx.design/#before-saving)** I press +. A separate “+1” appears. The quantity and price still show the old values.
>
> **[After](https://pqx.design/#after-saving)** Update the quantity and price together, right away. Show a check only when the server confirms the save.

Press + to see what happens when the save fails. [Try it](https://pqx.design/#try-failure-2)

### [Let me follow the change](https://pqx.design/#let-me-follow-the-change)

Let people follow the transition from what they saw to what’s true now, even when someone else acted.

- Show what changed and who acted, right where the effect appears.
- Update the available actions along with the result.
- Keep the reader’s place, input and keyboard focus. Make the result clear even without motion.

> [Print, then cancel](https://pqx.design/#before-history)
>
> **[Before](https://pqx.design/#before-history)** The label changes to “Cancel print job” while the event beside it still says “PrintJobQueued”.
>
> **[After](https://pqx.design/#after-history)** Give cancellation its own line. Keep the print job visible until the server confirms the cancellation.

Choose “Approve as Mira” to see her decision on your order. [Try it](https://pqx.design/#try-approval-6)

## [Collaboration](https://pqx.design/#collaboration)

### [Start sharing with a link](https://pqx.design/#start-sharing-with-a-link)

- Let me check, change and revoke permissions for each link.
- Reveal more settings as I need them. Let me add an organization later and keep the work and the links.

> [Let Mira see the order](https://pqx.design/#before-share)
>
> **[Before](https://pqx.design/#before-share)** I have to create an account before I can show Mira the order.
>
> **[After](https://pqx.design/#after-share)** Give me a link I can copy. Let me change what it allows and revoke it later.

### [Let me see what the recipient sees](https://pqx.design/#let-me-see-what-the-recipient-sees)

Let people check what recipients can see and do before they share.

- Label the preview and use the recipient’s permissions.
- Apply those permissions to related content, live updates and exports too.

> [Can Mira edit this?](https://pqx.design/#before-recipient)
>
> **[Before](https://pqx.design/#before-recipient)** My preview offers Edit. Mira opens the same link and can only read.
>
> **[After](https://pqx.design/#after-recipient)** Mark my preview and show me the link with Mira’s permissions. We both see “View only”.

### [Separate users from memberships](https://pqx.design/#memberships)

A user has one identity across organizations. A membership connects that user to one organization.

- Keep everything the organization owns about that person on the membership, including their role. Keep their global identity on the user.
- From the first account, allow several members per organization and several memberships per user.

See [Andrew Culver, *Teams should be an MVP feature!*](https://blog.bullettrain.co/teams-should-be-an-mvp-feature/).

> [One person, two memberships](https://pqx.design/#before-second)
>
> **[Before](https://pqx.design/#before-second)** To join the museum, Mira has to leave the studio.
>
> **[After](https://pqx.design/#after-second)** Mira owns the studio and can read the museum’s orders. Each membership has its own role.

### [Protect each contribution](https://pqx.design/#protect-each-contribution)

- Keep my draft and focus when someone else makes a change.
- Merge independent edits. If two edits conflict, keep both versions.
- Try it with two people. Let one go offline for a while.

> [We both changed the time](https://pqx.design/#before-conflict)
>
> **[Before](https://pqx.design/#before-conflict)** Mira’s edit replaces mine. My pickup time disappears.
>
> **[After](https://pqx.design/#after-conflict)** Keep both times and let us choose which one to use.

### [Make links recognizable](https://pqx.design/#recognizable-links)

Give each link a readable slug so people can recognize its destination before they open it.

- With a stable ID, use the ID to find the item. Update the slug when the name changes. Correct old addresses as people open them.
- If the slug itself identifies the item, reserve its former names and redirect them to the current address.

> [Open a bookmark after a rename](https://pqx.design/#before-links)
>
> **[Before](https://pqx.design/#before-links)** I renamed “Coast” to “Sunset”. Now my bookmark gives me a 404.
>
> **[After](https://pqx.design/#after-links)** Open the same print by its ID, 18. Update the address to “sunset”.

## [Foundations](https://pqx.design/#foundations)

- One person in several organizations → [Separate users from memberships](https://pqx.design/#memberships)
- Several people editing at once → [Protect each contribution](https://pqx.design/#protect-each-contribution)
- A growing list → [Nobody wants paging](https://pqx.design/#nobody-wants-paging)

### [Languages and color schemes](https://pqx.design/#languages-and-themes)

Try a second language early. Allow for longer labels, plurals, dates and numbers. Keep the reader’s place and input when they switch languages.

Check contrast in light and dark modes from the start, including focus, selection and errors. Remember the user’s choice in this browser.

## [Some words on CRUD](https://pqx.design/#crud)

A database tells you what you can store. What did the user come to do?

Making every field editable and saving it automatically still leaves people to figure out which fields to change. A checkbox can show the current value and still leave me wondering whether I need to save.

### [Your navigation shouldn’t read like a list of database tables](https://pqx.design/#your-navigation-shouldnt-read-like-a-list-of-database-tables)

Organize screens and APIs around what people want to accomplish.

- Let one action span several kinds of data. Keep the work in view as people move between its parts.
- Give a collection its own place when people need to work with it as a whole.

> [Work on a slide](https://pqx.design/#before-slides)
>
> **[Before](https://pqx.design/#before-slides)** To edit the title I have to leave the slide and find its text box.
>
> **[After](https://pqx.design/#after-slides)** The title and image belong on the slide. Let me work on both there.

Change the quantity, check the price and ask for approval on the same order. [Try it](https://pqx.design/#try-approval-2)

### [Nobody wants paging](https://pqx.design/#nobody-wants-paging)

Let people scroll through the whole collection. Load more as they go.

- For long lists, use **virtual scrolling**. Render the visible items and a few on either side.
- Search, sort and filter the entire collection. Make the scope of a selection clear.
- Keep the reader’s place when they open an item and come back.

> [Keep scrolling past 25](https://pqx.design/#before-paging)
>
> **[Before](https://pqx.design/#before-paging)** I have to switch pages to compare prints 25 and 26.
>
> **[After](https://pqx.design/#after-paging)** I can scroll straight from 25 to 26 and see both at once.

## [Field notes](https://pqx.design/#field-notes)

### [Where these ideas come from](https://pqx.design/#where-these-ideas-come-from)

I’m a generalist engineer. Around 2001 I was trying to get Netscape and Internet Explorer 4 to agree on every last pixel. `1px.gif`, anyone?

These notes come from twenty years of solving problems in different fields, watching people use what I built and trying again.

### [Related reading](https://pqx.design/#related-reading)

I don’t remember where I first came across the word *affordance*. The affordance cycle is my term for the pattern I’ve described here.

- [Don Norman, *Signifiers, not affordances*](https://jnd.org/signifiers-not-affordances/) distinguishes what we can do from the cues that help us discover it.
- [Juan Fernando Pacheco, *Affordances in UX Design*](https://juanfernandopacheco.com/affordances-in-ux-design/) gives examples of how cues, feedback and constraints work together.
