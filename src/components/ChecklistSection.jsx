import SectionHeader from './ui/SectionHeader'
import { useInView } from '../hooks/useInView'

export default function ChecklistSection({ checklists }) {
  const [sectionRef, isInView] = useInView()

  return (
    <section
      id="checklist"
      ref={sectionRef}
      className={`mx-auto max-w-6xl border-t border-surface-200 bg-surface-0 px-4 py-20 transition-all duration-700 ease-out ${
        isInView ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <SectionHeader label="checklist" title="実践チェックリスト" />
      <p className="mb-8 text-sm leading-relaxed text-ink-700">
        読み物で終わらせず、自分のチームでそのまま確認できる形にしました。任意のプラクティスは必須ではありません。まずは「導入前に決めること」から1つずつ確かめてください。
      </p>
      <div className="space-y-10">
        {checklists.map((list) => (
          <div key={list.id}>
            <h3 className="mb-3 text-base font-semibold text-ink-900">{list.title}</h3>
            <div className="overflow-hidden rounded-2xl border border-surface-200">
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  {list.rows.map(([item, check]) => (
                    <tr key={item} className="border-b border-surface-200 last:border-b-0">
                      <th scope="row" className="w-2/5 bg-surface-50 px-4 py-3 align-top font-semibold text-ink-900 sm:w-1/3">
                        {item}
                      </th>
                      <td className="px-4 py-3 leading-relaxed text-ink-700">{check}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
