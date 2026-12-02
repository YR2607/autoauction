import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { ArabicStar, SectionHeading } from "@/components/ui/arabic-accent";
import {
  liveAuctionCards,
  upcomingAuctionCards,
  buyNowCards,
  listVehicles,
  distinctMakes,
} from "@/features/vehicles/queries";
import { Search } from "lucide-react";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const live = liveAuctionCards(8);
  const upcoming = upcomingAuctionCards(4);
  const buyNow = buyNowCards(4);
  const featured = listVehicles({ perPage: 8, sort: "newest" }).items;
  const makes = distinctMakes();

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 25 }, (_, i) => currentYear - i);

  return (
    <div className="min-h-screen bg-[#f2eee6] text-[#1e293b]">
      <SiteHeader />

      <main>
        <div className="relative overflow-hidden border-b-4 border-[#d5aa48] bg-[#071f35] text-white">
          <div aria-hidden="true" className="mashrabiya-lattice absolute inset-0 opacity-35" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d5aa48] to-transparent" />
          <div className="relative mx-auto max-w-7xl px-3 py-5 sm:px-6">
            <div className="border border-[#31516a] bg-[#051a2e]/95 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex items-center justify-between border-b border-[#d5aa48]/20 pb-2">
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-[#e5c878]" />
                  <div>
                    <h1 className="text-sm font-bold uppercase tracking-wider text-white">
                      Vehicle Finder
                    </h1>
                    <p lang="ar" className="arabic-accent mt-0.5 text-[11px] leading-none text-[#d5aa48]/80">
                      البحث عن المركبات
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-[#86efac] font-bold">
                  Active Catalog
                </span>
              </div>

              <form action="/vehicles" method="GET" className="space-y-3">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 items-end">
                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#cbd5e1] mb-1">
                      Make
                    </label>
                    <select
                      name="make"
                      defaultValue=""
                      className="h-9 w-full border border-[#0b3b60] bg-[#072a47] px-2 text-xs font-semibold text-white focus:border-[#ffb81c] focus:outline-none"
                    >
                      <option value="">All Makes</option>
                      {makes.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#cbd5e1] mb-1">
                      Sale Type
                    </label>
                    <select
                      name="saleType"
                      defaultValue=""
                      className="h-9 w-full border border-[#0b3b60] bg-[#072a47] px-2 text-xs font-semibold text-white focus:border-[#ffb81c] focus:outline-none"
                    >
                      <option value="">All Types</option>
                      <option value="AUCTION">Live Auction</option>
                      <option value="BUY_NOW">Buy It Now</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#cbd5e1] mb-1">
                      Year From
                    </label>
                    <select
                      name="yearFrom"
                      defaultValue=""
                      className="h-9 w-full border border-[#0b3b60] bg-[#072a47] px-2 text-xs font-semibold text-white focus:border-[#ffb81c] focus:outline-none"
                    >
                      <option value="">Any</option>
                      {years.slice(0, 16).map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase text-[#cbd5e1] mb-1">
                      Year To
                    </label>
                    <select
                      name="yearTo"
                      defaultValue=""
                      className="h-9 w-full border border-[#0b3b60] bg-[#072a47] px-2 text-xs font-semibold text-white focus:border-[#ffb81c] focus:outline-none"
                    >
                      <option value="">{currentYear}</option>
                      {years.slice(0, 16).map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold uppercase text-[#cbd5e1] mb-1">
                      Keyword or Lot Number
                    </label>
                    <input
                      type="text"
                      name="q"
                      placeholder="Model, VIN or Lot"
                      className="h-9 w-full border border-[#0b3b60] bg-[#072a47] px-2.5 text-xs text-white placeholder:text-[#64748b] focus:border-[#ffb81c] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2.5 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Link
                      href="/vehicles?saleType=BUY_NOW"
                      className="text-[#ffb81c] hover:underline font-bold"
                    >
                      Buy It Now
                    </Link>
                    <span className="text-[#64748b]">|</span>
                    <Link
                      href="/vehicles?auctionStatus=LIVE"
                      className="text-[#fca5a5] hover:underline font-bold"
                    >
                      Live Auctions
                    </Link>
                    <span className="text-[#64748b]">|</span>
                    <Link
                      href="/vehicles"
                      className="text-[#cbd5e1] hover:underline"
                    >
                      All Vehicles
                    </Link>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-[#ffb81c] px-6 py-2 text-xs font-bold uppercase tracking-wider text-[#051a2e] hover:bg-[#e5a519] cursor-pointer"
                  >
                    Search Vehicles
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="border-b border-[#e3d5b8] bg-[#fbf8f1] py-2">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-3 sm:px-6 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#0b3b60] uppercase">
                Categories:
              </span>
              <span lang="ar" className="arabic-accent text-[12px] font-semibold text-[#9a6b25]">
                الفئات
              </span>
              <div className="flex flex-wrap items-center gap-2 font-semibold text-[#0b3b60]">
                <Link href="/vehicles?bodyType=Sedan" className="hover:underline">
                  Sedans
                </Link>
                <span className="text-[#cbd5e1]">|</span>
                <Link href="/vehicles?bodyType=SUV" className="hover:underline">
                  SUVs
                </Link>
                <span className="text-[#cbd5e1]">|</span>
                <Link href="/vehicles?bodyType=Coupe" className="hover:underline">
                  Coupes
                </Link>
                <span className="text-[#cbd5e1]">|</span>
                <Link href="/vehicles?fuelType=Electric" className="hover:underline">
                  Electric
                </Link>
                <span className="text-[#cbd5e1]">|</span>
                <Link href="/vehicles?saleType=BUY_NOW" className="hover:underline text-[#b45309] font-bold">
                  Buy It Now
                </Link>
                <span className="text-[#cbd5e1]">|</span>
                <Link href="/vehicles?auctionStatus=LIVE" className="hover:underline text-[#cc0000] font-bold">
                  Live Auctions
                </Link>
              </div>
            </div>
            <Link href="/vehicles" className="font-bold text-[#0b3b60] hover:underline">
              View All Inventory
            </Link>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-3 sm:px-6 pt-5 pb-2">
          <div className="border border-[#d8c9aa] bg-[#fffdf8] shadow-[0_1px_0_rgba(154,107,37,0.08)]">
            <div className="flex items-center justify-between px-4 py-3">
              <SectionHeading title="Live Auctions" arabic="المزادات المباشرة" />
              <Link
                href="/auctions"
                className="text-xs font-bold text-[#0b3b60] hover:underline"
              >
                View All ({live.length})
              </Link>
            </div>

            <div className="p-3">
              {live.length === 0 ? (
                <div className="border border-dashed border-[#d8c9aa] p-4 text-center text-xs text-[#64748b]">
                  No live auctions active right now.
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {live.map((v) => (
                    <VehicleCard key={v.id} v={v} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {buyNow.length > 0 && (
          <section className="mx-auto max-w-7xl px-3 sm:px-6 py-2">
            <div className="border border-[#d8c9aa] bg-[#fffdf8] shadow-[0_1px_0_rgba(154,107,37,0.08)]">
              <div className="flex items-center justify-between px-4 py-3">
                <SectionHeading title="Buy It Now" arabic="اشترِ الآن" />
                <Link
                  href="/buy-now"
                  className="text-xs font-bold text-[#0b3b60] hover:underline"
                >
                  View All ({buyNow.length})
                </Link>
              </div>

              <div className="p-3">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {buyNow.map((v) => (
                    <VehicleCard key={v.id} v={v} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {upcoming.length > 0 && (
          <section className="mx-auto max-w-7xl px-3 sm:px-6 py-2">
            <div className="border border-[#d8c9aa] bg-[#fffdf8] shadow-[0_1px_0_rgba(154,107,37,0.08)]">
              <div className="flex items-center justify-between px-4 py-3">
                <SectionHeading title="Upcoming Auctions" arabic="المزادات القادمة" />
                <Link
                  href="/auctions"
                  className="text-xs font-bold text-[#0b3b60] hover:underline"
                >
                  Auction Calendar
                </Link>
              </div>

              <div className="p-3">
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {upcoming.map((v) => (
                    <VehicleCard key={v.id} v={v} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        <section className="mx-auto max-w-7xl px-3 sm:px-6 py-2">
          <div className="border border-[#d8c9aa] bg-[#fffdf8] shadow-[0_1px_0_rgba(154,107,37,0.08)]">
            <div className="flex items-center justify-between px-4 py-3">
              <SectionHeading title="Featured Inventory" arabic="المخزون المميز" />
              <Link
                href="/vehicles"
                className="text-xs font-bold text-[#0b3b60] hover:underline"
              >
                All Inventory ({featured.length})
              </Link>
            </div>

            <div className="p-3">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {featured.map((v) => (
                  <VehicleCard key={v.id} v={v} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {makes.length > 0 && (
          <section className="mx-auto max-w-7xl px-3 sm:px-6 py-2">
            <div className="border border-[#d8c9aa] bg-[#fffdf8] shadow-[0_1px_0_rgba(154,107,37,0.08)] p-3.5">
              <div className="flex items-center justify-between pb-1 mb-2">
                <div className="flex items-center gap-2">
                  <ArabicStar className="islamic-star-sm text-[#b9872f]" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0b3b60]">
                    Popular Makes
                  </h3>
                  <span lang="ar" className="arabic-accent text-[12px] leading-none text-[#9a6b25]">
                    الماركات الشائعة
                  </span>
                </div>
                <Link href="/vehicles" className="text-xs font-bold text-[#0b3b60] hover:underline">
                  All Makes
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
                {makes.map((mk) => (
                  <Link
                    key={mk}
                    href={`/vehicles?make=${encodeURIComponent(mk)}`}
                    className="font-bold text-[#0b3b60] hover:underline"
                  >
                    {mk}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

      </main>

      <SiteFooter />
    </div>
  );
}
