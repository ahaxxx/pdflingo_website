import Head from 'next/head';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import dynamic from 'next/dynamic';

const LanguageSwitcher = dynamic(() => import('../components/LanguageSwitcher'), { ssr: false });

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ['common'])),
    },
  };
}

export default function Home() {
  const { t } = useTranslation('common');
  return (
    <div style={{fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh', color: '#222'}}>
      <LanguageSwitcher />
      <Head>
        <title>{t('title')}</title>
        <meta name="description" content={t('subtitle')} />
      </Head>
      <header style={{padding: '2rem 0', textAlign: 'center', background: '#2563eb', color: '#fff'}}>
        <h1 style={{margin: 0, fontSize: '2.5rem'}}>{t('title')}</h1>
        <p style={{margin: '1rem 0 0', fontSize: '1.25rem'}}>{t('subtitle')}</p>
      </header>
      <main style={{maxWidth: 700, margin: '3rem auto', background: '#fff', borderRadius: 12, boxShadow: '0 2px 16px #0001', padding: '2.5rem'}}>
        <h2 style={{fontWeight: 600, fontSize: '2rem', color: '#2563eb'}}>{t('what_is_this')}</h2>
        <p style={{fontSize: '1.1rem', lineHeight: 1.8}}>
          <span dangerouslySetInnerHTML={{ __html: t('intro') }} />
        </p>
        <h3 style={{marginTop: '2rem', color: '#2563eb'}}>{t('features_title')}</h3>
        <ul style={{fontSize: '1.1rem', lineHeight: 2, paddingLeft: 24}}>
          <li>{t('feature_1')}</li>
          <li>{t('feature_2')}</li>
          <li>{t('feature_3')}</li>
          <li>{t('feature_4')}</li>
        </ul>
        <div style={{marginTop: '2.5rem', padding: '1.5rem', background: '#f1f5f9', borderRadius: 8}}>
          <b>{t('demo_coming')}</b> <br/>
          <span style={{color: '#666'}}>{t('contact_us')}</span>
        </div>
      </main>
      <footer style={{textAlign: 'center', padding: '1.5rem 0', color: '#888'}}>
        <span dangerouslySetInnerHTML={{ __html: t('copyright', { year: new Date().getFullYear() }) }} />
      </footer>
    </div>
  );
}
