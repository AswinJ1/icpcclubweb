import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { CalendarEvent } from "@shared/schema";

export default function CalendarSection() {
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const { data: events = [] } = useQuery<CalendarEvent[]>({
    queryKey: ["/api/calendar/events", { year: currentYear, month: currentMonth }],
  });

  const monthNames = [
    "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
    "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
  ];

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();

  const calendarDays = [];
  
  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDayOfMonth; i++) {
    calendarDays.push(null);
  }
  
  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const dayEvents = events.filter(event => {
      const eventDate = new Date(event.startTime);
      return eventDate.getDate() === day &&
             eventDate.getMonth() === currentMonth &&
             eventDate.getFullYear() === currentYear;
    });
    calendarDays.push({ day, events: dayEvents });
  }

  const navigateMonth = (direction: number) => {
    let newMonth = currentMonth + direction;
    let newYear = currentYear;
    
    if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    } else if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    }
    
    setCurrentMonth(newMonth);
    setCurrentYear(newYear);
  };

  const getEventTypeColor = (eventType: string) => {
    switch (eventType) {
      case "contest": return "neon-green";
      case "workshop": return "electric-pink";
      case "meeting": return "gold";
      case "deadline": return "bg-black";
      default: return "bg-gray-500";
    }
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() &&
           currentMonth === today.getMonth() &&
           currentYear === today.getFullYear();
  };

  return (
    <section id="calendar" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-black text-black mb-4 transform rotate-2 heading-brutal">
            CALENDAR
          </h2>
          <div className="electric-pink text-white p-4 border-4 border-black brutal-shadow inline-block">
            <p className="font-mono text-lg">// NEVER MISS AN EVENT</p>
          </div>
        </motion.div>

        <motion.div
          className="bg-white border-8 border-black brutal-shadow-lg"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-black text-white p-4 border-b-4 border-black flex justify-between items-center">
            <h3 className="font-black text-xl">{monthNames[currentMonth]} {currentYear}</h3>
            <div className="flex space-x-2">
              <motion.button
                onClick={() => navigateMonth(-1)}
                className="electric-pink px-3 py-1 border-2 border-white font-bold hover:bg-white hover:text-black"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronLeft size={16} />
              </motion.button>
              <motion.button
                onClick={() => navigateMonth(1)}
                className="electric-pink px-3 py-1 border-2 border-white font-bold hover:bg-white hover:text-black"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <ChevronRight size={16} />
              </motion.button>
            </div>
          </div>

          <div className="p-6">
            {/* Calendar Grid Header */}
            <div className="grid grid-cols-7 gap-1 mb-4">
              {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
                <div key={day} className="gold text-black p-3 text-center font-black border-2 border-black">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((dayData, index) => (
                <motion.div
                  key={index}
                  className={`calendar-day border-2 border-black min-h-24 p-2 hover:bg-gray-100 transition-colors relative ${
                    dayData && isToday(dayData.day) ? "bg-black text-white" : ""
                  }`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.01 }}
                  whileHover={{ scale: dayData ? 1.05 : 1 }}
                >
                  {dayData && (
                    <>
                      <div className="font-bold mb-1">{dayData.day}</div>
                      {dayData.events.map((event, eventIndex) => (
                        <div
                          key={event.id}
                          className={`text-xs font-mono px-1 py-0.5 mb-1 text-white border border-black ${getEventTypeColor(event.eventType)}`}
                          title={event.title}
                        >
                          {event.title.substring(0, 8)}...
                        </div>
                      ))}
                      {isToday(dayData.day) && (
                        <div className="text-xs font-mono electric-pink px-1 py-0.5 border border-white">
                          TODAY
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Event Legend */}
        <motion.div
          className="mt-8 bg-white border-4 border-black brutal-shadow p-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="font-black text-xl mb-4">EVENT TYPES</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { type: "contest", label: "Contests", color: "neon-green" },
              { type: "workshop", label: "Workshops", color: "electric-pink" },
              { type: "meeting", label: "Meetings", color: "gold" },
              { type: "deadline", label: "Deadlines", color: "bg-black" }
            ].map((item) => (
              <motion.div
                key={item.type}
                className="flex items-center"
                whileHover={{ x: 5 }}
              >
                <div className={`w-4 h-4 border-2 border-black mr-2 ${item.color}`}></div>
                <span className="font-mono text-sm">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
