import { Clock } from 'lucide-react';

type TimeSlot = {
  name: string;
  time: string;
  color: string;
  bgColor: string;
};

export default function TimelineView() {
  const schedule: TimeSlot[] = [
    { name: 'Morning Routine', time: '6:00 - 8:00 AM', color: 'text-orange-700', bgColor: 'bg-orange-50' },
    { name: 'Work', time: '9:00 AM - 5:00 PM', color: 'text-blue-700', bgColor: 'bg-blue-50' },
    { name: 'Break & Transition', time: '5:00 - 5:30 PM', color: 'text-green-700', bgColor: 'bg-green-50' },
    { name: 'Classes', time: '5:30 - 9:00 PM', color: 'text-purple-700', bgColor: 'bg-purple-50' },
    { name: 'Evening Routine', time: '9:00 - 11:00 PM', color: 'text-teal-700', bgColor: 'bg-teal-50' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg font-semibold text-gray-800">Daily Timeline</h2>
      </div>
      <div className="space-y-3">
        {schedule.map((slot, index) => (
          <div
            key={index}
            className={`${slot.bgColor} ${slot.color} rounded-lg p-4 border border-gray-100`}
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold">{slot.name}</span>
              <span className="text-sm">{slot.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
