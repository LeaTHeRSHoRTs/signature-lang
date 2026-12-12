# Signature Language

Signature Language is a notation used to describe function and method signatures in documentation.

This transformation document specification is for JavaScript and TypeScript only.

It is intended exclusively for documentation and is **not a replacement for TypeScript syntax** in source code.

## Syntax rules

### Formation

Every function and property is first reduced into a common form derived from its declaration and assignable value.
For example, the `splice` property on the `Array` prototype has an assignable property of `Array.prototype.splice`. Therefore, its assignable value is `Array.prototype.splice`.
Furthermore, the `splice` method has a declaration with the following signature:

```ts
splice(start: number, deleteCount?: number): T[];
```

Combining these produces the base signature to transform:

```ts
Array.prototype.splice(start: number, deleteCount?: number): T[];
```

For global functions and properties defined by the user, the assignable property is simply their name, without an interface or object prefix.

### 1. Names
- Parameter names are omitted by default
- Special parameter notation is used with primitives to retain parameter names, but it is optional.
- When no special parameter notation is available, but a parameter name is needed for clarity, names are kept as-is and should preferably be no longer than 5 characters.
- Type predicates and assertion signatures may retain their original parameter name or use a different name if the function has only one parameter.
- If the function has multiple parameters, type predicates and assertion signatures must use paramX, where X is the parameter's 1-based position.
- Primitive parameter notation may not be used with array, union, or intersection types.

For the list of primitive parameter notations, see [SIGNATURE-PRIMITIVES.md](SIGNATURE-PRIMITIVES.md)

```ts
Math.random(): number;
Array.prototype.slice(+start-?, +end-?): T[];
Array.prototype.reduce((prev: T, T, +index-, T[]) => T): T;
Array.prototype.reduce((prev: T, T, +index-, T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T extends {}, U>(T, U): T & U;
String.prototype.replace("search", "replacement"): string;
Window.prototype.alert("message"): void;
Process.prototype.exit(+code-?): never;
Math.max(...number[]): number;
parse(value: string | number): string;
merge<T, U>(T, U): T & U;
assert(*value*): asserts value;
```

### 2. Instance and Prototype Properties 
The prototype keyword is replaced with `#` in the value part of the signature when the property is on the instance.

```ts
Math.random(): number;
Array.#.slice(+start-?, +end-?): T[];
Array.#.reduce((prev: T, T, +index-, T[]) => T): T;
Array.#.reduce((prev: T, T, +index-, T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T extends {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message"): void;
Process.#.exit(+code-?): never;
Math.max(...number[]): number;
parse(value: string | number): string;
merge<T, U>(T, U): T & U;
assert(*value*): asserts value;
```

### 3. Generics

Objects with type parameters used by their prototypes must replace # with <...>. All type parameters must be included, with their constraints specified after their respective parameter names using :.

```ts
Math.random(): number;
Array.<T>.slice(+start-?, +end-?): T[];
Array.<T>.reduce((prev: T, T, +index-, T[]) => T): T;
Array.<T>.reduce((prev: T, T, +index-, T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T : {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message"): void;
Process.#.exit(+code-?): never;
Math.max(...number[]): number;
parse(value: string | number): string;
merge<T, U>(T, U): T & U;
assert(*value*): asserts value;
```

### 4. Return types

Return types are retained as usual in Signature Language, with the exception of `void` and `never` returns.
- `: void` collapses into `;`
- `: never` collapses into `!`

```ts
Math.random(): number;
Array.<T>.slice(+start-?, +end-?): T[];
Array.<T>.reduce((prev: T, T, +index-, T[]) => T): T;
Array.<T>.reduce((prev: T, T, +index-, T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T : {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message");
Process.#.exit(+code-?)!
Math.max(...number[]): number;
parse(value: string | number): string;
merge<T, U>(T, U): T & U;
assert(*value*): asserts value;
```

### 7. Overloads
