import { allTreatments, treatmentCategories, categoryAnchor } from '@/config/site';
import TreatmentExplorer, { type ExplorerGroup } from '@/components/home/TreatmentExplorer';

const groupTitle: Record<string, string> = {
 General: 'Surgical oncology',
 Breast: 'Breast',
 'GI & Abdominal': 'Stomach and bowel',
 'Gynae, Thoracic & Head-Neck': 'Gynae, chest, head and neck',
};

/** Home page "What he treats": interactive explorer (tabs, icon tiles, photo). */
export default function Treatments() {
 const groups: ExplorerGroup[] = treatmentCategories
  .map((c) => ({
   id: c.id,
   title: groupTitle[c.id] ?? c.label,
   anchor: categoryAnchor(c.id),
   items: allTreatments
    .filter((t) => t.category === c.id)
    .map(({ slug, title, shortDescription }) => ({ slug, title, shortDescription })),
  }))
  .filter((g) => g.items.length > 0);

 return (
  <section id="specialities" className="reveal w-full" style={{ padding: 'var(--section-padding-y) 0' }}>
   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-end">
     <div>
      <p className="eyebrow mb-3">What he treats</p>
      <h2 className="text-4xl sm:text-5xl" style={{ color: 'var(--color-primary-dark)' }}>
       Start with what <span className="accent">worries</span> you.
      </h2>
     </div>
     <p className="text-lg lg:text-right" style={{ color: 'var(--color-text-muted)' }}>
      Pick an area, then a treatment, to see what it involves.
     </p>
    </div>
    <TreatmentExplorer groups={groups} />
   </div>
  </section>
 );
}
