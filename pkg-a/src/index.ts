export enum AnEnum {
  A = "a",
}

const SomeRecord = {
  [AnEnum.A]: AnEnum.A,
} as const;

export type Key = keyof typeof SomeRecord;
export type Val = (typeof SomeRecord)[keyof typeof SomeRecord];

type Assignability<T extends AnEnum> = T;

// Within the module, using the key type passes, because TS retains the fact
// that the key type is the enum type.
type DemoFails<T extends Key> = Assignability<T>;
// As expected, the same is true for the value type.
type DemoSucceeds<T extends Val> = Assignability<T>;
