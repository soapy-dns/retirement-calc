import { InfoButton } from "@/app/ui/components/common/accordian/InfoButton"

interface IRow {
  text: string
  onToggle?: () => void
}

/*
This is the heading for a section.
*/
export const SectionHeading = ({ text, onToggle }: IRow) => {
  return (
    <tr className="bg-secondary text-white border-b-2 border-secondary">
      <td className="flex items-center gap-2 py-2 px-4 font-bold text-lg   md:first:sticky md:first:left-0 max-w-48 ">
        {text}
        {onToggle && <InfoButton showInfo={onToggle} />}
      </td>
    </tr>
  )
}
