'use client'

import { useEffect, useState } from 'react'
import { useAuthStore, BASE_URL } from '@/lib/store'
import { ActivityLog } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search, Calendar } from 'lucide-react'

export default function LogsPage() {
  const { accessToken } = useAuthStore()
  const [logs, setLogs] = useState<ActivityLog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Filters
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('ALL')
  const [dateFilter, setDateFilter] = useState('')

  const [isLive, setIsLive] = useState(true)

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const params = new URLSearchParams()
        params.append('page', '1')
        params.append('limit', '100')

        const res = await fetch(`${BASE_URL}/activity-logs?${params.toString()}`, {
          headers: { Authorization: `Bearer ${accessToken}` },
        })
        if (!res.ok) throw new Error('Failed to fetch logs')
        const data = await res.json()
        setLogs(Array.isArray(data.data) ? data.data : (Array.isArray(data) ? data : []))
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error fetching logs')
      } finally {
        setLoading(false)
      }
    }

    fetchLogs()

    let interval: NodeJS.Timeout | null = null
    if (isLive) {
      interval = setInterval(fetchLogs, 3000)
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [accessToken, isLive])

  // Filter logic (client-side)
  const filteredLogs = logs.filter((log) => {
    const haystack = `${log.action} ${log.device?.deviceCode ?? ''} ${log.device?.deviceName ?? ''}`.toLowerCase()
    const matchesSearch = haystack.includes(search.toLowerCase())
    const matchesAction = actionFilter === 'ALL' || log.action === actionFilter
    const matchesDate = !dateFilter || new Date(log.createdAt).toISOString().startsWith(dateFilter)
    return matchesSearch && matchesAction && matchesDate
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Log Aktivitas Bus</h2>
          <p className="text-sm text-slate-500">
            Riwayat operasional gerbang dan indikator sensor secara real-time
          </p>
        </div>
        <button
          onClick={() => setIsLive(!isLive)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
            isLive
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-slate-100 text-slate-600 border-slate-200'
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${isLive ? 'bg-emerald-500 animate-pulse' : 'bg-slate-400'}`}
          />
          {isLive ? 'Live Monitoring' : 'Paused'}
        </button>
      </div>

      {/* Control & Filter Panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative md:col-span-2">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            aria-label="Cari log"
            placeholder="Cari berdasarkan device atau aksi..."
            className="pl-9 bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          aria-label="Filter berdasarkan aksi"
          className="px-3 py-2 border border-slate-200 rounded-md text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={actionFilter}
          onChange={(e) => setActionFilter(e.target.value)}
        >
          <option value="ALL">Semua Aksi</option>
          <option value="GARAGE_OPEN">GARAGE_OPEN</option>
          <option value="GARAGE_CLOSE">GARAGE_CLOSE</option>
          <option value="POWER_ON">POWER_ON</option>
          <option value="POWER_OFF">POWER_OFF</option>
        </select>

        <div className="relative">
          <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <Input
            type="date"
            aria-label="Pilih tanggal"
            className="pl-9 bg-white"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />
        </div>
      </div>

      {error && (
        <div className="bg-rose-50 text-rose-600 p-4 rounded-md border border-rose-200 text-sm">
          {error}
        </div>
      )}

      <Card className="shadow-sm border-slate-200">
        <CardHeader className="bg-slate-50/50 border-b border-slate-100 py-3">
          <CardTitle className="text-sm font-semibold text-slate-700">
            Total Aktivitas Ditemukan:{' '}
            <span className="text-blue-600 font-bold">{filteredLogs.length}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                <tr>
                  <th scope="col" className="text-left py-3 px-4 font-medium">Waktu</th>
                  <th scope="col" className="text-left py-3 px-4 font-medium">Perangkat</th>
                  <th scope="col" className="text-left py-3 px-4 font-medium">Aksi</th>
                  <th scope="col" className="text-left py-3 px-4 font-medium">Payload Detail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400">
                      Memuat data...
                    </td>
                  </tr>
                ) : filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-12 text-center text-slate-400">
                      Tidak ada data log yang sesuai filter
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log, idx) => (
                    <tr key={log.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/40'}>
                      <td className="py-3.5 px-4 text-xs font-mono text-slate-600 whitespace-nowrap">
                        {new Date(log.createdAt).toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-slate-800 text-xs">
                          {log.device?.deviceName || 'Sistem'}
                        </div>
                        <div className="text-[10px] text-slate-600 font-mono">
                          {log.device?.deviceCode || '-'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                            log.action.includes('OPEN')
                              ? 'bg-emerald-600 text-white'
                              : log.action.includes('CLOSE')
                              ? 'bg-slate-700 text-white'
                              : log.action.includes('OFF')
                              ? 'bg-rose-700 text-white'
                              : 'bg-blue-700 text-white'
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-500 truncate max-w-md">
                        {JSON.stringify(log.payload ?? {})}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
