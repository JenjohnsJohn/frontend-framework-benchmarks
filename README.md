# frontend-framework-benchmarks

Browser benchmark harness for repeatable mounting and teardown.

**Developer preview · MIT**

Implement mount for each framework. Resolve after the same visible render boundary and return a teardown function. One warm-up is excluded. No framework ranking is supplied.

Use Node 22 or newer. The test file doubles as a runnable example.

## Check locally

```sh
node --test test.mjs
```

See [next steps](ROADMAP.md) and [contribution guidance](CONTRIBUTING.md).
