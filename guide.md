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

[1 Representation](https://pqx.design/#principles-representation) · [2 Affordances](https://pqx.design/#principles-affordances) · [3 Action](https://pqx.design/#principles-action) · [4 Command](https://pqx.design/#principles-command) · [5 Event](https://pqx.design/#principles-event) · [6 Transition](https://pqx.design/#principles-transition) · [Collaboration](https://pqx.design/#collaboration) · [Foundations](https://pqx.design/#foundations)

## [Representation](https://pqx.design/#principles-representation)

### [Don’t start a funeral with logistics](https://pqx.design/#dont-start-a-funeral-with-logistics)

If I came for a blank canvas, give me a blank canvas.

- ~~Create an account → Set up a team → Skip the tour~~
- Let me write, paste or drop a photo straight away.
- Ask for a name when I need one.

> **[I came here to draw](https://pqx.design/#before-canvas)**
>
> **[Before](https://pqx.design/#before-canvas)** I have to get past three questions before I can draw a line.
>
> **[After](https://pqx.design/#after-canvas)** Give me the canvas. Ask about a team when I invite someone.

Open the order. You can already change the quantity. [Try it](https://pqx.design/#try-quantity-1)

### [Show what belongs together](https://pqx.design/#show-what-belongs-together)

- Put the title closer to the recipe than to the toolbar. Often you can just close the gap below the title.
- Line up the ingredients. Indent a note under the ingredient it belongs to.
- Make the recipe title stand out. A tall toolbar, a line across the page and a bold Print button all compete for attention. I came here to cook.

> **[The recipe title belongs with the ingredients](https://pqx.design/#before-align)**
>
> **[Before](https://pqx.design/#before-align)** “Lemon cake” sits closer to the app name than to the ingredients. “Print” stands out most.
>
> **[After](https://pqx.design/#after-align)** Move the title closer to the ingredients. Give the recipe more space than the toolbar.

### [Your navigation shouldn’t read like a list of database tables](https://pqx.design/#your-navigation-shouldnt-read-like-a-list-of-database-tables)

~~Slides · Text Boxes · Images~~

- Let me move a picture and edit the title on the slide itself.
- Give images their own place when I want to manage my image library.
- Let me copy a slide with one API call. The app already knows which text boxes and pictures belong to it.

> **[Change the slide title](https://pqx.design/#before-slides)**
>
> **[Before](https://pqx.design/#before-slides)** To edit the title I have to leave the slide and find its text box.
>
> **[After](https://pqx.design/#after-slides)** Let me click the title and type. I can see how the words fit.

Change the quantity, check the price and ask for approval on the same order. [Try it](https://pqx.design/#try-approval-2)

### [Nobody wants paging](https://pqx.design/#nobody-wants-paging)

~~1–25 of 12,480 · Previous · Next~~

- Let me scroll. Load the next batch in the background.
- For long lists, use **virtual scrolling**. Render the visible rows and a few on either side.
- Search, sort and filter the whole list. Tell me how many items “Select all” includes.
- Let me jump to the end by keyboard. When I open an item and come back, keep my place.

> **[Keep scrolling past 25](https://pqx.design/#before-paging)**
>
> **[Before](https://pqx.design/#before-paging)** The list stops at 25. I need another page to compare 25 and 26.
>
> **[After](https://pqx.design/#after-paging)** I can scroll straight from 25 to 26 and see both at once.

### [Make toggles unambiguous](https://pqx.design/#show-the-current-state)

~~Dark~~ — Is it dark now, or will it turn dark when I click?

- Mark the current choice even when there are only two. A check beside “Show notes” means I can see the notes.
- Name a command after what it does. “Hide notes” tells me what happens next.
- If I chose Auto, show Auto even when the screen looks dark. Give screen readers the same answer.

> **[Which settings are on?](https://pqx.design/#before-toggle)**
>
> **[Before](https://pqx.design/#before-toggle)** Does “Off” tell me that alerts are off or offer to turn them off? Which view did I pick?
>
> **[After](https://pqx.design/#after-toggle)** Use a checkbox for notes. Label the switch with its current state. Mark the selected view.

### [Test translations and contrast early](https://pqx.design/#languages-and-themes)

- Try a second language while you’re still working on the first screen. On this page, “Auto” becomes “Automatisch” in German. Leave room for both.
- Keep my text, selection and reading position when I switch languages. Check plurals, writing direction, dates and numbers.
- Check every color in light and dark mode. Make sure text, keyboard focus, selections and errors stand out in both.
- Use one button to cycle through Auto → Light → Dark → Auto. Show my current choice and remember it in this browser. Auto follows the system.

> **[One button for Auto, Light and Dark](https://pqx.design/#before-theme)**
>
> **[Before](https://pqx.design/#before-theme)** I have to open a menu and pick a mode.
>
> **[After](https://pqx.design/#after-theme)** The button shows the current mode. I press it to switch to the next one.

## [Affordances](https://pqx.design/#principles-affordances)

### [Read first. Invite experimentation.](https://pqx.design/#read-first-invite-experimentation)

- Start with the order as I’d read it. Leave out empty fields and placeholders.
- Show the controls when I hover over the row or Tab to the number. On a phone, let me tap the row or zoom in.
- I can look around without changing anything. If I try a change, let me undo it.

> **[Reveal the controls anywhere on the row](https://pqx.design/#before-reach)**
>
> **[Before](https://pqx.design/#before-reach)** Point at the artwork or tap it. Nothing happens. You have to aim right at the 8 to find the +.
>
> **[After](https://pqx.design/#after-reach)** Point anywhere in the row or tap it. The + and − appear without moving the 8.

[Try it](https://pqx.design/#try-quantity-1)

### [Show me what I can do next](https://pqx.design/#show-me-what-i-can-do-next)

- Offer actions where I need them. I change the quantity on the order line and send the order to print at the total.
- Return the available actions with the current state. Say who can take each action, what input it needs and what it will change.
- Let me preview the result. Check permissions again when the command arrives.

> **[Edit the order where you read it](https://pqx.design/#before-actions)**
>
> **[Before](https://pqx.design/#before-actions)** I have to read through a form to find out what I ordered.
>
> **[After](https://pqx.design/#after-actions)** Show the order first. Let me discover the quantity controls on the row and “Send to print” at the total.

Point at the artwork, then at the total. On a phone, tap each one. With a keyboard, Tab from the quantity to “Send to print”. [Try it](https://pqx.design/#try-quantity-1)

## [Action](https://pqx.design/#principles-action)

### [Just edit it](https://pqx.design/#just-edit-it)

**Start with the text or number I want to change.**

1. Let me click a word and type. For a number, a field with a unit can help. Let me press + or − without opening the field. Fade them out when I type.
2. If you need another value, ask for it beside the first one. Explain errors where I can fix them.
3. If an approval needs more room, open a dialog or side panel. Keep my work in view. I rarely need a separate page.

**Match the confirmation to the consequences.**

- A small correction can save when I leave the field. Tapping away doesn’t mean I approve.
- Enter or a Save button beside the field often does the job.
- If one edit changes twelve entries, say “Apply to all 12 entries”. That still fits beside the field.

> **[Fit the controls around the content](https://pqx.design/#before-edit)**
>
> **[Before](https://pqx.design/#before-edit)** The + takes up space to the right of the 10. When it disappears, the gap stays.
>
> **[After](https://pqx.design/#after-edit)** Line up the 10 with the total first. Then put + above the number and − below it. The number stays put.

[Try it](https://pqx.design/#try-quantity-2)

### [Show how far a change reaches](https://pqx.design/#show-how-far-a-change-reaches)

- Before I confirm, show every appointment that will move. Let me change just one or the whole series.
- Make it clear which changes succeed or fail together. If one appointment conflicts with another booking, tell me whether the others can still move.
- Check the bookings again when the command arrives. With event sourcing, [dynamic consistency boundaries](https://dcb.events/) let you check the facts this decision depends on across several entities.

> **[One meeting or the whole series](https://pqx.design/#before-scope)**
>
> **[Before](https://pqx.design/#before-scope)** I moved the meeting on 14 May to 11:00. Will “Save” move the other two as well?
>
> **[After](https://pqx.design/#after-scope)** Let me choose between 14 May and all three meetings. Show me which times will change before I confirm.

### [Make actions reversible](https://pqx.design/#make-actions-reversible)

~~×~~ — Cancel, archive or delete?

- Cancel drops my draft. Archive keeps the item around. Delete removes it.
- Let me undo my edit without overwriting someone else’s later work.
- Warn me about effects I can’t undo. I can revoke a link. I can’t take back a copy.

> **[Undo a quantity change](https://pqx.design/#before-undo)**
>
> **[Before](https://pqx.design/#before-undo)** I added three prints by mistake. Now I have to remember the old quantity and type it in again.
>
> **[After](https://pqx.design/#after-undo)** Undo puts the eight back. The server records the change and its reversal.

[Try it](https://pqx.design/#try-undo-2)

## [Command](https://pqx.design/#principles-command)

### [Show when the change takes effect](https://pqx.design/#show-when-the-change-takes-effect)

- Show which edits save automatically and which need confirmation. Make it clear what the next button will do.
- If you reject my change, keep my input and show me what I can fix.
- If the connection drops, let me check whether the command went through before I try again.

> **[Saving the quantity and sending the order](https://pqx.design/#before-commit)**
>
> **[Before](https://pqx.design/#before-commit)** I press + twice. Do I have to send the order to print to save the quantity?
>
> **[After](https://pqx.design/#after-commit)** The app saves the quantity once, after the second click. The check confirms the new quantity. “Send to print” starts the print job.

[Try it](https://pqx.design/#try-quantity-2)

## [Event](https://pqx.design/#principles-event)

### [Say who decides](https://pqx.design/#say-who-decides)

~~`RecordAcceptance`~~ → `Accept` → `Accepted`

- Name the command after the action I want to take. Name the event after what happened. `AcceptInvitation` → `InvitationAccepted`.
- If another system already made the decision, use `ObserveAcceptance` → `AcceptanceObserved`. Check the report without deciding again.

> **[Accept an invitation](https://pqx.design/#before-decision)**
>
> **[Before](https://pqx.design/#before-decision)** “RecordAcceptance” sounds like someone has already decided.
>
> **[After](https://pqx.design/#after-decision)** I ask the system to accept. When it agrees, it records “Accepted”.

The app asks the server to `ChangeQuantity`. The server records `QuantityChanged`. [Try it](https://pqx.design/#try-quantity-4)

## [Transition](https://pqx.design/#principles-transition)

### [The principle of least movement](https://pqx.design/#the-principle-of-least-movement)

I’m about to click “Orders” and it moves. Now I have to find it again.

- Keep links in place when I move the pointer, press Tab or choose a link. If bold text makes the active link wider, leave room for it or underline it.
- Place the content where it belongs when you’re reading. Fit the controls around it so nothing jumps when they appear or disappear.
- When something has to move, let me follow it. Keep the rest still.

> **[Keep the link under my pointer](https://pqx.design/#before-quiet)**
>
> **[Before](https://pqx.design/#before-quiet)** Move from Overview to Orders. Each arrow pushes the next link aside. When it disappears, the link jumps back.
>
> **[After](https://pqx.design/#after-quiet)** Leave room for the arrow between the links. I can move across the menu without chasing a link.

The quantity stays put as + and − appear. [Try it](https://pqx.design/#try-quantity-1)

### [Fake it until you make it (but be true to what you promise)](https://pqx.design/#fake-it-until-you-make-it-but-be-true-to-what-you-promise)

- I press +. Show me the new quantity and price right away.
- Show me when you’re saving. If the save fails, restore the previous quantity and price. Tell me what happened and let me try again.
- Show “In print queue” only once the queue accepts the job.

> **[Show the change while it saves](https://pqx.design/#before-saving)**
>
> **[Before](https://pqx.design/#before-saving)** I press +. A separate “+1” appears. The quantity and price still show the old values.
>
> **[After](https://pqx.design/#after-saving)** Update the quantity and price together, right away. Show a check only when the server confirms the save.

Press + to see what happens when the save fails. [Try it](https://pqx.design/#try-failure-2)

### [Let me follow the change](https://pqx.design/#let-me-follow-the-change)

- Keep the order in place. Show what changed and who changed it right on the order.
- When Mira approves it, “Awaiting approval” becomes “Approved.” Where I could withdraw the request, I can now send it to print.
- Keep my place, my input and my keyboard focus. Make the result clear even if I turn off motion.

> **[Print, then cancel](https://pqx.design/#before-history)**
>
> **[Before](https://pqx.design/#before-history)** The label changes to “Cancel print job” while the event beside it still says “PrintJobQueued”.
>
> **[After](https://pqx.design/#after-history)** Give cancellation its own line. Keep the print job visible until the server confirms the cancellation.

Choose “Approve as Mira” to see her decision on your order. [Try it](https://pqx.design/#try-approval-6)

## [Collaboration](https://pqx.design/#collaboration)

### [Start sharing with a link](https://pqx.design/#start-sharing-with-a-link)

- Let me check, change and revoke permissions for each link.
- Reveal more settings as I need them. Let me add an organization later and keep the work and the links.

> **[Let Mira see the order](https://pqx.design/#before-share)**
>
> **[Before](https://pqx.design/#before-share)** I have to create an account before I can show Mira the order.
>
> **[After](https://pqx.design/#after-share)** Give me a link I can copy. Let me change what it allows and revoke it later.

### [Let me see what the recipient sees](https://pqx.design/#let-me-see-what-the-recipient-sees)

- Let me check a link with the recipient’s permissions.
- Apply those same permissions to previews, live updates, related content and exports.

> **[Can Mira edit this?](https://pqx.design/#before-recipient)**
>
> **[Before](https://pqx.design/#before-recipient)** My preview offers Edit. Mira opens the same link and can only read.
>
> **[After](https://pqx.design/#after-recipient)** Mark my preview and show me the link with Mira’s permissions. We both see “View only”.

### [Give each membership a role](https://pqx.design/#memberships)

- As soon as you introduce accounts, let several people join one organization and one person join several organizations.
- Keep the role on the membership. I can run one organization and just read along in another.

See [Andrew Culver, *Teams should be an MVP feature!*](https://blog.bullettrain.co/teams-should-be-an-mvp-feature/).

> **[One person, two memberships](https://pqx.design/#before-second)**
>
> **[Before](https://pqx.design/#before-second)** To join the museum, Mira has to leave the studio.
>
> **[After](https://pqx.design/#after-second)** Mira owns the studio and can read the museum’s orders. Each membership has its own role.

### [Protect each contribution](https://pqx.design/#protect-each-contribution)

- Keep my draft and focus when someone else makes a change.
- Merge independent edits. If two edits conflict, keep both versions.
- Try it with two people. Let one go offline for a while.

> **[We both changed the time](https://pqx.design/#before-conflict)**
>
> **[Before](https://pqx.design/#before-conflict)** Mira’s edit replaces mine. My pickup time disappears.
>
> **[After](https://pqx.design/#after-conflict)** Keep both times and let us choose which one to use.

### [Keep links working through renames](https://pqx.design/#keep-links-working-through-renames)

- If the address includes a stable ID, use it to find the item. Update the name in the address when someone renames it.
- If the name itself identifies the item, reserve its old names and redirect them. My old link should never open someone else’s work.

> **[Open a bookmark after a rename](https://pqx.design/#before-links)**
>
> **[Before](https://pqx.design/#before-links)** I renamed “Coast” to “Sunset”. Now my bookmark gives me a 404.
>
> **[After](https://pqx.design/#after-links)** Open the same print by its ID, 18. Update the address to “sunset”.

## [Foundations](https://pqx.design/#foundations)

- A growing list → [Nobody wants paging](https://pqx.design/#nobody-wants-paging)
- A second language or color scheme → [Test translations and contrast early](https://pqx.design/#languages-and-themes)
- One person in several organizations → [Give each membership a role](https://pqx.design/#memberships)
- Several people editing at once → [Protect each contribution](https://pqx.design/#protect-each-contribution)

## [Field notes](https://pqx.design/#field-notes)

### [Where these ideas come from](https://pqx.design/#where-these-ideas-come-from)

I’m a generalist engineer. Around 2001 I was trying to get Netscape and Internet Explorer 4 to agree on every last pixel. `1px.gif`, anyone?

These notes come from twenty years of solving problems in different fields, watching people use what I built and trying again.

### [Related reading](https://pqx.design/#related-reading)

I don’t remember where I first came across the word *affordance*. The affordance cycle is my term for the pattern I’ve described here.

- [Don Norman, *Signifiers, not affordances*](https://jnd.org/signifiers-not-affordances/) distinguishes what we can do from the cues that help us discover it.
- [Juan Fernando Pacheco, *Affordances in UX Design*](https://juanfernandopacheco.com/affordances-in-ux-design/) gives examples of how cues, feedback and constraints work together.
