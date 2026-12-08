/* eslint-disable react/no-unescaped-entities */
import Link from 'next/link';
import FaqAccordion from '@/app/components/FaqAccordion';

export const frontmatter = {
  slug: 'what-happened-to-uhmegle',
  title: 'What Happened to Uhmegle? It Now Sends You to Umingle',
  seoTitle: 'What Happened to Uhmegle? Why It Sends You to Umingle',
  description:
    'What happened to Uhmegle? Its homepage now sends everyone to Umingle. We checked both sites on 3 December 2026: who runs Umingle and what it asks of you.',
  keywords: [
    'what happened to uhmegle',
    'uhmegle',
    'uhmegle not working',
    'uhmegle umingle',
    'is umingle safe',
    'uhmegle alternative',
  ],
  publishedDate: '2026-12-03',
  modifiedDate: '2026-12-08',
  author: 'Anoniz Team',
  readTime: '3 min read',
  category: 'Comparisons',
};

export const faqItems = [
  {
    question: 'Is Uhmegle shut down?',
    answer:
      "Uhmegle's own chat no longer runs. When we checked on 3 December 2026, its homepage told visitors to use Umingle instead, its only button opened umingle.com, and its old video chat address led back to that homepage.",
  },
  {
    question: 'Is Umingle the same as Uhmegle?',
    answer:
      "Uhmegle points to it, but Umingle doesn't mention Uhmegle anywhere on its site. Umingle is operated by Greyflint Ltd, a UK company incorporated in October 2025, and neither site says whether the same people run both.",
  },
  {
    question: 'Does Umingle ask for ID?',
    answer:
      'Sometimes. Its privacy policy, updated on 12 November 2026, says some users may be asked to verify their age through a third-party provider using a government ID and a facial image, which the provider keeps for up to 30 days.',
  },
];

export default function WhatHappenedToUhmegle({ styles }) {
  return (
    <>
      <nav className={styles.toc}>
        <h2 className={styles.tocTitle}>In this article</h2>
        <ol className={styles.tocList}>
          <li className={styles.tocItem}>
            <a href="#what-happened">What happened to Uhmegle</a>
          </li>
          <li className={styles.tocItem}>
            <a href="#who-runs-umingle">Who runs Umingle</a>
          </li>
          <li className={styles.tocItem}>
            <a href="#what-it-asks">What Umingle asks of you</a>
          </li>
          <li className={styles.tocItem}>
            <a href="#what-to-do">What to do now</a>
          </li>
          <li className={styles.tocItem}>
            <a href="#faq">Frequently Asked Questions</a>
          </li>
        </ol>
      </nav>

      <p>
        You open uhmegle.com and find one button, and it doesn't start a chat. So what happened to
        Uhmegle? We checked both sites on 3 December 2026, and this is what they show.
      </p>

      <h2 id="what-happened">What happened to Uhmegle</h2>
      <p>
        Uhmegle no longer runs a chat of its own. Its homepage now says you "can now use Umingle
        instead", and the only button on the page reads "Start chatting on Umingle".
      </p>
      <p>
        The old chat addresses don't work either. When we opened uhmegle.com/video, it sent us
        straight back to that homepage.
      </p>
      <p>
        We found no announcement explaining what happened to Uhmegle. The homepage still describes
        its interest matching and moderation, as if nothing had changed.
      </p>

      <h2 id="who-runs-umingle">Who runs Umingle</h2>
      <p>
        Umingle names its operator at the bottom of every page: Greyflint Ltd, a company registered
        in England and Wales.{' '}
        <a
          href="https://find-and-update.company-information.service.gov.uk/company/16783780"
          target="_blank"
          rel="noopener noreferrer"
        >
          The UK company register
        </a>{' '}
        shows it was incorporated on 14 October 2025, has one officer and lists IT services as its
        business.
      </p>
      <p>
        That is more than Uhmegle ever told you about itself. But Umingle doesn't mention Uhmegle on
        its homepage, rules, safety page, terms or blog, so neither site says whether the same
        people run both.
      </p>
      <p>
        Its homepage showed "16968+ online" on 3 December, and the exact same figure again on 8
        December. That is Umingle's own count, and we wouldn't read it as a live one.
      </p>

      <h2 id="what-it-asks">What Umingle asks of you</h2>
      <p>
        On the surface it feels familiar: text or video, optional interests and an 18+ box to tick.
        Its{' '}
        <a href="https://umingle.com/privacy/" target="_blank" rel="noopener noreferrer">
          privacy policy, updated on 12 November 2026
        </a>
        , says more.
      </p>
      <ul>
        <li>
          <strong>Possibly your ID and face.</strong> Some users may be asked to verify their age
          through a third-party provider, with a government ID and a facial image. The provider
          keeps them for up to 30 days.
        </li>
        <li>
          <strong>Screenshots of chats.</strong> It may temporarily capture screenshots during live
          chats for moderation, and says it deletes them promptly.
        </li>
        <li>
          <strong>Accounts and payments.</strong> The policy covers sign-in with Google and paid
          premium access. Its terms say payments are final and non-refundable.
        </li>
      </ul>
      <p>
        The rules it shows before you start are specific, too. Your camera has to show your face,
        with no screens or pre-recorded video, and asking someone for their gender is against the
        rules.
      </p>
      <p>
        None of that is hidden, and age checks can keep minors out. It is still a lot more than
        Uhmegle asked for, so read it before you start.
      </p>

      <div className={styles.tipBox}>
        <p className={styles.tipLabel}>Where we stand</p>
        <p>
          Anoniz asks you to confirm you're 18 and nothing else: no account, no ID and no face scan.
          The trade-off is size. We are far smaller than Uhmegle was, so at quiet hours you may
          wait, and text chat may offer our clearly labelled AI instead of a person.
        </p>
      </div>

      <h2 id="what-to-do">What happened to Uhmegle, and what to do now</h2>
      <p>
        What happened to Uhmegle is simple to describe and hard to explain. The site became a
        signpost to Umingle, a different site with its own company, rules and data practices, and
        nobody has said why.
      </p>
      <p>
        If you go, go knowing what you're agreeing to, and on a phone, check{' '}
        <Link href="/blog/umingle-app">which Umingle app is the real one</Link>. If you'd rather
        compare first, see{' '}
        <Link href="/blog/best-random-chat-apps-android-iphone-no-signup">
          which random chat apps still work, and the catch with each
        </Link>
        , or <Link href="/blog/is-omegle-coming-back-2026">what omegle.com is running now</Link>.
      </p>
      <p>
        Want to talk to someone now? <Link href="/chat">Start a text chat</Link> in your browser.
      </p>

      <div className={styles.faqSection}>
        <h2 id="faq">Frequently Asked Questions</h2>
        <FaqAccordion items={faqItems} />
      </div>
    </>
  );
}
