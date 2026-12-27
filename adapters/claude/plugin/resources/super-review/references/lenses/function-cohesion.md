# Function cohesion

## go.functions.extract-for-clarity

**Load-bearing helpers.** Read the function, its immediate helpers, and their
calls as one operation. Which parts must a reader understand together?
Extract a helper when it names an independent decision or hides low-level
mechanics the caller can use without opening its body. For a repeated rule,
show how naming it clarifies the surrounding operations. Inline single-caller
helpers when readers must follow forwarded arguments or track local state
through parameters and return tuples to reconstruct one step. Judge the
resulting call and remaining body together. Line count alone cannot show
whether a helper clarifies the operation.

## go.functions.coherent-purpose

**One story.** Separate responsibilities when a function mixes orchestration
with low-level parsing, index/byte mechanics, or a mode parameter that selects
between bodies sharing little. Regroup fragmented helpers when the sequence
(`read -> validate -> act -> render`) reads more clearly in one place.

**Keep when:** a linear handler or flat `switch` already tells one coherent
story at one level of detail; a one-line helper names a real domain rule or owns
a boundary; a closure deliberately holds local state that explicit parameters
would turn into bookkeeping; or moving statements across a call would shift a
`defer` boundary, lock scope, error order, or named-result update. Regroup a
function's own steps here; new services, interfaces, or package layers belong to
abstractions.
