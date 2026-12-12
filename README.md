Signature Primitives

Signature Language uses compact notations to represent parameter names and types. These notations replace the usual name: type syntax, making signatures shorter while retaining useful type information.

For example:

```ts
// TypeScript
function greet(name: string, age: number, active: boolean): void;

// Signature Language
greet("name", +age-, !active);
```

See [SIGNATURE.md](SIGNATURE.md) for the formal language specification.