# pqx

## [The affordance cycle](https://pqx.design/#the-affordance-cycle)

[Intuitive design makes sense at a glance.](https://pqx.design/#presentation) [It sparks curiosity and reveals what’s possible.](https://pqx.design/#affordances) [Users understand what an action will do](https://pqx.design/#action) [and commit with confidence.](https://pqx.design/#command) [Each change](https://pqx.design/#event) [is easy to follow.](https://pqx.design/#transition) [Users see the result](https://pqx.design/#presentation) [and discover what they can do next.](https://pqx.design/#affordances)

[Try the print order](https://pqx.design/)

### [Presentation](https://pqx.design/#presentation)

My draft order lists eight art prints at €50 each. The total is €400.

### [Affordances](https://pqx.design/#affordances)

An affordance is the availability of an action. I can change the quantity or send the order to print.

I point at the row or press Tab to reach the 8. On my phone I tap the row or zoom in. A + appears above the 8 and a − below it.

### [Action](https://pqx.design/#action)

I press + three times. The quantity goes from 8 to 11 and the total rises to €550. I now need Mira’s approval to print. She hasn’t received a request yet.

### [Command](https://pqx.design/#command)

When I stop pressing +, the app sends one `ChangeQuantity` command for eleven prints. Three dots beside the number show that the app is saving.

To ask Mira, I have to choose “Request approval”. That sends a separate command.

### [Event](https://pqx.design/#event)

The server checks the command and accepts the change. The `QuantityChanged` event is the primary record of that decision.

### [Transition](https://pqx.design/#transition)

The dots turn into a checkmark. My draft now shows eleven prints for €550. I can ask Mira for approval, change the quantity again or undo my edit.

That puts me back at step one. If I choose Undo, the cycle runs again. The server records a second change, from eleven prints back to eight. Both events stay in the history.

## Principles · 1 [Presentation](https://pqx.design/#principles-presentation)

- **[Skip the ceremony](https://pqx.design/#skip-the-ceremony)** — Facilitate immediate productive interaction
- **[Read first, edit second](https://pqx.design/#read-first-edit-second)** — Optimize for understanding
- **[Maintain visual hierarchy](https://pqx.design/#maintain-visual-hierarchy)** — Guide attention through emphasis and structure
- **[Dance the proximity dance](https://pqx.design/#dance-the-proximity-dance)** — Fine-tuning spacing communicates relationships

## Principles · 2 [Affordances](https://pqx.design/#principles-affordances)

- **[Keep it calm](https://pqx.design/#keep-it-calm)** — Preserve readability and spatial stability
- **[Reward curiosity](https://pqx.design/#reward-curiosity)** — Turn exploration into discovery
- **[Reveal progressively](https://pqx.design/#reveal-progressively)** — Expose opportunities as interest grows

## Principles · 3 [Action](https://pqx.design/#principles-action)

- **[Make experimentation safe](https://pqx.design/#make-experimentation-safe)** — Give users confidence to try
- **[Reveal the consequences](https://pqx.design/#reveal-the-consequences)** — Make the scope and impact of an action apparent
- **[Escalate as needed](https://pqx.design/#escalate-as-needed)** — Let the interaction grow as circumstances require

## Principles · 4 [Command](https://pqx.design/#principles-command)

- **[Express intent](https://pqx.design/#express-intent)** — Be explicit about what the user wants
- **[Make commitment unmistakable](https://pqx.design/#make-commitment-unmistakable)** — Make it clear when there’s no way back
- **[Recover gracefully from errors](https://pqx.design/#recover-gracefully-from-errors)** — Preserve the user's intent and provide a way forward

## Principles · 5 [Event](https://pqx.design/#principles-event)

- **[Record what happened](https://pqx.design/#record-what-happened)** — Capture the decision in the language of the user
- **[Use event sourcing when possible](https://pqx.design/#use-event-sourcing-when-possible)** — Immutable decisions as the primary record of change

## Principles · 6 [Transition](https://pqx.design/#principles-transition)

- **[The principle of least movement](https://pqx.design/#the-principle-of-least-movement)** — Preserve orientation as things change
- **[Fake it until you make it](https://pqx.design/#fake-it-until-you-make-it)** — Anticipate the result on command, reconcile it on transition
- **[Reveal what’s possible next](https://pqx.design/#reveal-whats-possible-next)** — Make the resulting state an invitation to act again

---

[Some words on CRUD](https://pqx.design/crud.html) · [Sharing & Collaboration](https://pqx.design/collaboration.html) · [URLs are part of the experience](https://pqx.design/url-design.html)
