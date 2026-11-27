# Cairn Dispatch

A synthetic dispatch desk receives delivery, pickup and cancellation events.
Each incoming message has an event ID, depot, event kind and a quantity
when the kind requires it. Invalid rows must be quarantined before routing.

The compiler and Node runtime are workstation tools. Generated JavaScript,
declarations and build metadata belong in dist/.
