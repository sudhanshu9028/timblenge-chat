'use client';

import { useEffect, useState } from 'react';
import { getPushCapability, subscribeToPush } from '@/lib/push';
import { track, EVENTS } from '@/lib/analytics';
import styles from '@/styles/chatPanels.module.scss';

// Wording per moment. After a good chat, "it's busy" is the hook; when
// someone has just found the site empty, it's simply "people are here".
const COPY = {
  after_chat: {
    button: 'Ping me when Anoniz is busy',
    hint: 'A heads-up before the busiest hour, or when 10+ people are online. Never more than once a day.',
    done: "We'll ping you when Anoniz gets busy.",
  },
  waiting: {
    button: 'Ping me when people are online',
    hint: 'At most one notification a day. Turn it off any time in your browser.',
    done: "Done. We'll ping you when people are online.",
  },
};

/**
 * The one thing on the site that can bring someone back tomorrow.
 *
 * Shown at two moments: after a conversation that actually went somewhere,
 * and when someone has just found nobody free. Never on page load — that's
 * how permission prompts get denied forever, and a denial is permanent per
 * browser. The browser's own prompt only appears after a click here.
 *
 * @param {boolean} eligible
 * @param {'after_chat'|'waiting'} context  which moment this is, for the copy
 *                                          and so analytics can compare them
 */
export default function PushPrompt({ eligible = false, context = 'after_chat' }) {
  const copy = COPY[context] || COPY.after_chat;
  const [capability, setCapability] = useState(null);
  const [status, setStatus] = useState('idle');

  // Capability depends on browser APIs, so it can only be read after mount.
  useEffect(() => {
    if (eligible) setCapability(getPushCapability());
  }, [eligible]);

  useEffect(() => {
    if (capability === 'available') track(EVENTS.PUSH_PROMPT_SHOWN, { context });
  }, [capability, context]);

  if (!eligible || !capability) return null;
  if (capability === 'unsupported' || capability === 'denied') return null;

  // iOS Safari only allows push for home-screen PWAs, so a button here would
  // silently do nothing. Tell them what would actually work instead.
  if (capability === 'needs-install') {
    return (
      <p className={styles.pushHint}>
        Add Anoniz to your home screen and we can ping you when it&apos;s busy.
      </p>
    );
  }

  if (status === 'subscribed') return <p className={styles.pushHint}>{copy.done}</p>;

  // Already opted in: worth confirming after a chat, just noise while waiting.
  if (capability === 'granted') {
    return context === 'waiting' ? null : <p className={styles.pushHint}>{copy.done}</p>;
  }

  const handleClick = async () => {
    setStatus('working');
    const result = await subscribeToPush();
    setStatus(result);

    if (result === 'subscribed') track(EVENTS.PUSH_SUBSCRIBED, { kind: 'web_push', context });
    else if (result === 'denied') track(EVENTS.PUSH_DENIED, { kind: 'web_push', context });
  };

  if (status === 'denied' || status === 'error') return null;

  return (
    <div className={styles.push}>
      <button
        type="button"
        onClick={handleClick}
        disabled={status === 'working'}
        className={styles.btnSecondary}
      >
        {status === 'working' ? 'Just a second…' : copy.button}
      </button>
      <p className={styles.pushHint}>{copy.hint}</p>
    </div>
  );
}
