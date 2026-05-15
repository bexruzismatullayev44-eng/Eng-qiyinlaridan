"use client";

import { useRouter } from "next/navigation";
import { useIsAdmin } from "@/lib/useIsAdmin";

export default function CTASection() {
  const router = useRouter();
  const { isAdmin, hydrated } = useIsAdmin();

  return (
    <section className="bg-gradient-to-r from-blue-700 via-blue-500 to-blue-300 px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="mb-4 text-4xl font-bold leading-tight text-white">
          Ready to Advance <br /> Your Career?
        </h2>

        <p className="mx-auto mb-10 max-w-md text-sm leading-relaxed text-violet-100">
          Discover hundreds of job opportunities from leading companies. Start
          your journey to your next role today.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => router.push("/jobs")}
            className="rounded-lg border border-white px-6 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-white hover:text-blue-700"
          >
            Explore Jobs
          </button>

          {hydrated && isAdmin ? (
            <button
              type="button"
              onClick={() => router.push("/admin/create-job")}
              className="rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-blue-700 shadow-md transition-all duration-300 hover:scale-105 hover:bg-blue-100"
            >
              Post a Job
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}