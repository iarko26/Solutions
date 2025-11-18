# TypeScript: Interface vs Type এবং Union/Intersection টাইপের ব্যবহার

## Interface আর Type-এর মধ্যে পার্থক্য

TypeScript-এ `interface` এবং `type` দুটোই object-এর structure define করতে ব্যবহৃত হয়, তবে কিছু পার্থক্য আছে:

- **Extending:** `interface` সহজে extend করা যায় (inheritance), আবার multiple interface-ও extend করা যায়। `type`-এ intersection (&) দিয়ে combine করা যায়।
- **Declaration merging:** একাধিকবার একই নামে `interface` declare করলে, এগুলো merge হয়ে যায়। `type`-এ এটা হয় না।
- **Use cases:** `interface` সাধারণত object shape বা class-এর জন্য, আর `type` ব্যবহার হয় union, intersection, primitive, tuple ইত্যাদির জন্য।

**উদাহরণ:**

```typescript
// Interface
interface User {
  id: number;
  name: string;
}

// Type
type Product = {
  id: number;
  price: number;
};

// Interface extend করা
interface Admin extends User {
  role: string;
}

// Type intersection
type DiscountedProduct = Product & { discount: number };
```

---

## Union এবং Intersection টাইপের ব্যবহার

### Union Type (`|`)
একটি ভ্যারিয়েবল একাধিক টাইপের যেকোনো একটি হতে পারে।

```typescript
type Status = "active" | "inactive" | "pending";
let userStatus: Status = "active"; // "inactive" বা "pending" ও হতে পারে

type Value = string | number;
let input: Value = 42;
input = "hello";
```

### Intersection Type (`&`)
একাধিক টাইপের সব প্রপার্টি একত্রে পায়।

```typescript
interface Person {
  name: string;
}

interface Employee {
  employeeId: number;
}

type Staff = Person & Employee;

const staffMember: Staff = {
  name: "Rahim",
  employeeId: 101
};
```

**সংক্ষেপে:**  
- `interface` object structure ও class-এর জন্য ভালো, extend/merge করা যায়  
- `type` flexible, union/intersection/primitive/tuple define করা যায়  
- Union (`|`) = "অথবা", Intersection (`&`) = "এবং"