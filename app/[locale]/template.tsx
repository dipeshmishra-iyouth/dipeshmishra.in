import { ViewTransition, type ReactNode } from "react";

/** A template remounts on every navigation, so each page fades out and the next fades in; the header and footer live in the layout and stay put. */
export default function Template({ children }: { children: ReactNode }) {
  return <ViewTransition>{children}</ViewTransition>;
}
