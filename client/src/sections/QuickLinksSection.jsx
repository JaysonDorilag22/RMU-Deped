import React from "react";
import Heading from "../components/Heading";
import Card from "../components/Card";
import DuolingoButton from "../components/DuolingoButton";
import { quickLinksData } from "../assets/quicklinksImages";

export default function QuickLinksSection() {
  

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <Heading
        subtitle="Quick Links"
        title="Access Resources & Services"
        description="Find important information, forms, and tools to support your educational journey"
        subtitleColor="text-primary"
        titleColor="text-primary"
        descriptionColor="text-gray-600"
        alignment="center"
        maxWidth="max-w-xl"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {quickLinksData.map((item) => (
          <Card
            key={item.id}
            image={item.image}
            title={item.title}
            description={item.description}
            titleColor="text-primary"
            descriptionColor="text-gray-600"
            className="hover:border-primary/20"
            titleClassName="text-lg"
          >
            <div className="mt-4 pt-2">
              <DuolingoButton 
                variant="tertiary"
                size="small"
                className="w-full"
                onClick={() => console.log(`Clicked: ${item.title}`)}
              >
                Learn More
              </DuolingoButton>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}