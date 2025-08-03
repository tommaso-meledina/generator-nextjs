import { useTranslations } from 'next-intl';

export default function NotFound() {
  const g = useTranslations('global');

  return (
    <div>
      <h2>{g('NOT_FOUND_TITLE')}</h2>
      <p>{g('NOT_FOUND_MESSAGE')}</p>
    </div>
  );
}
