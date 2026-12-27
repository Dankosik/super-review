# Rationale

## ts.rationale.explain-constraints

**Recoverable intent.** Which non-obvious choice or caller obligation
could a reader miss from the declaration and nearby context? A clearer
name or shape may explain an interop assertion, public widening, module
side effect, ownership transfer or supported consumer limitation. For a
documented workaround, check whether a direct runtime or package API
now removes the need for it. Preserve the exact boundary difference
when it still matters.

Read surrounding source and available uses before declaring a comment missing.
A reason already expressed by a discriminant, useful name, or self-contained type
needs no restatement. Comment the reason the syntax cannot show, and give an export
a JSDoc block where it has something to explain. Do not assert business
rationale the source does not establish; record that uncertainty rather than
invent an explanation.

A suppression or assertion may deserve a bounded explanation, not automatic removal.
Keep comments with the decision they explain and preserve public documentation
contracts. Recommend the smallest explanation that saves the next reader from
reconstructing the same constraint, or leave already explicit code alone.
