# pqx

Most advanced, yet likable.

Draft UX principles. Use these as questions during design and review. Name the decision a principle changed and the evidence that would make you reconsider.

## The affordance cycle

What’s here? What can I change? After each change, show me what’s true now and what I can do next.

[Try the print order](https://pqx.design/)

### Representation

What’s here?

Eight art prints at €50 each. My draft comes to €400.

### Affordances

What can I change? An affordance is the availability of an action.

I can change the quantity or send the order to print. I point at the row or press Tab to reach the 8. On my phone I tap the row or zoom in. A + appears above the 8 and a − below it.

### Action

I can start an action and see what it would change. What happens if I add three?

I press + three times. The 8 becomes 11 and the total rises to €550. Over €500, I need approval. Three dots beside the number tell me the app is saving.

### Command

When do I commit?

For the quantity, I just stop pressing +. After a short pause, the app sends one `ChangeQuantity` command for eleven prints. I choose “Request approval” when I’m ready to ask Mira.

### Event

What did the server decide?

The server checks the request and records `QuantityChanged`. That event is the primary record of its decision.

### Representation

What’s true now?

The dots turn into a checkmark. The draft now holds eleven prints for €550. I can request approval. Mira hasn’t received a request yet.

This is step one again. I can ask Mira for approval, change the quantity or undo my edit. Undo goes through the same cycle. The server records a second change, from eleven back to eight. Both events stay in the history.

## Get to the work

### Don’t start a funeral with logistics

If I came for a blank canvas, give me a blank canvas.

- ~~Create an account → Set up a team → Skip the tour~~
- Let me write, paste or drop a photo straight away.
- Ask for a name when I need one.

> **I came here to draw**
>
> **[Before](https://pqx.design/#before-canvas)** I have to get past three questions before I can draw a line.
>
> **[After](https://pqx.design/#after-canvas)** Give me the canvas. Ask about a team when I invite someone.

Open the order. You can already change the quantity. [Try it](https://pqx.design/#try-quantity-1)

### Your navigation shouldn’t read like a list of database tables

I’m editing a slide. Why make me switch between three screens?

~~Slides · Text Boxes · Images~~

- Let me edit the slide where I see it.
- Give images their own place when I want to manage my image library.
- Let the API answer my question or take my command. When I copy a slide, I shouldn’t have to copy each text box separately.

> **Change the slide title**
>
> **[Before](https://pqx.design/#before-slides)** To edit the title I have to leave the slide and find its text box.
>
> **[After](https://pqx.design/#after-slides)** Let me click the title and type. I can see how the words fit.

Change the quantity, check the price and ask for approval on the same order. [Try it](https://pqx.design/#try-approval-2)

### Nobody wants paging

~~1–25 of 12,480 · Previous · Next~~

Why do I have to click Next to see item 26?

- Let me scroll continuously. Fetch the next batch in the background.
- For long lists, use **virtual scrolling**. Keep just the visible rows and a few on either side in the DOM.
- Search, sort and filter the whole list. Tell me how many items “Select all” includes.
- Let me jump to the end by keyboard. When I open an item and come back, keep my place.

> **Where’s print 26?**
>
> **[Before](https://pqx.design/#before-paging)** The list stops at 25. I need another page to compare 25 and 26.
>
> **[After](https://pqx.design/#after-paging)** Let me scroll until I can see both at once.

## See what’s possible

### Show what belongs together

Does the title belong to the app or the recipe?

- Put the title closer to the recipe than to the toolbar. Often you can just close the gap below the title.
- Line up the ingredients. Indent a note under the ingredient it belongs to.
- Make the recipe title stand out. A tall toolbar, a line across the page and a bold Print button all compete for attention. I came here to cook.

**Before**

```text
Cookbook          Print
───────────────────────
Lemon cake

2 lemons
Zest only
150 g sugar
```

**After**

```text
Cookbook          Print

Lemon cake
2 lemons
  Zest only
150 g sugar
```

Squint. What do you see first? What looks like it belongs together?

> **Where does the 8 go?**
>
> **[Before](https://pqx.design/#before-align)** We left room for the + to the right of the 8. Once the + disappeared, the 8 sat too far left.
>
> **[After](https://pqx.design/#after-align)** Line up the 8 with €400. Put + above the number and − below it.

[Try it](https://pqx.design/#try-quantity-1)

### Read first. Invite experimentation.

- When I get curious, show me what I can do right where I’m reading. Let me look around without changing anything.
- Reveal the controls when I hover anywhere in the row or Tab to the number. On a phone, let me tap the row or zoom in.
- Hide the controls. Would you still put the content there?
- Let me see the effect and back out.

> **Find the +**
>
> **[Before](https://pqx.design/#before-reach)** Point at the artwork or tap it. Nothing happens. You have to aim right at the 8 to find the +.
>
> **[After](https://pqx.design/#after-reach)** Point anywhere in the row or tap it. The + and − appear without moving the 8.

[Try it](https://pqx.design/#try-quantity-1)

### The principle of least movement

I’m about to click “Orders” and it moves. Now I have to find it again.

- Keep every link in place when I choose a different link. If the active label gets wider in bold, leave room for it or underline it.
- Reveal controls without pushing the content aside. Hide them again. Does everything still line up?
- When a change needs movement, let me follow it. Keep the rest still.

> **Watch the order**
>
> **[Before](https://pqx.design/#before-quiet)** Look at the total. The dark flash at the top keeps drawing your eye away.
>
> **[After](https://pqx.design/#after-quiet)** Let the matching action fade in. Keep the 8 and the buttons in place.

[Try it](https://pqx.design/#try-quantity-1)

### Show me what I can do next

- Return the available actions with the current state. What inputs do I need? What will change? Who can do it?
- Check permissions again when the action runs.
- Let me preview a change. After a lost connection, let me check whether the command went through before retrying.

> **What can I do with this order?**
>
> **[Before](https://pqx.design/#before-actions)** The order says “Draft”. I have to guess which changes I can make.
>
> **[After](https://pqx.design/#after-actions)** The row reveals the quantity controls. The total shows me I can send the order to print.

Point at the artwork, then at the total. On a phone, tap each one. With a keyboard, Tab from the quantity to “Send to print”. [Try it](https://pqx.design/#try-quantity-1)

### Show the current state

~~Dark~~ — Is it dark now, or will it turn dark when I click?

- Mark the current choice even when there are only two. A check beside “Show notes” means I can see the notes.
- Name a command after what it does. “Hide notes” tells me what happens next.
- If I chose Auto, show Auto even when the screen looks dark. Give screen readers the same answer.

> **Are notes on?**
>
> **[Before](https://pqx.design/#before-toggle)** Does “Show notes” tell me what I’ll see when I click or what I see now?
>
> **[After](https://pqx.design/#after-toggle)** The check tells me I can see the notes. Clear it to hide them.

“Draft” tells me where the order stands. “Send to print” tells me what the button does. [Try it](https://pqx.design/#try-print-2)

### Multiple languages and light and dark modes by day two

- Support multiple languages. Keep my text, selection and reading position when I switch.
- Leave room for longer words. Check plurals, writing direction, dates and numbers.
- One button. Each press cycles through Auto → Light → Dark → Auto. Show the current choice. Auto follows the system. Remember my choice.
- Check every color and contrast in both modes. Can I spot focus, selection and errors without relying on color?

> **Switch to dark mode**
>
> **[Before](https://pqx.design/#before-theme)** I have to open a menu and pick a mode.
>
> **[After](https://pqx.design/#after-theme)** One button shows the current choice. Each press takes me to the next one. Remember it in this browser.

## Make a change

### Just edit it

**How much room do I need?**

1. Edit text in place. For a number, a field with a unit often helps. Let me press + or − without opening the field. When I start typing a number, fade out + and −.
2. Missing something? Add a field beside the edit. Explain errors where I can fix them.
3. Need more room for an approval? Open a dialog, pull-up panel or sidebar. Keep the work in view.
4. I rarely need a whole page.

**How much confirmation do I need?**

- A small correction can save when I leave the field. Tapping away doesn’t mean I approve.
- Enter or an inline Save button often does the job.
- Does one number change twelve entries? Say “Apply to all 12 entries.” That still fits inline.

> **I just pressed +**
>
> **[Before](https://pqx.design/#before-edit)** We turned the number into a field. Did we expect you to type something too?
>
> **[After](https://pqx.design/#after-edit)** Press + to add one. Select the number to type. Then + and − fade out.

[Try it](https://pqx.design/#try-quantity-2)

### Show when the change takes effect

- Let me preview the result. Ask only for what’s missing.
- If you reject my change, keep my input and show me what I can fix.
- If you don’t know whether it went through, say so.

> **Did that save?**
>
> **[Before](https://pqx.design/#before-commit)** “Demo only” told you nothing about the +. Do you have to press “Send to print” to keep the change?
>
> **[After](https://pqx.design/#after-commit)** Press + twice. The app saves the quantity once. “Send to print” puts the job in the queue.

[Try it](https://pqx.design/#try-quantity-2)

### Fake it until you make it (but be true to what you promise)

- I press +. Show me the new quantity and price right away.
- While you save, show me you’re working. If the save fails, put the old quantity and price back. Tell me what happened and let me try again.
- When may you say “In print queue”? Once the queue accepts the job.

> **Does 9 include the +1?**
>
> **[Before](https://pqx.design/#before-saving)** We put “+1” beside 9. How many prints will you get? The total still says €450.
>
> **[After](https://pqx.design/#after-saving)** Show 10 and €500 right away. The dots turn into a check when the server confirms the change.

What if the save fails? Press + and watch the quantity and price. [Try it](https://pqx.design/#try-failure-2)

### Show how far a change reaches

Am I changing this appointment or the whole series?

- Show which changes succeed or fail together and which can go ahead independently.
- What must still be true when the command arrives? With event sourcing, [dynamic consistency boundaries](https://dcb.events/) let you check those facts across several entities.
- Someone corrects the title while I change the location. Can both edits go through? What if we both change the location?

> **Who got my order?**
>
> **[Before](https://pqx.design/#before-scope)** “Submitted ✓” could mean the printer has the job. At €550, Mira needs to approve it first.
>
> **[After](https://pqx.design/#after-scope)** Call the action “Request approval”. Show who has the request and let me withdraw it.

[Try it](https://pqx.design/#try-quantity-6)

## Follow the result

### Say who decides

~~`RecordAcceptance`~~ → `Accept` → `Accepted`

- Does this system decide? `AcceptInvitation` → `InvitationAccepted`.
- Did another system already decide? `ObserveAcceptance` → `AcceptanceObserved`. Check the report. Leave the decision alone.

> **Who accepts the invitation?**
>
> **[Before](https://pqx.design/#before-decision)** “RecordAcceptance” sounds like someone has already decided.
>
> **[After](https://pqx.design/#after-decision)** I ask the system to accept. When it agrees, it records “Accepted”.

The app asks the server to `ChangeQuantity`. The server records `QuantityChanged`. [Try it](https://pqx.design/#try-quantity-4)

### Let me follow the change

- Keep the order in place. Show what changed and who changed it right on the order.
- When Mira approves it, “Awaiting approval” becomes “Approved.” Where I could withdraw the request, I can now send it to print.
- Keep my place, my input and my keyboard focus. Make the result clear even if I turn off motion.

> **Did I print or cancel?**
>
> **[Before](https://pqx.design/#before-history)** We put “Cancel print job” on the line that says you sent ten prints to the queue.
>
> **[After](https://pqx.design/#after-history)** Keep the print job on its own line. Start a new line for cancellation. Move it up when the server confirms.

What if someone else changes the order? Choose “Approve as Mira.” [Try it](https://pqx.design/#try-approval-6)

### Make actions reversible

~~×~~ — Cancel, archive or delete?

- Cancel drops my draft. Archive keeps the item around. Delete removes it.
- Let me undo my edit without overwriting someone else’s later work.
- Warn me about effects I can’t undo. I can revoke a link. I can’t take back a copy.

> **Back to eight**
>
> **[Before](https://pqx.design/#before-undo)** I added three prints by mistake. Now I have to remember the old quantity and type it in again.
>
> **[After](https://pqx.design/#after-undo)** Undo puts the eight back. The server records the change and its reversal.

[Try it](https://pqx.design/#try-undo-2)

### Protect each contribution

- Keep my draft and focus when someone else makes a change.
- Merge independent edits. If two edits conflict, keep both versions.
- Try it with two people. Let one go offline for a while.

> **We both changed the time**
>
> **[Before](https://pqx.design/#before-conflict)** Mira’s edit replaces mine. My pickup time disappears.
>
> **[After](https://pqx.design/#after-conflict)** Keep both times and let us choose which one to use.

## Work together

### Start sharing with a link

- Let me check, change and revoke permissions for each link.
- Reveal more settings as I need them. Let me add an organization later and keep the work and the links.

> **Let Mira see the order**
>
> **[Before](https://pqx.design/#before-share)** I have to create an account before I can show Mira the order.
>
> **[After](https://pqx.design/#after-share)** Give me a link I can copy. Let me change what it allows and revoke it later.

### Let me see what the recipient sees

- Let me check a link with the recipient’s permissions.
- Apply those same permissions to previews, live updates, related content and exports.

> **Can Mira edit this?**
>
> **[Before](https://pqx.design/#before-recipient)** My preview offers Edit. Mira opens the same link and can only read.
>
> **[After](https://pqx.design/#after-recipient)** Show the preview with Mira’s permissions. Now I can see exactly what she can do.

### Plan for the second one

- If you have accounts, support several people per organization and several organizations per person from day one. The role belongs to the membership.
- Can I add a second item without replacing the first or reorganizing everything?

See [Andrew Culver, *Teams should be an MVP feature!*](https://blog.bullettrain.co/teams-should-be-an-mvp-feature/).

> **Mira joins a second organization**
>
> **[Before](https://pqx.design/#before-second)** To join the museum, Mira has to leave the studio.
>
> **[After](https://pqx.design/#after-second)** Mira owns the studio and can read the museum’s orders. Each membership has its own role.

### Keep links working through renames

- Does the ID identify the work? Look it up by ID and update the name in the address.
- Does the name identify it? Reserve old names and redirect them. An old link should never lead to someone else’s work.

> **I bookmarked this print**
>
> **[Before](https://pqx.design/#before-links)** I renamed the print. Now the bookmark leads to a missing page.
>
> **[After](https://pqx.design/#after-links)** Find the print by its ID, 18. Put the new name in the address.

## Field notes

### Where these ideas come from

I’m a generalist engineer. Around 2001 I was trying to get Netscape and Internet Explorer 4 to agree on every last pixel. `1px.gif`, anyone?

These notes come from twenty years of solving problems in different fields, watching people use what I built and trying again.

### Related reading

I don’t remember where I first came across the word *affordance*. The affordance cycle is my term for the pattern I’ve described here.

- [Don Norman, *Signifiers, not affordances*](https://jnd.org/signifiers-not-affordances/) distinguishes what we can do from the cues that help us discover it.
- [Juan Fernando Pacheco, *Affordances in UX Design*](https://juanfernandopacheco.com/affordances-in-ux-design/) gives examples of how cues, feedback and constraints work together.
