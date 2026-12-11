# Signature Language

Signature Language is a notation used to describe function and method signatures in documentation.

It is intended exclusively for documentation and is **not a replacement for TypeScript syntax** in source code.

## Syntax rules

1. # Object and Global names
An object and a global property keep their original names

```ts
Array
Object
String
MyCustomObject
window
process
```

2. # Static Properties
Static object properties keep their name, and are accessed like any other static object property

```ts
Array.isArray
Object.assign
String.raw
MyCustomObject.myCustomProperty
```

3. # Instance and Prototype Properties 
Properties belonging to an object's instances or prototype must be preceded by .#..

```ts
Array.#.slice
Object.#.hasOwnProperty
String.#.toLowerCase
MysCustomObject.#.myInstanceProperty
```

4. Generics

Objects with type parameters used by their prototypes must replace .#. with <...>.

All type parameters must be included, with their constraints specified using the parameter name, followed by :, followed by the constraint.

Functions with type parameters must follow this convention as well

```ts
Array.<T>.slice
MyCustomObject<T: string>.myMethod
MyCustomObject<T: string, U: number>.myMethod
customFunction<T : unknown[]>
```

5. Parameters