import { notFound } from "next/navigation";

/** Any address that is not a page shows the branded not-found screen. */
export default function CatchAll() {
  notFound();
}
