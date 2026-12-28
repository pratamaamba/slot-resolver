# Operating notes

slot-resolver keeps its fixture read-only. A retained row describes copied bytes; a pending row needs another receipt; a superseded row remains available for provenance but must not replace the current record.

When comparing outputs, keep the receipt identifier, local date and source category separate. A matching encoded annotation alone does not establish a public run.

