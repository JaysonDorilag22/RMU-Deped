import React from 'react';
import Heading from '../components/Heading';
import Card from '../components/Card';
import DuolingoButton from '../components/DuolingoButton';

export default function BulletinAndNewsSection() {
  const newsData = [
    {
      id: 1,
      image: "https://www.deped.gov.ph/wp-content/uploads/viber_image_2025-10-03_13-33-31-958-1024x1024.jpg",
      title: "Historic first: DepEd, CHED, TESDA, magkasama para resolbahin ang learning losses sa gitna ng kalamidad",
      description: "Sa kasaysayan, unang pagkakataon na nagsama-sama ang tatlong pangunahing ahensya ng edukasyon para sa isang layunin - ang pagtugon sa learning losses dulot ng mga kalamidad.",
      date: "October 3, 2025"
    },
    {
      id: 2,
      image: "https://www.deped.gov.ph/wp-content/uploads/viber_image_2025-10-02_17-17-37-704-1024x1024.jpg",
      title: "PBBM, Angara nag-abot ng tulong sa Cebu matapos ang lindol",
      description: "Dumalaw si Pangulong Bongbong Marcos at Education Secretary Sonny Angara sa Cebu upang maghatid ng tulong at suporta sa mga apektadong mag-aaral at paaralan matapos ang malakas na lindol.",
      date: "October 2, 2025"
    },
  ];

  const bulletinData = [
  {
    id: 1,
    image: "https://www.deped.gov.ph/wp-content/uploads/WALANG-KORAPSYON-ADVISORY-768x768.jpg",
    title: "Transparency in Procurement",
    description:
      "The Department of Education emphasizes the importance of transparency in all procurement processes to ensure accountability and proper use of public funds.",
    date: "October 4, 2025"
  },
  {
    id: 2,
    image: "https://www.deped.gov.ph/wp-content/uploads/WALANG-KORAPSYON-ADVISORY-2-768x768.jpg",
    title: "Zero Tolerance for Corruption",
    description:
      "DepEd reiterates its commitment to uphold integrity and good governance by implementing a strict zero-tolerance policy against corruption within the department.",
    date: "October 3, 2025"
  },
];

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gray-50">

      <div className="mb-10">
        <Heading
          subtitle="Latest Updates"
          title="News & Announcements"
          description="Stay informed with the latest news and developments from the Department of Education"
          subtitleColor="text-primary"
          titleColor="text-primary"
          descriptionColor="text-gray-600"
          alignment="center"
          maxWidth="max-w-2xl"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsData.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              description={item.description}
              titleColor="text-primary"
              descriptionColor="text-gray-600"
              className="hover:border-primary/20 flex flex-col h-full"
              contentClassName="flex flex-col flex-grow"
              titleClassName="text-lg"
              descriptionClassName="flex-grow"
            >
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{item.date}</span>
                  <DuolingoButton 
                    variant="primary"
                    size="small"
                    onClick={() => console.log(`Read news: ${item.title}`)}
                  >
                    Read More
                  </DuolingoButton>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div>
        <Heading
          subtitle="Important Information"
          title="Bulletins & Advisories"
          description="Official bulletins, memorandums, and important announcements for our community"
          subtitleColor="text-primary"
          titleColor="text-primary"
          descriptionColor="text-gray-600"
          alignment="center"
          maxWidth="max-w-2xl"
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bulletinData.map((item) => (
            <Card
              key={item.id}
              image={item.image}
              title={item.title}
              description={item.description}
              titleColor="text-primary"
              descriptionColor="text-gray-600"
              className="hover:border-primary/20 flex flex-col h-full"
              contentClassName="flex flex-col flex-grow"
              titleClassName="text-lg"
              descriptionClassName="flex-grow"
            >
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <span className="text-xs text-gray-500">{item.date}</span>
                  <DuolingoButton 
                    variant="secondary"
                    size="small"
                    onClick={() => console.log(`Read bulletin: ${item.title}`)}
                  >
                    View Details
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