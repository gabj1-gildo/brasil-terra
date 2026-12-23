import { FaqEntry, buildFaqSchema } from '@/data/seo';
import s from '@/styles/site.module.css';
import { JsonLd } from './JsonLd';

export function FaqSection({
  eyebrow = 'Perguntas Frequentes',
  title,
  aside,
  faqs,
  mist = false,
  compact = false
}: {
  eyebrow?: string;
  title: string;
  aside?: string;
  faqs: FaqEntry[];
  mist?: boolean;
  compact?: boolean;
}) {
  return (
    <section
      className={`${compact ? s.aboutSectionCompact : s.section} ${mist ? s.sectionMist : ''}`}
    >
      <JsonLd data={buildFaqSchema(faqs)} />
      <div className={s.container}>
        <div className={compact ? s.aboutSectionHeadCompact : s.sectionHeader}>
          <div className={s.sectionHeaderMain}>
            <div className={s.eyebrow}>{eyebrow}</div>
            <h2 className={s.hSection}>{title}</h2>
          </div>
          {aside && <p className={s.sectionHeaderAside}>{aside}</p>}
        </div>

        <div className={s.faqList}>
          {faqs.map((item, idx) => (
            <details key={item.question} className={s.faqItem} open={idx === 0}>
              <summary className={s.faqSummary}>
                <span>{item.question}</span>
                <span className={s.faqPlus} aria-hidden="true">
                  +
                </span>
              </summary>
              <p className={s.faqAnswer}>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
