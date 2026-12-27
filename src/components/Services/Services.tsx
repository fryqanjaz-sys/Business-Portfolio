import { useLanguage } from '../../context/LanguageContext';
import { useScrollReveal, useStaggerReveal } from '../../hooks/useScrollReveal';
import styles from './Services.module.css';

const serviceData = {
  ar: {
    title: 'خدماتنا',
    subtitle: 'حلول متكاملة لفعالياتك ومناسباتك',
    items: [
      {
        title: 'ضيافة',
        description: 'نقدم تجربة ضيافة سعودية أصيلة تعكس الكرم وترتقي باستقبال ضيوفك في مختلف المناسبات والفعاليات.',
        details: [
          'تقديم القهوة السعودية والشاي والمشروبات التقليدية.',
          'تنظيم الضيافة للفعاليات الرسمية والمناسبات الخاصة.',
          'تجهيز أركان الضيافة وتنسيقها بأسلوب أنيق.',
        ],
      },
      {
        title: 'توفير الكوادر',
        description: 'نوفر كوادر مدربة ومؤهلة لإدارة وتشغيل الفعاليات والاستقبال بدقة واحترافية عالية.',
        details: [
          'توفير فرق الاستقبال والتنظيم وإدارة الحشود.',
          'كوادر ضيافة وخدمة عملاء بمظهر مهني لائق.',
          'إشراف ميداني يضمن سير العمل بسلاسة وإتقان.',
        ],
      },
      {
        title: 'هدايا',
        description: 'نُعدّ هدايا وتوزيعات مميزة مصممة بعناية لتترك أثراً جميلاً لدى ضيوفك وشركائك في كل مناسبة.',
        details: [
          'تجهيز هدايا الوفود والشخصيات الرسمية والشركات.',
          'تنسيق وتغليف التوزيعات الخاصة بالمناسبات والفعاليات.',
          'تخصيص الهدايا بما يتوافق مع هوية المناسبة أو الجهة.',
        ],
      },
      {
        title: 'خدمة الأسر المنتجة',
        description: 'ندعم الأسر المنتجة ونُبرز منتجاتها اليدوية والغذائية عبر تجهيز مشاركاتها وتقديمها في الفعاليات والمناسبات.',
        details: [
          'تنسيق مشاركة الأسر المنتجة في الفعاليات والمعارض.',
          'إدراج منتجات الأسر المنتجة ضمن الضيافة والتوزيعات.',
          'تجهيز منصات العرض وتنظيم حركة الزوار ودعم المبيعات.',
        ],
      },
    ],
  },
  en: {
    title: 'Our Services',
    subtitle: 'Integrated solutions for your events and occasions',
    items: [
      {
        title: 'Hospitality',
        description: 'We deliver authentic Saudi hospitality that reflects generosity and elevates guest reception across events and occasions.',
        details: [
          'Saudi coffee, tea, and traditional beverage service.',
          'Hospitality setup for official events and private occasions.',
          'Elegantly styled and coordinated hospitality stations.',
        ],
      },
      {
        title: 'Workforce Provision',
        description: 'We provide trained and qualified staff to run events and guest reception with precision and professionalism.',
        details: [
          'Reception, organizing, and crowd management teams.',
          'Professional hospitality and guest-service personnel.',
          'On-site supervision ensuring smooth operations.',
        ],
      },
      {
        title: 'Gifts',
        description: 'We curate thoughtful gifts and giveaways designed to leave a lasting impression on your guests and partners.',
        details: [
          'Gifts for delegations, VIPs, and corporate partners.',
          'Styled packaging and event giveaways for every occasion.',
          'Custom touches aligned with your event or brand identity.',
        ],
      },
      {
        title: 'Productive Families Service',
        description: 'We support productive families by showcasing their homemade and handcrafted goods at events and occasions.',
        details: [
          'Coordinating productive families’ participation in events and exhibitions.',
          'Featuring their products in hospitality spreads and gift boxes.',
          'Booth setup, visitor flow organization, and on-site support.',
        ],
      },
    ],
  },
};

const serviceIcons = [
  <svg key="hospitality" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10h16v9H4z" />
    <path d="M7 10V7a5 5 0 0 1 10 0v3M2 19h20M8 22h8" />
  </svg>,
  <svg key="staffing" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>,
  <svg key="gifts" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
  </svg>,
  <svg key="families" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9l2-5h14l2 5" />
    <path d="M3 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 3 0" />
    <path d="M5 12v8h14v-8" />
    <path d="M9 20v-5h6v5" />
  </svg>,
];

export default function Services() {
  const { language } = useLanguage();
  const data = serviceData[language];
  const titleRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useStaggerReveal<HTMLDivElement>();

  return (
    <section id="services" className={styles.section}>
      <div className="section-container">
        <div className={styles.header} ref={titleRef}>
          <span className="section-label">{data.title}</span>
          <h2 className="section-title">{data.subtitle}</h2>
        </div>
        <div className={styles.grid} ref={gridRef}>
          {data.items.map((item, index) => (
            <article key={item.title} className={`${styles.card} stagger-item`}>
              <div className={styles.iconWrap}>{serviceIcons[index]}</div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
              <div className={styles.details}>
                <ul>
                  {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              </div>
              <div className={styles.cardLine} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}