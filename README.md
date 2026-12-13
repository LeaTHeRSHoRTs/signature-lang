Signature.Lang

Signature.Lang uses compact notations to represent parameter names and types. These notations replace the usual name: type syntax, making signatures shorter while retaining useful type information.

It is not a new language that can be used in JavaScript or TypeScript, it is just a way to specify types in a simple way.

For example:

```ts
// TypeScript
function greet(name: string, age: number, active: boolean): void;

// Signature Language
greet("name", +age-, !active);
```

See [SIGNATURE.md](SIGNATURE.md) for the formal language specification.