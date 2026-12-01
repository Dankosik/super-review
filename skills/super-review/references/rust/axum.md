# Axum mechanisms inside existing Rust questions

Use only for an implicated Axum HTTP boundary under
[Rust context](../languages/rust.md). Verify resolved `axum`/`axum-core`/`tower`
versions and features in `Cargo.toml`, `Cargo.lock`, and
`~/.cargo/registry/src` (or `vendor/`) without prescribing a web stack or
running proc macros.

## api-clarity

- **Extractors and error responses:** express HTTP inputs with typed extractors
  and centralize repeated HTTP error mapping in an adapter-local `IntoResponse`
  impl so domain errors stay HTTP-independent.
- **Keep when:** custom extraction adapts headers, body limits, or status codes;
  `Result<Json<T>, JsonRejection>` preserves custom rejection formatting (never
  replace silently with bare `Json<T>`); extractor order matters (left to right,
  body-consuming extractor last); or heterogeneous branches return concrete
  `Response` values via `.into_response()`.

## function-cohesion with effects-separation

- **Adapters, state, and middleware:** keep handlers as thin adapters when
  non-trivial business rules sit inside them, while keeping short CRUD handlers
  flat without 1:1 service layers. Prefer `FromRef` substates and
  `middleware::from_fn`/`from_fn_with_state` (or declared `tower_http` layers)
  over whole-state threading or pass-through `tower::Layer`/`Service` wrappers.
- **Keep when:** a custom `tower::Service` implements real `poll_ready`
  backpressure/readiness state, stays generic over non-Axum body/error types, or
  avoids `from_fn`'s boxed future or `Clone + Sync` bounds. Preserve guard drop
  scopes across `.await` and handler `Send` bounds without `Arc`/`Box` ceremony.
