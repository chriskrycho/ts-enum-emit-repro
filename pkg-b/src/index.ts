import { AnEnum, type Key, type Val } from "pkg-a";

type Assignability<T extends AnEnum> = T;
// Across packages, though, and more specifically *once declaration emit is
// involved*, the check against the key type fails, because at declaration, the
// key type is no longer the enum, but the string values *from* the enum. (If
// the enum has numeric values, the same applies, _mutatis mutandis_.)
type DemoFails<T extends Key> = Assignability<T>;

// Meanwhile, as expected, the check against the value
type DemoSucceeds<T extends Val> = Assignability<T>;
