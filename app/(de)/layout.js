import RootLayout from "@/components/RootLayout";
import { pageMetadata } from "@/lib/content";

export const metadata = pageMetadata("de");
export { viewport } from "@/lib/viewport";

export default function Layout({ children }) {
  return <RootLayout lang="de">{children}</RootLayout>;
}
