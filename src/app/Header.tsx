import { Suspense } from "react";
import GlobalSearch from "@/components/GlobalSearch";

export default function Header() {
  return (
    <header className="sticky top-0 flex bg-datacite-blue-dark items-center justify-center gap-6 px-6 py-4">
      {/* <H1 className="w-max shrink-0">
        <Link href="/" prefetch>
          <Image src={logo} alt="DataCite logo" height={35} className="" />
        </Link>
      </H1> */}
      <Suspense
        fallback={
          <div className="flex min-w-0 flex-1 justify-center h-10 w-full" />
        }
      >
        <GlobalSearch />
      </Suspense>
    </header>
  );
}
