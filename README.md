# `@lucid-softworks/object-has-own`

Check string or symbol ownership without consulting the prototype chain, and
narrow an otherwise unknown object to contain the checked key.

```ts
import { hasOwn } from "@lucid-softworks/object-has-own";

const value: object = { id: "user-1" };
if (hasOwn(value, "id")) {
  value.id; // unknown
}
```
