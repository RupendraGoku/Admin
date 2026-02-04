import { useState, useEffect } from "react";
import { CheckCircle, XCircle, Clock, Eye } from "lucide-react";

export default function ApprovalsQueue() {
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // Mock data - replace with actual API call
    setTimeout(() => {
      setApprovals([
        {
          id: "app_001",
          type: "Order",
          title: "Large Order #12345",
          description: "Order worth $50,000 requires approval",
          requestedBy: "John Doe",
          requestedAt: "2024-01-15T10:30:00Z",
          status: "pending",
          priority: "high",
          amount: 50000,
        },
        {
          id: "app_002",
          type: "User",
          title: "New User Registration",
          description: "New wholesaler account registration",
          requestedBy: "Jane Smith",
          requestedAt: "2024-01-15T09:15:00Z",
          status: "pending",
          priority: "medium",
        },
        {
          id: "app_003",
          type: "Product",
          title: "Product Price Change",
          description: "Price update for Product SKU-789",
          requestedBy: "Mike Johnson",
          requestedAt: "2024-01-14T16:45:00Z",
          status: "approved",
          priority: "low",
        },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleApprove = (id) => {
    setApprovals(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: "approved" } : item
      )
    );
  };

  const handleReject = (id) => {
    setApprovals(prev =>
      prev.map(item =>
        item.id === id ? { ...item, status: "rejected" } : item
      )
    );
  };

  const filteredApprovals = approvals.filter(item => {
    if (filter === "all") return true;
    return item.status === filter;
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case "approved":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "rejected":
        return <XCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
      default:
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
    }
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
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Approvals Queue
        </h1>
        
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredApprovals.map((item) => (
          <div
            key={item.id}
            className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  {getStatusIcon(item.status)}
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-3">
                  {item.description}
                </p>
                
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>Type: {item.type}</span>
                  <span>Requested by: {item.requestedBy}</span>
                  <span>
                    Date: {new Date(item.requestedAt).toLocaleDateString()}
                  </span>
                  {item.amount && (
                    <span className="font-medium text-gray-900 dark:text-white">
                      Amount: ${item.amount.toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
              
              {item.status === "pending" && (
                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleApprove(item.id)}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-md transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleReject(item.id)}
                    className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md transition-colors"
                  >
                    Reject
                  </button>
                  <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white text-sm font-medium rounded-md transition-colors">
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredApprovals.length === 0 && (
        <div className="text-center py-12">
          <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            No approvals found
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            {filter === "all" 
              ? "There are no approval requests at the moment."
              : `No ${filter} approval requests found.`
            }
          </p>
        </div>
      )}
    </div>
  );
}