import { Result } from "neverthrow";
import type { BaseIssue, BaseSchema } from "valibot";
import * as v from "valibot";

export class JsonParseError {}

export const toJson = Result.fromThrowable(
  (data: string) => JSON.parse(data),
  () => new JsonParseError()
);

export const vParse = <
  const TSchema extends BaseSchema<unknown, unknown, BaseIssue<unknown>>
>(
  schema: TSchema
) =>
  Result.fromThrowable(
    (data: unknown) => v.parse(schema, data) as v.InferInput<typeof schema>
  );
