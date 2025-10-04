import React, { useState, useMemo } from "react";
import { Calendar as BigCalendar, dateFnsLocalizer } from "react-big-calendar";
import { format, parse, startOfWeek, getDay } from "date-fns";
import enUS from "date-fns/locale/en-US";
import "react-big-calendar/lib/css/react-big-calendar.css";
import Heading from "../components/Heading";
import DuolingoButton from "../components/DuolingoButton";
import { Calendar as CalendarIcon, List } from "lucide-react";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales,
});

export default function Calendar() {
  const [view, setView] = useState("month");
  const [date, setDate] = useState(new Date());
  const [showList, setShowList] = useState(false);

  const events = [
    {
      id: 1,
      title: "First Day of Classes",
      start: new Date(2025, 9, 6),
      end: new Date(2025, 9, 6),
      type: "academic",
      description: "Official start of School Year 2025-2026",
    },
    {
      id: 2,
      title: "National Heroes Day",
      start: new Date(2025, 9, 27),
      end: new Date(2025, 9, 27),
      type: "holiday",
      description: "Regular Holiday - No Classes",
    },
    {
      id: 3,
      title: "Parent-Teacher Conference",
      start: new Date(2025, 9, 15),
      end: new Date(2025, 9, 15),
      type: "meeting",
      description: "Monthly parent-teacher meeting",
    },
    {
      id: 4,
      title: "Midterm Examinations",
      start: new Date(2025, 9, 20),
      end: new Date(2025, 9, 24),
      type: "exam",
      description: "First Quarter Midterm Exams",
    },
    {
      id: 5,
      title: "Teachers Training Workshop",
      start: new Date(2025, 9, 10),
      end: new Date(2025, 9, 11),
      type: "training",
      description: "Professional Development Workshop",
    },
    {
      id: 6,
      title: "All Saints Day",
      start: new Date(2025, 10, 1),
      end: new Date(2025, 10, 1),
      type: "holiday",
      description: "Regular Holiday - No Classes",
    },
    {
      id: 7,
      title: "Bonifacio Day",
      start: new Date(2025, 10, 30),
      end: new Date(2025, 10, 30),
      type: "holiday",
      description: "Regular Holiday - No Classes",
    },
    {
      id: 8,
      title: "Final Examinations",
      start: new Date(2025, 11, 15),
      end: new Date(2025, 11, 19),
      type: "exam",
      description: "First Quarter Final Exams",
    },
    {
      id: 9,
      title: "Christmas Break Start",
      start: new Date(2025, 11, 20),
      end: new Date(2025, 11, 20),
      type: "break",
      description: "Start of Christmas Vacation",
    },
    {
      id: 10,
      title: "Intramurals Week",
      start: new Date(2025, 10, 10),
      end: new Date(2025, 10, 14),
      type: "activity",
      description: "Annual Sports and Cultural Festival",
    },
  ];

  const eventStyleGetter = (event) => {
    const styleMap = {
      academic: { backgroundColor: "#04508c", color: "white" },
      holiday: { backgroundColor: "#dc2626", color: "white" },
      meeting: { backgroundColor: "#facf20", color: "#000" },
      exam: { backgroundColor: "#7c3aed", color: "white" },
      training: { backgroundColor: "#059669", color: "white" },
      break: { backgroundColor: "#f97316", color: "white" },
      activity: { backgroundColor: "#ec4899", color: "white" },
    };

    return {
      style: styleMap[event.type] || { backgroundColor: "#04508c", color: "white" },
    };
  };

  const filteredEvents = useMemo(() => {
    const currentMonth = date.getMonth();
    const currentYear = date.getFullYear();

    return events.filter((event) => {
      const eventDate = new Date(event.start);
      return eventDate.getMonth() === currentMonth && eventDate.getFullYear() === currentYear;
    });
  }, [date]);

  const sortedEvents = useMemo(() => {
    return [...filteredEvents].sort((a, b) => a.start - b.start);
  }, [filteredEvents]);

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50">
      <Heading
        subtitle="School Events"
        title="Academic Calendar"
        description="Stay updated with important dates, events, and activities throughout the school year"
        subtitleColor="text-primary"
        titleColor="text-primary"
        descriptionColor="text-gray-600"
        alignment="center"
        maxWidth="max-w-2xl"
      />

      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full justify-center sm:justify-start">
            <DuolingoButton
              variant={view === "month" ? "primary" : "tertiary"}
              size="small"
              onClick={() => {
                setView("month");
                setShowList(false);
              }}
              className="flex-1 sm:flex-none"
            >
              Month
            </DuolingoButton>

            <DuolingoButton
              variant={view === "week" ? "primary" : "tertiary"}
              size="small"
              onClick={() => {
                setView("week");
                setShowList(false);
              }}
              className="flex-1 sm:flex-none"
            >
              Week
            </DuolingoButton>

            <DuolingoButton
              variant={view === "day" ? "primary" : "tertiary"}
              size="small"
              onClick={() => {
                setView("day");
                setShowList(false);
              }}
              className="flex-1 sm:flex-none"
            >
              Day
            </DuolingoButton>

            <DuolingoButton
              variant={showList ? "primary" : "tertiary"}
              size="small"
              onClick={() => setShowList(!showList)}
              className="flex-1 sm:flex-none"
            >
              List
            </DuolingoButton>
          </div>

          <DuolingoButton variant="tertiary" size="small" onClick={() => setDate(new Date())}>
            Today
          </DuolingoButton>
        </div>

        <div className="flex flex-wrap gap-3 mb-6 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#04508c]"></div>
            <span className="text-xs text-gray-600">Academic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-600"></div>
            <span className="text-xs text-gray-600">Holiday</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-[#facf20]"></div>
            <span className="text-xs text-gray-600">Meeting</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-600"></div>
            <span className="text-xs text-gray-600">Exam</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-600"></div>
            <span className="text-xs text-gray-600">Training</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-orange-500"></div>
            <span className="text-xs text-gray-600">Break</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-pink-600"></div>
            <span className="text-xs text-gray-600">Activity</span>
          </div>
        </div>

        {!showList ? (
          <div style={{ height: "600px" }}>
            <BigCalendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              view={view}
              onView={setView}
              onNavigate={setDate}
              date={date}
              eventPropGetter={eventStyleGetter}
              style={{ height: "100%" }}
              popup
            />
          </div>
        ) : (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-primary mb-4">Events for {format(date, "MMMM yyyy")}</h3>
            {sortedEvents.length > 0 ? (
              sortedEvents.map((event) => (
                <div
                  key={event.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: eventStyleGetter(event).style.backgroundColor }}
                        ></div>
                        <h4 className="font-bold text-primary">{event.title}</h4>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <CalendarIcon className="h-3 w-3" />
                        <span>
                          {format(event.start, "MMM d, yyyy")}
                          {event.start.getTime() !== event.end.getTime() && ` - ${format(event.end, "MMM d, yyyy")}`}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700 capitalize">
                      {event.type}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12 text-gray-500">
                <CalendarIcon className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No events scheduled for this month</p>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
