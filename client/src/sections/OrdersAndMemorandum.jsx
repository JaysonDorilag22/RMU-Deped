import React from "react";
import Heading from "../components/Heading";
import Card from "../components/Card";
import DuolingoButton from "../components/DuolingoButton";
import { Calendar } from 'lucide-react';

export default function OrdersAndMemorandum() {
  const depedOrdersData = [
    {
      id: 1,
      date: "October 3, 2025",
      orderNumber: "DO 032, s. 2025",
      title:
        "Guidelines on the Selection of Recipients and Minimum Requirements for the Construction of Inclusive Learning Resource Centers",
      description:
        "Guidelines on the Selection of Recipients and Minimum Requirements for the Construction of Inclusive Learning Resource Centers",
    },
    {
      id: 2,
      date: "September 29, 2025",
      orderNumber: "DO 031, s. 2025",
      title:
        "Amendment to DepEd Order No. 20, s. 2017 (Guidelines on the Implementation of the Educational Service Contracting and Teachers' Salary Subsidy Programs in Junior High School Effective School Year 2017–2018)",
      description:
        "Amendment to DepEd Order No. 20, s. 2017 (Guidelines on the Implementation of the Educational Service Contracting and Teachers' Salary Subsidy Programs)",
    },
  ];

  const depedMemorandumData = [
    {
      id: 1,
      date: "October 1, 2025",
      orderNumber: "DM 089, s. 2025",
      title:
        "Guidelines on the Multi-Year Performance Management and Evaluation System for Teachers from School Years 2025–2026 to 2027–2028",
      description:
        "Guidelines on the Multi-Year Performance Management and Evaluation System (PMES) for Teachers from School Years 2025–2026 to 2027–2028",
    },
    {
      id: 2,
      date: "September 30, 2025",
      orderNumber: "DM 088, s. 2025",
      title: "Official Results of the 2025 National Festival of Talents",
      description: "Official Results of the 2025 National Festival of Talents",
    },
  ];

  const officialStatementsData = [
    {
      id: 1,
      date: "17 April 2025",
      title: "On the Graduation Ceremony Incident in Antique",
      description:
        "The Department of Education (DepEd) acknowledges the reported incident involving a school head and graduating senior high school students in the Province of Antique, wherein wearing togas during the graduation ceremony became a point of contention. The Department deeply regrets that this occasion, which should have been a celebration of students' achievements, was marred by controversy.",
    },
    {
      id: 2,
      date: "15 April 2025",
      title: "Official Statement on Anti-Bullying",
      description:
        "The Department of Education (DepEd) affirms that bullying has no place in schools. Every case is taken seriously, with swift action and sustained efforts to ensure safe and supportive learning spaces for all. Under the leadership of Secretary Sonny Angara, principal author of the Anti-Bullying Act, the Department remains committed to protecting every learner.",
    },
  ];

   return (
    <section className="py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50">
      {/* DepEd Orders Section */}
      <div className="mb-10">
        <Heading
          subtitle="Official Documents"
          title="DepEd Orders"
          description="Latest department orders and official issuances"
          subtitleColor="text-primary"
          titleColor="text-primary"
          descriptionColor="text-gray-600"
          alignment="center"
          maxWidth="max-w-2xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {depedOrdersData.map((item) => (
            <Card
              key={item.id}
              title={item.orderNumber}
              description={item.title}
              titleColor="text-primary"
              descriptionColor="text-gray-700"
              className="hover:border-primary/30 bg-white flex flex-col h-full"
              contentClassName="flex flex-col flex-grow"
              titleClassName="text-xl"
              descriptionClassName="text-sm flex-grow"
              aspectRatio=""
              onImageHover={false}
            >
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </span>
                  <DuolingoButton
                    variant="primary"
                    size="small"
                    onClick={() => console.log(`Download: ${item.orderNumber}`)}
                  >
                    Download PDF
                  </DuolingoButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* DepEd Memorandum Section */}
      <div className="mb-10">
        <Heading
          subtitle="Official Communications"
          title="DepEd Memorandum"
          description="Important memorandums and circulars from the Department"
          subtitleColor="text-primary"
          titleColor="text-primary"
          descriptionColor="text-gray-600"
          alignment="center"
          maxWidth="max-w-2xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {depedMemorandumData.map((item) => (
            <Card
              key={item.id}
              title={item.orderNumber}
              description={item.title}
              titleColor="text-primary"
              descriptionColor="text-gray-700"
              className="hover:border-primary/30 bg-white flex flex-col h-full"
              contentClassName="flex flex-col flex-grow"
              titleClassName="text-xl"
              descriptionClassName="text-sm flex-grow"
              aspectRatio=""
              onImageHover={false}
            >
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </span>
                  <DuolingoButton
                    variant="secondary"
                    size="small"
                    onClick={() => console.log(`View: ${item.orderNumber}`)}
                  >
                    View Details
                  </DuolingoButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Official Statements Section */}
      <div>
        <Heading
          subtitle="Press Releases"
          title="Official Statements"
          description="Official statements and press releases from the Department of Education"
          subtitleColor="text-primary"
          titleColor="text-primary"
          descriptionColor="text-gray-600"
          alignment="center"
          maxWidth="max-w-2xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {officialStatementsData.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              description={item.description}
              titleColor="text-primary"
              descriptionColor="text-gray-700"
              className="hover:border-primary/30 bg-white flex flex-col h-full"
              contentClassName="flex flex-col flex-grow"
              titleClassName="text-lg"
              descriptionClassName="text-sm line-clamp-3 flex-grow"
              aspectRatio=""
              onImageHover={false}
            >
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs text-gray-500 font-medium flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {item.date}
                  </span>
                  <DuolingoButton
                    variant="tertiary"
                    size="small"
                    onClick={() => console.log(`Read statement: ${item.title}`)}
                  >
                    Read Full Statement
                  </DuolingoButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}