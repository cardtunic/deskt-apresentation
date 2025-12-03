import * as v from "valibot";

const env = v.parse(
  v.object({
    PORT: v.optional(v.pipe(v.string(), v.transform(Number)), "3000"),
  }),
  process.env
);

export default env;
