import { STATUS_LABEL } from '@/lib/utils'

const CLASS: Record<string, string> = {
  CONFIRMED: 's-confirmed',
  CANCELLED: 's-cancelled',
  PENDING:   's-pending',
}

type Props = { status: string }

export default function StatusBadge({ status }: Props) {
  return (
    <span className={`status ${CLASS[status] ?? 's-pending'}`}>
      {STATUS_LABEL[status] ?? status}
    </span>
  )
}
