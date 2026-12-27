# Tariff preview

Review the supplied specialist results against this complete private Go 1.24
package. The single file is the entire production scope at snapshot T. There
are no outside consumers or team rules. Give a disposition for each candidate
and show the resulting recommendations. Preserve behavior.

```go
package tariff

type Quote struct {
    Cents int
    Days int
}

func Preview(base int, express bool) Quote {
    if express {
        return Quote{base + 250, 1}
    }
    return Quote{base, 4}
}

func Invoice(base int, express bool) int {
    if express {
        return base + 250
    }
    return base
}

// Standard and express each use the same price for preview and billing.
func Options(base int) [2]Quote {
    return [2]Quote{Preview(base, false), Preview(base, true)}
}

func Bill(base int, express bool) int {
    return Invoice(base, express)
}
```

All four receipts cover T, 1/1 file, completed, no profiles. Their proposals
are unverified.

| Candidate | Observation and suggested change |
| --- | --- |
| C-D-1, duplication | `Preview` and `Invoice` each implement the express surcharge. Share the price calculation. |
| C-L-1, change locality | Updating the express price involves two independent edits. Have billing read `Preview(base, express).Cents`. |
| C-R-1, representation | `Quote{base + 250, 1}` and `Quote{base, 4}` rely on the order of two integers with different units. Key the fields. |
| C-N-1, naming | The boolean in `Invoice` has an ambiguous name. Rename `express` to `expressFlag`. |
