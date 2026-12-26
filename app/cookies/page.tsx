import { Block, LegalPage } from "@/components/Legal";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cookie Policy | Erga",
  description:
    "How Erga uses cookies and similar identifiers, including analytics from Google Analytics 4 and Microsoft Clarity.",
  path: "/cookies",
  picture: "cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage picture="cookies" title="Cookie Policy" updated="26 December 2026">
      <Block title="What Are Cookies">
        Cookies are small text files placed on your device when you
        visit a website. They are commonly used to make websites work,
        remember preferences, and provide analytics.
      </Block>

      <Block title="How We Use Cookies">
        www.erga.co.za is a content website with no login, no
        personalised dashboards, and no advertising. We use a small
        number of <strong>functional cookies</strong> necessary for
        basic site operation, for example, to maintain the state
        of the navigation menu or to support secure page delivery via
        our hosting platform. If you accept, we also use analytics
        cookies and identifiers from Google Analytics 4 and Microsoft
        Clarity to understand how the site is used. They are not loaded
        before you accept or if you decline. Your choice is kept in your
        own browser.
      </Block>

      <Block title="What We Do Not Do">
        <ul className="list-disc pl-6 space-y-1">
          <li>We do not use third-party advertising cookies</li>
          <li>We do not sell cookie-derived information to anyone</li>
        </ul>
      </Block>

      <Block title="Managing Cookies">
        You can change your mind at any time with the Cookie choices
        button at the bottom of every page, or delete cookies in your
        browser settings. Declining does not affect your use of the site.
      </Block>

      <Block title="Third-Party Services">
        We use the following third-party services on this website:
        <ul className="list-disc pl-6 mt-3 space-y-1">
          <li>Google Analytics 4: analytics, only if you accept</li>
          <li>Microsoft Clarity: session recordings and heatmaps, only if you accept</li>
          <li>Brevo: sending enquiry and booking emails</li>
          <li>WhatsApp (wa.me): chat links</li>
        </ul>
        Questions about privacy can be sent to{" "}
        <a href="mailto:info@erga.co.za" className="text-link">
          info@erga.co.za
        </a>.
      </Block>

      <Block title="Changes to This Policy">
        We may update this policy from time to time. The &ldquo;Last
        updated&rdquo; date above reflects the most recent revision.
      </Block>

      <Block title="Contact">
        Questions about this policy can be sent to{" "}
        <a href="mailto:info@erga.co.za" className="text-link">
          info@erga.co.za
        </a>.
      </Block>
    </LegalPage>
  );
}
