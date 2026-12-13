# Agenda

Super Review verification stage. Decide the supplied candidates, with the
reason and resulting change, if any. The snippets are two independent local
whole-source snapshots in Go 1.23. All code is private to its application.
No other callers, team rules, lint constraints or dependencies apply.
Use `go.change.localize-existing-variation` and `go.api.express-the-call`.

## Queue

The two entry methods have fixed signatures. Calls are serial. The queue
accepts complete items in order. On error `send` returns the accepted count.
The next attempt sends the rest. `stop` reports lifetime progress.

`queue.go`

```go
type batch struct {
    pending []int
    sent int
}
type send func([]int) (int, error)

func (b *batch) tick(push send) error {
    n, err := push(b.pending)
    b.sent += n
    b.pending = b.pending[n:]
    return err
}
func (b *batch) stop(push send) (int, error) {
    n, err := push(b.pending)
    b.sent += n
    b.pending = b.pending[n:]
    return b.sent, err
}
```

Candidate Q. Both methods update the same two fields. Extract
`record(n int)` on `batch` and call it on successful pushes in both methods.

## Export

The destination can accept some bytes of a row before returning an error.
The job reports completed rows and discards the failed export.

`export.go`

```go
func export(rows []string, write func(string) error) (int, error) {
    for i, row := range rows {
        if err := write(row); err != nil { return i, err }
    }
    return len(rows), nil
}
```

Candidate X. Replace the integer with a `ResumeAt` field in a result struct
so the caller can resume by slicing `rows` at that offset.
