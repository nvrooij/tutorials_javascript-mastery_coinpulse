"use client";

import Image from "next/image";
import Link from "next/link";

import { LINKS } from "@/config/links";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const Header = () => {
  const pathname = usePathname();
  return (
    <header>
      <div className="main-container inner">
        <Link href={LINKS.home}>
          <Image
            src={"/logo.svg"}
            alt="CoinPulse logo"
            width={132}
            height={40}
          />
        </Link>

        <nav>
          <Link
            href={LINKS.home}
            className={cn("nav-link", {
              "is-active": pathname === LINKS.home,
              "is-home": true,
            })}
          >
            Home
          </Link>
          <p>Search Modal</p>
          <Link
            href={LINKS.coins}
            className={cn("nav-link", {
              "is-active": pathname === LINKS.coins,
            })}
          >
            Coins
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
