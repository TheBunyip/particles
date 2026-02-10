// functions that return an eased value from a normalised value

export type EasingFunction = (t: number) => number;

export function noEasing(t: number) {
  return 1;
}

export function linear(t: number) {
  return t;
}

export function easeIn(t: number) {
  return t * t;
}

export function easeOut(t: number) {
  return t * (2 - t);
}

export function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}

export function easeOutIn(t: number) {
  return t < 0.5 ? 2 * t * (2 - t) : -1 + 2 * (2 - t) * t;
}

// an enum to represent the different types of easing functions
export enum EasingType {
  NoEasing,
  Linear,
  EaseIn,
  EaseOut,
  EaseInOut,
  EaseOutIn,
}

// a function that returns an easing function based on the easing type
export function getEasingFunction(type: EasingType): EasingFunction {
  switch (type) {
    case EasingType.NoEasing:
      return noEasing;
    case EasingType.Linear:
      return linear;
    case EasingType.EaseIn:
      return easeIn;
    case EasingType.EaseOut:
      return easeOut;
    case EasingType.EaseInOut:
      return easeInOut;
    case EasingType.EaseOutIn:
      return easeOutIn;
  }
}
