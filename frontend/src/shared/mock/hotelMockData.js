const roomAmenities = {
  basic: [
    {
      amenity_id: 1,
      amenity_name: 'Wifi',
      description: 'High-speed wireless internet',
      category: 'Tiện nghi cơ bản'
    },
    {
      amenity_id: 2,
      amenity_name: 'Smart TV',
      description: 'Smart TV with entertainment channels',
      category: 'Tiện nghi cơ bản'
    },
    {
      amenity_id: 3,
      amenity_name: 'Air Conditioning',
      description: 'Individual air conditioning',
      category: 'Tiện nghi cơ bản'
    }
  ],
  premium: [
    {
      amenity_id: 4,
      amenity_name: 'Mini Bar',
      description: 'Curated drinks and snacks',
      category: 'Tiện nghi cao cấp'
    },
    {
      amenity_id: 5,
      amenity_name: 'Bathtub',
      description: 'Premium bathtub',
      category: 'Tiện nghi cao cấp'
    },
    {
      amenity_id: 6,
      amenity_name: 'Coffee Machine',
      description: 'In-room coffee machine',
      category: 'Tiện nghi cao cấp'
    }
  ],
  family: [
    {
      amenity_id: 7,
      amenity_name: 'Kitchen',
      description: 'Kitchenette with essential equipment',
      category: 'Tiện nghi gia đình'
    },
    {
      amenity_id: 8,
      amenity_name: 'Dining Area',
      description: 'Private dining area',
      category: 'Tiện nghi gia đình'
    },
    {
      amenity_id: 9,
      amenity_name: 'Kids Corner',
      description: 'Safe play corner for children',
      category: 'Tiện nghi gia đình'
    }
  ],
  signature: [
    {
      amenity_id: 10,
      amenity_name: 'Balcony',
      description: 'Private balcony with city view',
      category: 'Tiện nghi đặc biệt'
    },
    {
      amenity_id: 11,
      amenity_name: 'Panoramic View',
      description: 'Panoramic city skyline view',
      category: 'Tiện nghi đặc biệt'
    },
    {
      amenity_id: 12,
      amenity_name: 'Butler Service',
      description: 'On-demand butler service',
      category: 'Tiện nghi đặc biệt'
    }
  ]
};

const groupAmenities = (amenities) => amenities.reduce((groups, amenity) => {
  if (!groups[amenity.category]) {
    groups[amenity.category] = [];
  }

  groups[amenity.category].push(amenity);
  return groups;
}, {});

const createRoomType = ({
  room_type_id,
  type_name,
  description,
  base_price,
  capacity,
  room_size,
  bed_type,
  view_type,
  images,
  amenities,
  availableRoomsCount,
  promotion = false
}) => ({
  room_type_id,
  type_name,
  description,
  base_price,
  capacity,
  room_size,
  bed_type,
  view_type,
  images,
  amenities: groupAmenities(amenities),
  hasAvailableRooms: availableRoomsCount > 0,
  availableRoomsCount,
  available_rooms: availableRoomsCount,
  promotion
});

