import React from 'react';

const Calendar = () => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const today = now.getDate();

  // Get first day of month and days in month
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Generate calendar grid using modern JS array methods
  const generateDays = () => {
    const emptyDays = Array(firstDay).fill(null);
    const monthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    return [...emptyDays, ...monthDays];
  };

  const days = generateDays();
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  return (
    <div>
      <h2 className='text-2xl font-bold text-white mb-4'>
        {monthNames[currentMonth]} {currentYear}
      </h2>
      <div className='text-white/80'>
        {/* Day headers */}
        <div className='grid grid-cols-7 gap-2 mb-2'>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <div key={day} className='text-center text-sm font-semibold p-2'>
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className='grid grid-cols-7 gap-2'>
          {days.map((day, index) => (
            <div
              key={index}
              className={`
                text-center p-3 rounded-lg transition-all duration-200 cursor-pointer
                ${
                  day === null
                    ? ''
                    : day === today
                    ? 'bg-blue-500/30 text-white font-bold border border-blue-400/50'
                    : 'hover:bg-white/10 text-white/90'
                }
              `}
            >
              {day}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Calendar;
