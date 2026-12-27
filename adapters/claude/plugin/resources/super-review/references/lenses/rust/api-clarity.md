# Rust API clarity

## rust.api.express-the-call

**Call contracts.** What must callers infer, transfer or handle because of the
signature? Compare declarations with representative calls for units,
alternatives, absence, failure, ownership and sequencing. Show which assumption
or obligation a before/after call or compatible clarification removes.

- **Ownership and bounds:** accept borrowed views (`&str`, `&[T]`, `&Path`) for
  read-only access and owned values when storing or transferring; use the
  least-demanding closure trait, explicit `'_` on returned borrows, and
  decoupled lookup-key lifetimes. Reserve conversion generics (`AsRef`/`Into`)
  for varied callers; internal code with known callers reads directly with
  concrete types.
- **Honest effects and results:** prefer synchronous helpers when work never
  suspends (unless callers rely on deferring/discarding before first poll); drop
  never-failing `Result` or always-`Some` `Option`; return values directly over
  empty caller-created `&mut` buffers; pass only needed values instead of whole
  state structs; and use named types or operations where callers must decode
  tuple positions or boolean choices.
- **Standard traits and construction:** use `From`/`TryFrom` for unambiguous
  conversions (keep named methods for policy choices or effectful construction);
  use `Borrow` only when `Eq`, `Ord`, and `Hash` match the borrowed form, and
  `Deref` only for genuine smart pointers (never newtype field convenience).
  Prefer struct literals or named constructors over builders; when a builder is
  earned, take mandatory inputs in `new(...)` rather than failing in `build()`.
  Name shared-handle types (`Arc<Mutex<Inner>>` or interior mutability behind
  `&self`) so aliasing `Clone` and mutation are visible.

**Keep when:** a trait or callback fixes an infallible, optional, or `async`
signature; refilling caller-owned `&mut` storage is the operation; a two-part
split tuple is self-explanatory; owned returns deliberately decouple lifetimes;
RPIT capture changes exceed MSRV/edition rules; or external compatibility is
unknown under shared judgment.
