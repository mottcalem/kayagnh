'use client';

import { useTranslations } from 'next-intl';

export default function BookNowButton({ className = 'btn btn-primary', children, style }) {
  const t = useTranslations('Common');
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => document.getElementById('bookNowBtn')?.click()}
    >
      {children || t('book')}
    </button>
  );
}
