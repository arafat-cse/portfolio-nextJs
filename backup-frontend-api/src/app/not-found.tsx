import Link from "next/link";
import { PageHeader } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <PageHeader title="Page not found" intro="The link may be old, or the page was moved." />
      <div className="wrap pb-24">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
      </div>
    </>
  );
}