export const mockRoomTypes = [
  createRoomType({
    room_type_id: 1,
    type_name: 'Deluxe King',
    description: 'Phòng Deluxe King rộng rãi với nội thất hiện đại, phù hợp cho khách công tác hoặc cặp đôi.',
    base_price: 1450000,
    capacity: 2,
    room_size: 36,
    bed_type: '1 King Bed',
    view_type: 'city',
    images: ['/images/rooms/Image-63.jpg', '/images/rooms/Image-64.jpg', '/images/rooms/Image-65.jpg'],
    amenities: [...roomAmenities.basic, roomAmenities.premium[2]],
    availableRoomsCount: 6,
    promotion: true
  }),
  createRoomType({
    room_type_id: 2,
    type_name: 'Premium Twin',
    description: 'Không gian tiện nghi với hai giường đơn, phù hợp cho bạn bè hoặc khách đi công tác theo nhóm.',
    base_price: 1850000,
    capacity: 2,
    room_size: 40,
    bed_type: '2 Twin Beds',
    view_type: 'city',
    images: ['/images/rooms/Image-66.jpg', '/images/rooms/Image-67.jpg', '/images/rooms/Image-68.jpg'],
    amenities: [...roomAmenities.basic, roomAmenities.premium[0], roomAmenities.signature[0]],
    availableRoomsCount: 4
  }),
  createRoomType({
    room_type_id: 3,
    type_name: 'Executive Suite',
    description: 'Suite cao cấp có khu tiếp khách riêng, bồn tắm và tầm nhìn rộng ra thành phố.',
    base_price: 3200000,
    capacity: 3,
    room_size: 58,
    bed_type: '1 King Bed + Sofa',
    view_type: 'sea',
    images: ['/images/rooms/Image-69.jpg', '/images/rooms/Image-70.jpg', '/images/rooms/Image-71.jpg'],
    amenities: [...roomAmenities.basic, ...roomAmenities.premium, roomAmenities.signature[1]],
    availableRoomsCount: 3,
    promotion: true
  }),
  createRoomType({
    room_type_id: 4,
    type_name: 'Family Suite',
    description: 'Phòng gia đình có khu ăn uống riêng và tiện ích phù hợp cho trẻ em.',
    base_price: 4100000,
    capacity: 5,
    room_size: 76,
    bed_type: '1 King Bed + 2 Twin Beds',
    view_type: 'garden',
    images: ['/images/rooms/Image-72.jpg', '/images/rooms/Image-73.jpg', '/images/rooms/Image-74.jpg'],
    amenities: [...roomAmenities.basic, ...roomAmenities.family, roomAmenities.premium[0]],
    availableRoomsCount: 2
  }),
  createRoomType({
    room_type_id: 5,
    type_name: 'Presidential Suite',
    description: 'Không gian lưu trú sang trọng nhất với dịch vụ quản gia và tầm nhìn toàn cảnh.',
    base_price: 7200000,
    capacity: 6,
    room_size: 118,
    bed_type: '2 King Beds',
    view_type: 'sea',
    images: ['/images/rooms/Image-75.jpg', '/images/rooms/Image-76.jpg', '/images/rooms/Image-77.jpg', '/images/rooms/Image-78.jpg'],
    amenities: [...roomAmenities.basic, ...roomAmenities.premium, ...roomAmenities.signature],
    availableRoomsCount: 1
  }),
  createRoomType({
    room_type_id: 6,
    type_name: 'Garden Studio',
    description: 'Studio yên tĩnh hướng vườn, phù hợp cho kỳ nghỉ ngắn ngày và làm việc từ xa.',
    base_price: 1250000,
    capacity: 2,
    room_size: 32,
    bed_type: '1 Queen Bed',
    view_type: 'garden',
    images: ['/images/rooms/Image-79.jpg', '/images/rooms/Image-80.jpg', '/images/rooms/Image-81.jpg'],
    amenities: [...roomAmenities.basic],
    availableRoomsCount: 5
  })
];

export const mockServices = [
  {
    service_id: 1,
    service_name: 'Airport Transfer',
    description: 'Đưa đón sân bay bằng xe riêng theo lịch hẹn.',
    price: 450000,
    image_url: '/images/services/1.jpg'
  },
  {
    service_id: 2,
    service_name: 'Buffet Sáng',
    description: 'Buffet sáng quốc tế với món Á, Âu và quầy đồ uống tươi.',
    price: 280000,
    image_url: '/images/services/2.jpg'
  },
  {
    service_id: 3,
    service_name: 'Spa',
    description: 'Liệu trình thư giãn toàn thân trong 60 phút.',
    price: 850000,
    image_url: '/images/services/9.jpeg'
  },
  {
    service_id: 4,
    service_name: 'Room Service',
    description: 'Phục vụ món ăn và đồ uống tại phòng 24/7.',
    price: 180000,
    image_url: '/images/services/7.webp'
  },
  {
    service_id: 5,
    service_name: 'Gym Access',
    description: 'Vé sử dụng phòng tập và khu xông hơi trong ngày.',
    price: 150000,
    image_url: '/images/services/6.jpg'
  },
  {
    service_id: 6,
    service_name: 'Laundry',
    description: 'Giặt ủi trong ngày cho trang phục cá nhân.',
    price: 120000,
    image_url: '/images/services/10.jpg'
  },
  {
    service_id: 7,
    service_name: 'Mini Bar',
    description: 'Gói đồ uống và snack bổ sung cho mini bar.',
    price: 220000,
    image_url: '/images/services/7.jpg'
  },
  {
    service_id: 8,
    service_name: 'Car Rental - SUV',
    description: 'Thuê xe SUV kèm tài xế theo ngày.',
    price: 1600000,
    image_url: '/images/services/4.jfif'
  }
];

export const getRoomTypeById = (roomTypeId) => mockRoomTypes.find(
  (roomType) => roomType.room_type_id === Number(roomTypeId)
);

export const getSearchableRoomTypes = (guests) => mockRoomTypes
  .filter((roomType) => roomType.capacity >= Number(guests || 1))
  .filter((roomType) => roomType.hasAvailableRooms)
  .map((roomType) => ({
    ...roomType,
    amenities: Object.values(roomType.amenities)
      .flat()
      .map((amenity) => amenity.amenity_name)
  }));
