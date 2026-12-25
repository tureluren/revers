// Joins class names and skips what is not there.
// cx :: (String | Boolean | Null | Undefined, ...) -> String
export const cx = (...names) => names.filter(Boolean).join(" ");
