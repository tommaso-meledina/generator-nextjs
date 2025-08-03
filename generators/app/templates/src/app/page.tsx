import { useTranslations } from 'next-intl';
import sharedStyle from '@styles/shared.module.css';
import Link from 'next/link';

const Home = () => {
  const g = useTranslations('global');
  const l = useTranslations('landing');
  const p1 = useTranslations('page1');
  const p2 = useTranslations('page2');
  return (
    <div className={sharedStyle.pageContainer}>
      <div>
        <div>{l('WELCOME')}</div>
        <div>
          <ul>
            <li>
              <Link href='/page-1'>{p1('NAME')}</Link>
            </li>
            <li>
              <Link href='/page-2'>{p2('NAME')}</Link>
            </li>
            <li>
              <Link href='/page-3'>{g('NOT_FOUND_TITLE')}</Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Home;
