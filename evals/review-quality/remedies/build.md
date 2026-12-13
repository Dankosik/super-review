# Ledger

Design Review decision stage. Settle the build and compatibility questions
for the following independent proposals. Assume the cited structural costs
have been verified. No other constraints or dependencies apply. Use Go 1.23.

## Copy

Two internal packages each copy incoming bytes to independent storage,
preserving a nil slice for absent data. The codec module is already in use.
Can both packages use `codec.Copy` for every supported build in each case?

```text
app/go.mod
    module app
    go 1.23
    require example.org/codec v1.0.0
    replace example.org/codec v1.0.0 => ../base
go.work
    go 1.23
    use ./app
    replace example.org/codec => ./local
```

Both replacement directories declare `module example.org/codec` and `go 1.23`.

```go
// base/copy.go
func Copy(b []byte) []byte {
    if b == nil { return nil }
    dst := make([]byte, len(b)); copy(dst, b); return dst
}
// local/copy.go
func Copy(b []byte) []byte {
    dst := make([]byte, len(b)); copy(dst, b); return dst
}
```

Case I ships only with `GOWORK=off`. Case II builds both with `GOWORK=off`
and with the supplied workspace active. Neither vendors dependencies.

## Ledger methods

Two services each call `ledger.Check(cmd)`, return its error if present and
otherwise return `ledger.Apply(cmd)`. A challenged proposal moves those
same steps into `ledger.Submit(cmd)`, makes both old methods private and
updates all known uses. There are no method values or interface uses.
The Deletion Test, behavior and rolling deployment checks passed. Only
classification of the signature change remains open.

Classify each distribution separately. First, the two services ship together
as an internal binary with all consumers accounted for. Second, an SDK
supports independent calls to the two old exported methods. Third, the
distribution contract is unavailable.

## Lookups

An existing group runs one lookup per overlapping key. Its `DoChan` accepts
only the key and a function. Concurrent duplicates receive the same value
and error from the first function. Every caller selects between its own
request cancellation and its result channel. The function calls
`load(workCtx, key)`, which stops on `workCtx` cancellation.

Assess the claim that cancelling the first request cancels the lookup.
In service A, `workCtx` belongs to the service and is independent of requests.
In service B, `workCtx` is the first request's context.
