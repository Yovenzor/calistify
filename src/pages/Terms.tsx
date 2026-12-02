import { DocArt } from "@/components/DocArt";
import { DocSection, SitePage } from "@/components/SitePage";
import { useSeo } from "@/components/Seo";
import { useLanguage } from "@/i18n";

export default function Terms() {
  const { dict } = useLanguage();
  useSeo({
    title: dict.seo.terms.title,
    description: dict.seo.terms.description,
    path: "/terms",
  });

  return (
    <SitePage
      eyebrow="Legal"
      title="Terms of service"
      intro="These terms apply when you use Calistify. By creating an account or using the app, you agree to them."
      updated="October 2026"
      art={<DocArt variant="terms" />}
    >
      <DocSection heading="What Calistify is">
        <p>
          Calistify is a training log. It records the sessions you enter and
          derives statistics from them — personal records, streaks, volume and
          skill-tree status. It does not prescribe training, and it does not
          monitor your health.
        </p>
      </DocSection>

      <DocSection heading="Accounts">
        <p>
          Some features, such as syncing your log between devices, require an
          account. You are responsible for the activity that happens under your
          account and for keeping your sign-in credentials to yourself.
        </p>
      </DocSection>

      <DocSection heading="Health and safety">
        <p>
          Calisthenics is physical activity with inherent risk. Calistify is not
          medical advice and is not a substitute for a professional. Train
          within your limits, warm up, and stop if something hurts. If you have
          a medical condition or injury, consult a qualified professional before
          training.
        </p>
      </DocSection>

      <DocSection heading="Acceptable use">
        <p>
          Don't misuse the app: no reverse engineering, no attempts to disrupt
          the service, and no use of Calistify in violation of applicable law.
          Your training data belongs to you — see the privacy policy for how it
          is handled.
        </p>
      </DocSection>

      <DocSection heading="Changes">
        <p>
          Calistify evolves: exercises, skill standards and features may change
          or be removed. We'll keep your existing log readable, but we may
          update how things are scored or displayed. These terms may also be
          updated; the date at the top reflects the latest revision.
        </p>
      </DocSection>

      <DocSection heading="Contact">
        <p>
          Questions about these terms go through the support channel inside the
          app.
        </p>
      </DocSection>
    </SitePage>
  );
}
