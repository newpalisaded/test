import Image from "next/image";

import type { Review } from "@/lib/types";

type ReviewsProps = {
  reviews: Review[];
};

export function Reviews({ reviews }: ReviewsProps) {
  return (
    <section className="rounded-lg border border-fp-border bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-fp-dark">Customer Reviews</h2>
        <span className="rounded bg-fp-light-bg px-2 py-0.5 text-[10px] font-medium text-fp-gray">
          Verified buyers
        </span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-md border border-fp-border p-4">
            <div className="flex items-center gap-3">
              <Image
                alt={`${review.nickname} avatar`}
                className="rounded-full"
                height={36}
                src={review.avatarUrl}
                width={36}
              />
              <div>
                <h3 className="text-sm font-semibold text-fp-dark">{review.nickname}</h3>
                <p className="text-xs text-amber-500">{"★".repeat(review.rating)}</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-5 text-fp-gray">&ldquo;{review.quote}&rdquo;</p>
          </article>
        ))}
      </div>
    </section>
  );
}
