# URLs are part of the experience

## Understand a link just from the looks

A link gives a fair hint of its destination before anyone follows it. Readable words reveal the subject. Opaque parameters reveal nothing. Pasted into a message, the link stands on its own, and the destination keeps the promise its address made.

## An ID identifies. A slug describes.

`/drawings/18-coast`

Only the ID is authoritative. The slug mirrors the current title so people can recognize the link. It may be missing, outdated or shared by other drawings. None of that affects the destination.

## A rename replaces the description, not the identity

After a rename to “Sunset”, the old address still resolves by ID. It redirects to the canonical `/drawings/18-sunset`, keeping the rest of the address. Shared links gradually converge on the current name.

The redirect follows the access check. Until then, it would reveal the current name and confirm that the drawing exists.

The old slug needs no reservation because it was never used to find the drawing. It cannot later send a link to a different one.

## When the slug is the address, it is the identity

`/harbor`

Here the slug is the main part of the address. There is no separate ID. Such names are often chosen by their owners and carry meaning, reputation and memory.

A rename is therefore a move, not a relabeling. The old slug stays reserved and redirects to the new one, as GitHub handles a moved repository. It is never reassigned, so an old link cannot land on someone else’s work.

## Keep them short and shallow

Nest only where the parent scopes the collection. Otherwise keep the address flat in the model’s namespace.

Not `/articles/<article-typeid>/comments/<comment-typeid>`, but `/articles/comments/<comment-typeid>`

Not `/comments?article=<article-typeid>`, but `/articles/<article-typeid>/comments`

Shallow nesting after Andrew Culver, [My Method for Rails Model Namespacing](https://blog.bullettrain.co/rails-model-namespacing/).
