import React, { useEffect, useState } from 'react';
import { SEO } from '../../components/common/SEO';
import { activityService } from '../../services/activityService';
import { ActivityLog } from '../../types';
import { Card } from '../../components/common/Card';
import { Badge } from '../../components/common/Badge';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { formatDate } from '../../lib/utils';
import { History, Shield, Clock } from 'lucide-react';

export const AdminActivityPage: React.FC = () => {
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const data = await activityService.getRecentLogs(50);
        setLogs(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <>
      <SEO title="Activity & Audit Logs | GramBytes Nexus Admin" />
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">System Activity Logs</h1>
          <p className="text-xs text-muted-foreground">
            Immutable audit trail of administrator actions, status updates, and content modifications.
          </p>
        </div>

        <Card className="overflow-hidden border border-border bg-card">
          {loading ? (
            <LoadingSpinner />
          ) : logs.length === 0 ? (
            <div className="p-12 text-center text-sm text-muted-foreground">
              No recent administrative activities recorded.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-secondary/60 text-muted-foreground uppercase font-semibold border-b border-border">
                  <tr>
                    <th className="px-4 py-3">Timestamp</th>
                    <th className="px-4 py-3">Administrator</th>
                    <th className="px-4 py-3">Action</th>
                    <th className="px-4 py-3">Entity Type</th>
                    <th className="px-4 py-3">Metadata</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="px-4 py-3 font-mono text-muted-foreground whitespace-nowrap">
                        {new Date(log.created_at).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-foreground flex items-center gap-1.5">
                          <Shield className="w-3.5 h-3.5 text-accent" />
                          <span>{log.admin_email || 'admin@grambytes.com'}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-mono font-medium text-foreground">
                        <Badge variant="outline">{log.action}</Badge>
                      </td>
                      <td className="px-4 py-3 uppercase text-muted-foreground font-semibold text-[10px]">
                        {log.entity_type}
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-muted-foreground max-w-xs truncate">
                        {log.metadata ? JSON.stringify(log.metadata) : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </>
  );
};
