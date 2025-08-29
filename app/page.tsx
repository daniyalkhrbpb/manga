// app/page.tsx
import Image from "next/image";
import { Banner } from "@/components/home/Banner";
import { IconNav } from "@/components/home/IconNav";
import { BookListCard } from "@/components/manga/BookListCard";
import { FeaturedGridCard } from "@/components/manga/FeaturedGridCard";
import { RankingComponent } from "@/components/manga/RankingComponent";
import { TrendingMangaCard } from "@/components/manga/TrendingMangaCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Carousel } from "@/components/ui/Carousel";
import { HOME_PAGE_SECTIONS } from "@/lib/data";
import { Book, Manga } from "@/lib/types";

export default function HomePage() {
  const PromoBanner = () => (
    <div className="my-2.5 px-3">
        <a href="#">
            <Image
              className="w-full h-auto"
              src="https://css99tel.cdndm5.com/v202508200911/dm5/images/mobile/ad-center.png"
              alt="Promo Ad"
              width={600} height={100}
            />
        </a>
    </div>
  );

  return (
    <main>
      <Banner />
      <div className="relative z-10 mt-[-20px] bg-white">
        <IconNav />
        <PromoBanner />

        <div className="flex flex-col gap-2.5">
          {HOME_PAGE_SECTIONS.map((section) => (
            <section key={section.title} className="pt-3.5 border-t border-gray-100">
              <div className="px-3">
                {section.type !== 'ranking-tabs' && (
                  <SectionHeader title={section.title} moreHref={section.moreHref || '#'} />
                )}
              </div>

              <div className="mt-2.5">
                {section.type === 'grid-carousel' && section.mangas && (
                  <Carousel mode="grouped" itemsPerGroup={4} gridCols={2}>
                    {section.mangas.map((manga: Manga) => <FeaturedGridCard key={manga.id} manga={manga} />)}
                  </Carousel>
                )}
                {section.type === 'vertical-carousel' && section.mangas && (
                  <Carousel mode="freeflow">
                    {section.mangas.map((manga: Manga) => <TrendingMangaCard key={manga.id} manga={manga} />)}
                  </Carousel>
                )}
                {section.type === 'book-carousel' && section.books && (
                   <Carousel mode="freeflow">
                    {section.books.map((book: Book) => <BookListCard key={book.id} book={book} />)}
                  </Carousel>
                )}
                {section.type === 'ranking-tabs' && section.ranks && (
                  <div className="px-3">
                    <RankingComponent data={section.ranks} />
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}