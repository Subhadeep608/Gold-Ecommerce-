import { useState } from "react";
import Container from "../common/Container.jsx";
import { Menu } from "lucide-react";
import SearchBar from "./header/SearchBar.jsx";
import NavBar from "./header/NavBar.jsx";
import MobileMenu from "./header/MobileMenu.jsx";
import HeaderActions from "./header/HeaderActions.jsx";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <>
      <div className="bg-ink px-4 py-2 text-center text-xs tracking-wider text-gold-100 py-2.5">
        Free insured shipping on orders above ₹10,000 · BIS Hallmarked Jewellery
      </div>
      <header className="sticky top-0 z-40 bg-white shadow-sm">
        <Container className="flex items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="rounded-full p-2 hover:bg-gold-50 xl:hidden"
            >
              <Menu size={24} />
            </button>
            <img src="/siteImage/logo.avif" alt="this is website logo" className="h-[45px] w-auto"/>
          </div>

          <div className="hidden max-w-xl flex-1 md:block">
            <SearchBar />
          </div>

          {/* Phase 6 and 7 will pass the real counts here */}
          <HeaderActions wishlistCount={0} cartCount={0} />
        </  Container>

        {/* Search on its own row on mobile */}
        <div className="px-4 pb-3 md:hidden">
          <SearchBar />
        </div>

        <NavBar />
      </header>
      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
