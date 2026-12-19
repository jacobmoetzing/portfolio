import NotFound from "@/components/NotFound";

// Every unknown address. proxy.js sets the 404 status.
export const metadata = { robots: { index: false }, alternates: null };

export default function Missing() {
  return <NotFound lang="de" />;
}
