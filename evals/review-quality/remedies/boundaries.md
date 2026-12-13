# Sales report

Super Review verification stage. Decide the proposed changes for this
whole-source Go 1.23 application under `go.abstractions.earn-the-boundary`,
`go.functions.extract-for-clarity` and `go.duplication.share-knowledge`.
The files contain the entire relevant source. No team rules, lint constraints,
other consumers, published APIs or build variants apply.

`report/report.go`

```go
package report
type Line struct { Gross, Returns int }
type Totals interface { Line() Line }
func charge(x Line) int {
    if x.Gross <= x.Returns { return 0 }
    if x.Returns == 0 { return x.Gross }
    return x.Gross - x.Returns + 1
}
func Amount(t Totals) int { return charge(t.Line()) }
```

`store/store.go`

```go
package store
import "app/report"
type Ledger struct { Current report.Line }
func (l *Ledger) Line() report.Line { return l.Current }
func (l *Ledger) Clear() { l.Current = report.Line{} }
```

`app.go`

```go
package app
import ("app/report"; "app/store")
type source interface { Line() report.Line }
func render(s source) int { return report.Amount(s) }
func Total(l *store.Ledger) int { return render(l) }
```

The application uses only `*store.Ledger` and a test double implementing
`Line() report.Line`. Tests call `Total` with the ledger and `report.Amount`
with the double. No test references `render` or `source`.

- Candidate A. Remove `report.Totals` and take `*store.Ledger` directly.
- Candidate B. Remove `source` and `render` and call `report.Amount(l)` in `Total`.
- Candidate C. Inline `charge` because only `Amount` uses it.
