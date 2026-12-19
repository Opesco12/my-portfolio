import type { ReactNode } from "react";

type HighlightProps = {
  children: ReactNode;
};

const Highlight = ({ children }: HighlightProps) => (
  <span className="bg-night px-[0.2em] py-[0.1em] text-cream [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
    {children}
  </span>
);

export default Highlight;
