import type { ReactNode } from "react";

type Props = {
  title: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function Frame({ title, children, footer }: Props) {
  return (
    <div className="s">
      <h2 className="s__title">{title}</h2>
      <div className="s__body">{children}</div>
      {footer && <div className="s__footer">{footer}</div>}
    </div>
  );
}
