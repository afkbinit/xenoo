import { useParams } from 'react-router-dom'
import Card from '../ui/Card'
import DataTable from '../ui/DataTable'
import { useData } from '../state/data'

export default function Customers() {
  const { tenantId } = useParams()
  const { dataset } = useData()
  if (!tenantId) return null
  const ds = dataset(tenantId)
  const rows = ds.customers.slice(0, 100).map(c => ({ name: `${c.firstName} ${c.lastName}`, email: c.email, since: c.createdAt.slice(0,10) }))

  return (
    <div className="space-y-4">
      <Card title="Customers" subtitle={`Showing ${rows.length} of ${ds.customers.length}`}>
        <DataTable columns={[{ key: 'name', header: 'Name' }, { key: 'email', header: 'Email' }, { key: 'since', header: 'Customer since' }]} rows={rows} />
      </Card>
    </div>
  )
}
