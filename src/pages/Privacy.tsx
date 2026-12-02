import { DocArt } from "@/components/DocArt";
import { DocSection, SitePage } from "@/components/SitePage";
import { useSeo } from "@/components/Seo";
import { useLanguage } from "@/i18n";

export default function Privacy() {
  const { dict } = useLanguage();
  useSeo({
    title: dict.seo.privacy.title,
    description: dict.seo.privacy.description,
    path: "/privacy",
  });

  return (
    <SitePage
      eyebrow="Legal"
      title="Privacy policy"
      intro="Calistify is a log, not a business model built on your data. This policy explains what is collected, why, and what you can do about it."
      updated="October 2026"
      art={<DocArt variant="privacy" />}
    >
      <DocSection heading="What we collect">
        <p>
          <strong className="text-foreground">Account details</strong> you
          provide, such as an email address and name.
        </p>
        <p>
          <strong className="text-foreground">Training data</strong> you log:
          sessions, exercises, sets, reps, hold times, added weight and
          skill-tree status. This is the core of the product.
        </p>
        <p>
          <strong className="text-foreground">Basic diagnostics</strong> —
          crashes and performance data — used to fix bugs. No advertising
          identifiers, no location tracking.
        </p>
      </DocSection>

      <DocSection heading="How it's used">
        <p>
          To run the log: sync your sessions, compute personal records, streaks
          and volume, and keep the skill tree up to date across your devices.
          Diagnostics are used to find and fix problems.
        </p>
      </DocSection>

      <DocSection heading="Sharing">
        <p>
          Your training data is not sold and is not shared with advertisers. It
          is processed by the infrastructure that runs Calistify — hosting and
          sync — under the same purpose: keeping your log working.
        </p>
      </DocSection>

      <DocSection heading="Retention and deletion">
        <p>
          Your data is kept while your account exists. Delete your account and
          the associated training data is removed from active systems. If you
          want a copy first, export your history from the app before deleting.
        </p>
      </DocSection>

      <DocSection heading="Children">
        <p>
          Calistify is not directed at children under the age at which they can
          consent to data processing in their region, and we don't knowingly
          collect their data.
        </p>
      </DocSection>

      <DocSection heading="Changes and contact">
        <p>
          This policy may change as the app does; the date at the top reflects
          the latest revision. For questions or requests about your data, use
          the support channel inside the app.
        </p>
      </DocSection>
    </SitePage>
  );
}
