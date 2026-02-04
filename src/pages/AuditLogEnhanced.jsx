import { useState, useEffect } from "react";
import { Search, Filter, Download, RefreshCw, Clock, User, MapPin, Monitor } from "lucide-react";
import { AuditLogger } from "../../../services/auditLogger";
import { useAuth } from "../../../providers/AuthProvider";
import { useCan } from "../../../permissions/useCan";

export default function AuditLogEnhanced() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    action: '',
    user: '',
    dateFrom: '',
    dateTo: '',
    ip: ''
  });
  const [showFilters, setShowFilters] = useState(false);
  
  const { user } = useAuth();
  const { can } = useCan();

  const loadLogs = () => {
    setLoading(true);
    setTimeout(() => {
      const filteredLogs = AuditLogger.getLogs(filters);
      setLogs(filteredLogs);
      setLoading(false);
    }, 500);
  };

  useEffect(() => {
    loadLogs();
  }, [filters]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      action: '',
      user: '',
      dateFrom: '',
      dateTo: '',
      ip: ''
    });
  };

  const exportLogs = (format) => {
    AuditLogger.exportLogs(format);
    AuditLogger.log('export.audit', { format, recordCount: logs.length }, user);
  };

  const getActionIcon = (action) => {
    if (action.includes('auth')) return '🔐';
    if (action.includes('user')) return '👤';
    if (action.includes('role')) return '🛡️';
    if (action.includes('product')) return '📦';
    if (action.includes('order')) return '🛒';
    if (action.includes('approval')) return '✅';
    if (action.includes('security')) return '⚠️';
    return '📝';
  };

  const getActionColor = (action) => {
    if (action.includes('create')) return 'text-green-600 dark:text-green-400';
    if (action.includes('delete')) return 'text-red-600 dark:text-red-400';
    if (action.includes('update')) return 'text-blue-600 dark:text-blue-400';
    if (action.includes('security')) return 'text-red-600 dark:text-red-400';
    if (action.includes('approve')) return 'text-green-600 dark:text-green-400';
    if (action.includes('reject')) return 'text-red-600 dark:text-red-400';
    return 'text-gray-600 dark:text-gray-400';
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Audit & Activity Logs
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track all system activities and user actions
          </p>
        </div>
        
        <div className="flex gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <Filter className="w-4 h-4" />
            Filters
          </button>
          
          <button
            onClick={loadLogs}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          
          {can('audit.export') && (
            <div className="relative group">
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                <Download className="w-4 h-4" />
                Export
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <button
                  onClick={() => exportLogs('json')}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm"
                >
                  JSON
                </button>
                <button
                  onClick={() => exportLogs('csv')}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm"
                >
                  CSV
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Action
              </label>
              <input
                type="text"
                value={filters.action}
                onChange={(e) => handleFilterChange('action', e.target.value)}
                placeholder="e.g., user.create"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                User
              </label>
              <input
                type="text"
                value={filters.user}
                onChange={(e) => handleFilterChange('user', e.target.value)}
                placeholder="Name or email"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                From Date
              </label>
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                To Date
              </label>
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
              />
            </div>
            
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 text-sm"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Activity Timeline */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-medium text-gray-900 dark:text-white">
            Activity Timeline ({logs.length} entries)
          </h3>
        </div>
        
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {logs.length === 0 ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No audit logs found matching your criteria
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <div className="flex items-start gap-4">
                  <div className="text-2xl">{getActionIcon(log.action)}</div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`font-medium ${getActionColor(log.action)}`}>
                        {AuditLogger.actions[log.action] || log.action}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {formatTimestamp(log.timestamp)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {log.user && (
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          <span>{log.user.name}</span>
                          <span className="text-xs bg-gray-100 dark:bg-gray-700 px-1 rounded">
                            {log.user.role}
                          </span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{log.location}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Monitor className="w-3 h-3" />
                        <span>{log.ip}</span>
                      </div>
                    </div>
                    
                    {Object.keys(log.details).length > 0 && (
                      <div className="text-sm text-gray-700 dark:text-gray-300">
                        {Object.entries(log.details).map(([key, value]) => (
                          <span key={key} className="mr-3">
                            <span className="font-medium">{key}:</span> {String(value)}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="text-xs text-gray-400 dark:text-gray-500">
                    <Clock className="w-3 h-3 inline mr-1" />
                    {new Date(log.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}