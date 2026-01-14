// src\components\ActivityFeed.tsx
"use client";

interface Activity {
  id: string;
  type: 'user' | 'document' | 'download' | 'message';
  title: string;
  description: string;
  timestamp: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'user': return '👤';
      case 'document': return '📄';
      case 'download': return '⬇️';
      case 'message': return '💬';
      default: return '📌';
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'user': return 'bg-blue-500/10 text-blue-400';
      case 'document': return 'bg-green-500/10 text-green-400';
      case 'download': return 'bg-purple-500/10 text-purple-400';
      case 'message': return 'bg-yellow-500/10 text-yellow-400';
      default: return 'bg-gray-500/10 text-gray-400';
    }
  };

  return (
    <div className="space-y-3">
      {activities.map((activity) => (
        <div key={activity.id} className="bg-gray-700/50 p-4 rounded-lg hover:bg-gray-700 transition-colors">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-full ${getColor(activity.type)} flex items-center justify-center text-xl flex-shrink-0`}>
              {getIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white">{activity.title}</p>
              <p className="text-sm text-gray-400 mt-1">{activity.description}</p>
              <p className="text-xs text-gray-500 mt-2">{activity.timestamp}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}