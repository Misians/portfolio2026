import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';

const AVATAR_META = {
  base: {
    src: 'avatars/avatar-base.png',
    alt: 'Artemísia avatar smiling confidently',
    defaultTag: 'artemísia'
  },
  wave: {
    src: 'avatars/avatar-wave.png',
    alt: 'Artemísia avatar waving hello',
    defaultTag: 'hi!'
  },
  heart: {
    src: 'avatars/avatar-heart.png',
    alt: 'Artemísia avatar making a heart with hands',
    defaultTag: "let's talk!"
  }
};

const AvatarReaction = ({
  variant = 'wave',
  messages = [],
  dynamicMessage = null,
  tag,
  align = 'right',
  size = 'md',
  accent = 'cyan',
  layout = 'inline',
  className = ''
}) => {
  const { t } = useLanguage();
  const meta = AVATAR_META[variant] || AVATAR_META.wave;
  const [msgIndex, setMsgIndex] = useState(0);
  const [dismissedDynamic, setDismissedDynamic] = useState(null);
  const [popKey, setPopKey] = useState(0);

  const safeMessages = messages.length > 0 ? messages : ['Hi! Welcome to my portfolio!'];
  const showingDynamic = Boolean(dynamicMessage && dismissedDynamic !== dynamicMessage);
  const activeText = showingDynamic ? dynamicMessage : safeMessages[msgIndex % safeMessages.length];
  const displayTag = tag || meta.defaultTag;

  const handleClick = () => {
    setPopKey((prev) => prev + 1);
    if (showingDynamic) {
      setDismissedDynamic(dynamicMessage);
      return;
    }
    if (safeMessages.length > 1) {
      setMsgIndex((prev) => (prev + 1) % safeMessages.length);
    }
  };

  return (
    <div
      className={`avatar-reaction avatar-layout-${layout} avatar-align-${align} avatar-size-${size} avatar-accent-${accent} ${
        popKey > 0 ? 'has-interacted' : ''
      } ${className}`.trim()}
    >
      <button
        key={popKey}
        type="button"
        className={`avatar-figure-btn ${popKey > 0 ? 'pop-once' : ''}`}
        onClick={handleClick}
        aria-label={t.avatarClickAria(meta.alt)}
        title={t.avatarClickTitle}
      >
        <span className="avatar-aura" aria-hidden="true" />
        <img
          src={meta.src}
          alt={meta.alt}
          className="avatar-sticker-img"
          loading="lazy"
          draggable="false"
        />
        <span className="avatar-tap-spark" aria-hidden="true">
          <Sparkles size={13} />
        </span>
      </button>

      {activeText && (
        <div
          key={activeText}
          className="avatar-speech-bubble"
          role="status"
          aria-live="polite"
        >
          <span className="avatar-bubble-tag">{displayTag}</span>
          <p className="avatar-bubble-text">{activeText}</p>
        </div>
      )}
    </div>
  );
};

export default AvatarReaction;
