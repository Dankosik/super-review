# Java naming

## java.naming.intent

**Vocabulary.** What concept, unit, lifecycle state or side effect does a name
suggest in context? Compare that reading with the declaration and actual uses.
Show the distinction a Mysterious Name obscures and a rename would clarify.
If no single name fits, show the conflicting roles. Avoid longer names that
merely repeat a type or package.

Use established Java and project vocabulary. A meaningful method verb or a
unit-bearing parameter can clarify a call; a short loop variable in a small scope
may already be unambiguous. Compare `var` with an explicit local type by the
information visible at the initializer and uses, not a universal rule for or
against inference. Keep familiar API vocabulary when personal taste is the only
reason to rename it.

Before changing a class, method, property, enum constant, or parameter name,
inspect relevant overrides, method references, serialization/binding annotations,
bean names, and available consumers. JavaBeans accessors and framework-derived
query names may be contracts. Missing reflective or external uses favor a local
alias, documentation, or no rename over an unsupported compatibility claim.
