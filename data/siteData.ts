import {
  BedDouble,
  Car,
  MapPinned,
  Utensils,
  Users,
  Wifi
} from 'lucide-react';

export type NavItem = {
  label: string;
  href: string;
};

export type Room = {
  name: string;
  description: string;
  features: string[];
  image: string;
};

export type Facility = {
  title: string;
  description: string;
  icon: typeof BedDouble;
};

export const siteData = {
  hotelName: 'Hotel Seven Way',
  tagline: 'Comfortable stays. Easy access. Warm hospitality.',
  mapLink:
    'https://www.google.com/maps/place/HOTEL+SEVEN+way/@6.2511846,80.9177342,17z/data=!3m1!4b1!4m6!3m5!1s0x3ae6a9e5e5212977:0xde2fdd96ac54749d!8m2!3d6.2511846!4d80.9177342!16s%2Fg%2F11vk3xxbh9',
  mapEmbed: 'https://www.google.com/maps?q=6.2511846,80.9177342&z=17&output=embed',
  address: 'Main road area, easy access to nearby transport and local attractions.',
  phone: '+94 00 000 0000',
  whatsapp: '+94 00 000 0000',
  email: 'hello@hotelsevenway.com',
  heroImage:
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1800&q=80',
  about:
    'Hotel Seven Way is a reliable and welcoming stay option designed for comfort and convenience. Whether you are traveling with family, on a business visit, or planning a short stopover, our team is here to make your stay smooth, restful, and stress-free.',
  navItems: [
    { label: 'About', href: '#about' },
    { label: 'Rooms', href: '#rooms' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Location', href: '#location' },
    { label: 'Contact', href: '#contact' }
  ] as NavItem[],
  rooms: [
    {
      name: 'Standard Room',
      description:
        'A practical and cozy room for solo travelers or short stays with all essential comforts.',
      features: ['Queen Bed', 'Air Conditioning', 'Private Bathroom'],
      image:
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80'
    },
    {
      name: 'Deluxe Room',
      description:
        'A spacious room with upgraded comfort, ideal for business guests and longer visits.',
      features: ['King Bed', 'Workspace', 'Complimentary Breakfast'],
      image:
        'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1000&q=80'
    },
    {
      name: 'Family Room',
      description:
        'A flexible room setup for families and small groups looking for comfort and convenience.',
      features: ['Multiple Beds', 'Extra Seating', 'Family-Friendly Layout'],
      image:
        'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1000&q=80'
    }
  ] as Room[],
  facilities: [
    {
      title: 'Comfortable Rooms',
      description: 'Designed for restful sleep and practical convenience.',
      icon: BedDouble
    },
    {
      title: 'Free Wi-Fi',
      description: 'Reliable internet across guest rooms and common areas.',
      icon: Wifi
    },
    {
      title: 'Parking',
      description: 'On-site parking options for easy arrivals and departures.',
      icon: Car
    },
    {
      title: 'Restaurant / Dining',
      description: 'Simple, satisfying meal options in a clean setting.',
      icon: Utensils
    },
    {
      title: 'Family Friendly',
      description: 'Comfortable environment suitable for family stays.',
      icon: Users
    },
    {
      title: 'Easy Location Access',
      description: 'Conveniently placed for local travel and day plans.',
      icon: MapPinned
    }
  ] as Facility[],
  galleryImages: [
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=900&q=80',
    'https://images.unsplash.com/photo-1615460549969-36fa19521a4f?auto=format&fit=crop&w=900&q=80'
  ]
};


