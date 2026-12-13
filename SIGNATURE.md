# Signature.Lang

Signature.Lang is a notation used to describe function and method signatures in documentation.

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
- Parameter names are required by default.
- Special parameter notation may be used with primitive types to retain parameter names without requiring type annotations.
- When the parameter's type is explicitly named, its parameter name may be omitted.
- When special parameter notation is unavailable but a parameter name is needed for clarity, the original name is retained. Names should preferably be no longer than 5 characters.
- Type predicates and assertion signatures may retain their original parameter name or use a different name when the function has only one parameter.
- When the function has multiple parameters, type predicates and assertion signatures must use paramX, where X is the parameter's 1-based position.
- Primitive parameter notation may not be used with array, union, or intersection types.

For the list of primitive parameter notations, see [SIGNATURE-PRIMITIVES.md](SIGNATURE-PRIMITIVES.md)

```ts
Math.random(): number;
Array.prototype.slice(+start-?, +end-?): T[];
Array.prototype.reduce((prev: T, curr: T, +index-, arr: T[]) => T): T;
Array.prototype.reduce((prev: T, curr: T, +index-, arr: T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T extends {}, U>(T, U): T & U;
String.prototype.replace("search", "replacement"): string;
Window.prototype.alert("message"): void;
Process.prototype.exit(+code-?): never;
Math.max(...values: number[]): number;
parse(value: string | number): string;
merge<T, U>(a: T, b: U): T & U;
assert(*value*): asserts value;
```

### 2. Instance and Prototype Properties 
The prototype keyword is replaced with `#` in the value part of the signature when the property is on the instance.

```ts
Math.random(): number;
Array.#.slice(+start-?, +end-?): T[];
Array.#.reduce((prev: T, curr: T, +index-, arr: T[]) => T): T;
Array.#.reduce((prev: T, curr: T, +index-, arr: T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T extends {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message"): void;
Process.#.exit(+code-?): never;
Math.max(...values: number[]): number;
parse(value: string | number): string;
merge<T, U>(a: T, b: U): T & U;
assert(*value*): asserts value;
```

### 3. Generics

Objects with type parameters used by their prototypes must replace # with <...>. All type parameters must be included, with their constraints specified after their respective parameter names using :.

```ts
Math.random(): number;
Array.<T>.slice(+start-?, +end-?): T[];
Array.<T>.reduce((prev: T, curr: T, +index-, arr: T[]) => T): T;
Array.<T>.reduce((prev: T, curr: T, +index-, arr: T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T : {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message"): void;
Process.#.exit(+code-?): never;
Math.max(...values: number[]): number;
parse(value: string | number): string;
merge<T, U>(a: T, b: U): T & U;
assert(*value*): asserts value;
```

### 4. Return types and functions

Return types are retained as usual in Signature.Lang, with the exception of `void` and `never` returns.
- `: void` collapses into `;`
- `: never` collapses into `!`
- `: asserts x` collapses into `; x`

Functions in signature lang can have the parentheses omitted if they satisfy these conditions:
- They are a parameter to the functions
- They only have 1 parameter

```ts
Math.random(): number;
Array.<T>.slice(+start-?, +end-?): T[];
Array.<T>.reduce((prev: T, curr: T, +index-, arr: T[]) => T): T;
Array.<T>.reduce((prev: T, curr: T, +index-, arr: T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T : {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message");
Process.#.exit(+code-?)!
Math.max(...values: number[]): number;
parse(value: string | number): string;
merge<T, U>(a: T, b: U): T & U;
assert(*value*); value;
```

### 5. Overloads

Overloads with identical return types are distinguished using :x at the end of the signature, where x is a 1-based index.

The indices follow the original TypeScript overload declaration order, from first to last. This order is significant because TypeScript checks overloads in declaration order.

```ts
Math.random(): number;
Array.<T>.slice(+start-?, +end-?): T[];
Array.<T>.reduce:1((prev: T, curr: T, +index-, arr: T[]) => T): T;
Array.<T>.reduce:2((prev: T, curr: T, +index-, arr: T[]) => T, init: T): T;
Array.isArray(*value*): value is any[];
Object.assign<T : {}, U>(T, U): T & U;
String.#.replace("search", "replacement"): string;
Window.#.alert("message");
Process.#.exit(+code-?)!
Math.max(...values: number[]): number;
parse(value: string | number): string;
merge<T, U>(a: T, b: U): T & U;
assert(*value*); value;
```

## Extra rules 

### Advanced types

Conditional types are reduced, as the `:` symbol for extends conflicts with the branch separator for conditional types.
The syntax for condition types will be transformed as follows:

```ts
// Normal Syntax
type Example1 = T extends U ? V : V;

// Signature.Lang syntax
type Example2 = T : U ? V / W;
```