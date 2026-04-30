import Image from "next/image";

import type { Review } from "@/lib/types";

type ReviewsProps = {
  reviews: Review[];
};

export function Reviews({ reviews }: ReviewsProps) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Demo review feed
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Customer Reviews</h2>
        </div>
        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
          Seeded content
        </span>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {reviews.map((review) => (
          <article key={review.id} className="rounded-2xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <Image
                alt={`${review.nickname} avatar`}
                className="rounded-full"
                height={48}
                src={review.avatarUrl}
                width={48}
              />
              <div>
                <h3 className="font-semibold text-slate-950">{review.nickname}</h3>
                <p className="text-amber-500">{"★".repeat(review.rating)}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-6 text-slate-600">&ldquo;{review.quote}&rdquo;</p>
          </article>
        ))}
      </div>
    </section>
  );
}
