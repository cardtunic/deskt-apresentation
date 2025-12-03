import * as v from "valibot";

export const setCurrentSlideMessage = v.object({
  event: v.literal("set-current-slide"),
  slideIdx: v.number(),
});

export type SetCurrentSlideMessage = v.InferInput<
  typeof setCurrentSlideMessage
>;

export const joinMessage = v.object({
  event: v.literal("join"),
});

export type JoinMessage = v.InferInput<typeof joinMessage>;

export const slideSettedMesasge = v.object({
  event: v.literal("slide-setted"),
  slideIdx: v.number(),
});

export type SlideSettedMessage = v.InferInput<typeof slideSettedMesasge>;

export const joinMessageResponse = v.object({
  event: v.literal("joined"),
});

export type JoinResponse = v.InferInput<typeof joinMessageResponse>;

export const message = v.union([
  setCurrentSlideMessage,
  slideSettedMesasge,
  joinMessage,
  joinMessageResponse,
]);
export type Message = v.InferInput<typeof message>;
