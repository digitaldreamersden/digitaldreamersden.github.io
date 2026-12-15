export interface PastEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  status: string;
  link: string;
  venue: string;
  image: string;
}

export interface UpcomingEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  status: string;
  rsvpUrl?: string;
  venue: string;
  image: string;
}

export interface EventsData {
  pastEvents: PastEvent[];
  upcomingEvents: UpcomingEvent[];
}

const eventsData: EventsData = {
  pastEvents: [
    {
      id: 'meetup-10',
      date: '2026-11-28',
      title: 'Meetup 10',
      description: 'AI and Full-Stack Development Meetup - Exploring the Future of Technology.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-10',
      venue: 'Yuniq, Chennai',
      image: '/events/event-10.jpeg',
    },
    {
      id: 'meetup-9',
      date: '2026-09-05',
      title: 'Meetup 9',
      description: 'AI and Full-Stack Development Meetup - Exploring the Future of Technology.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-9',
      venue: 'Freshworks, Chennai',
      image: '/events/event-9.jpg',
    },
    {
      id: 'meetup-8',
      date: '2026-07-04',
      title: 'Meetup 8',
      description: 'AI and Full-Stack Development - The Journey Behind Every Product.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-8',
      venue: 'Freshworks, Chennai',
      image: '/events/event-8.jpg',
    },
    {
      id: 'meetup-7',
      date: '2026-05-09',
      title: 'Meetup 7',
      description: 'AI in the real world - Use cases and best practices.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-7',
      venue: 'Yuniq, Chennai',
      image: '/events/event-7.jpeg',
    },
    {
      id: 'meetup-6',
      date: '2026-03-28',
      title: 'Digital Dreamers Den (D3) Meetup #6',
      description: 'AI Full Stack development',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-6',
      venue: 'Yuniq, Chennai',
      image: '/events/event-6.jpeg',
    },
    {
      id: 'online-event-1',
      date: '2026-02-22',
      title: 'Online Meetup #1',
      description: 'Career Guidance',
      status: 'completed',
      link: 'https://digitaldreamersden.in/online-event-1',
      venue: 'Online',
      image: '/events/online-event-1.jpeg',
    },
    {
      id: 'workshop-1',
      date: '2026-01-31',
      title: 'Workshop #1',
      description: 'Agentic AI Workshop',
      status: 'completed',
      link: 'https://digitaldreamersden.in/workshop-1',
      venue: 'Yuniq, Chennai',
      image: '/events/workshop-1.jpeg',
    },
    {
      id: 'meetup-5',
      date: '2025-11-22',
      title: 'Meetup 5',
      description:
        'Advanced topics in full-stack development and AI integration.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-5',
      venue: 'Yuniq, Chennai',
      image: '/events/event-5.jpeg',
    },
    {
      id: 'meetup-4',
      date: '2025-09-20',
      title: 'Meetup 4',
      description: 'Building scalable applications with modern frameworks.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-4',
      venue: 'Yuniq, Chennai',
      image: '/events/event-4.jpg',
    },
    {
      id: 'meetup-3',
      date: '2025-07-26',
      title: 'Meetup 3',
      description: 'Deep dive into React and Next.js best practices.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-3',
      venue: 'Kissflow, Chennai',
      image: '/events/event-3.jpeg',
    },
    {
      id: 'meetup-2',
      date: '2025-06-21',
      title: 'Meetup 2',
      description: 'Introduction to AI tools for developers.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-2',
      venue: 'ZOOMINFO,Perungudi',
      image: '/events/event-2.jpeg',
    },
    {
      id: 'meetup-1',
      date: '2025-05-03',
      title: 'Meetup 1',
      description: 'Kickoff event - Building the D3 Community.',
      status: 'completed',
      link: 'https://digitaldreamersden.in/meetup-1',
      venue: 'M2P Fintech, Chennai',
      image: '/events/event-1.jpeg',
    },
  ],
  upcomingEvents: [
    {
      id: 'vattam-1',
      date: '2026-12-26',
      title: 'Vattam 1 – AI Builders Edition',
      description: 'Introducing Vattam, a curated networking experience by Digital Dreamers Den (D3), created to bring together people who are passionate about software engineering and building with AI.',
      status: 'upcoming',
      rsvpUrl: 'https://digitaldreamersden.in/vattam-1',
      venue: 'Chennai',
      image: '/events/vattam-1.jpg',
    },
  ],
};

export default eventsData;
