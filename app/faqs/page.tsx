import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import QuestionList from "@/components/QuestionList";
import { FAQ_GROUPS } from "@/lib/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Questions About Electricians and Certificates | Erga",
  description:
    "Answers about booking an electrician, the callout fee, electrical compliance certificates and renting through Erga.",
  path: "/faqs",
  picture: "faqs",
});

export default function FAQsPage() {
  return (
    <>
      <PageBanner
        title="Common questions"
        picture="faqs"
        subtitle="Booking, the callout fee, certificates and renting."
        breadcrumbs={[{ label: "Common questions" }]}
      />
      <section className="band run bg-white">
        <div className="wrap grid gap-16 lg:gap-24">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title} className="split">
              <h2 className="display-md run-tap">{group.title}</h2>
              <QuestionList items={group.items} />
            </div>
          ))}
        </div>
      </section>
      <section className="band bg-navy text-white">
        <div className="wrap grid justify-items-start gap-7">
          <h2 className="display-lg">Not answered here?</h2>
          <Link href="/contact" className="btn btn-gold">
            Ask us
          </Link>
        </div>
      </section>
    </>
  );
}
