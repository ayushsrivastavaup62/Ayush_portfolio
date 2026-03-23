declare module 'gsap/SplitText' {
  class SplitText {
    constructor(element: Element | string | string[], options?: any);
    chars?: Element[];
    words?: Element[];
    lines?: Element[];
    revert?(): void;
  }
  
  export = SplitText;
}

declare module 'gsap/ScrollSmoother' {
  class ScrollSmoother {
    static create(options: any): ScrollSmoother;
    paused(value?: boolean): ScrollSmoother | boolean;
    scrollTo(target: any, options?: any): ScrollSmoother;
    effects(): any;
    refresh(): void;
    kill(): void;
  }
  
  export = ScrollSmoother;
}
