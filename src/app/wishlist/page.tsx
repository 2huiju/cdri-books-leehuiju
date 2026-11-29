import type { Metadata } from "next";

import { WishlistSection } from "@/features/wishlist";
import { PageContainer } from "@/shared/layout";

export const metadata: Metadata = {
  title: "내가 찜한 책",
};

export default function WishlistPage() {
  return (
    <PageContainer>
      <WishlistSection />
    </PageContainer>
  );
}
