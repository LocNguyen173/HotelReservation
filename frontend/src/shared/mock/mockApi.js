import axios from 'axios';
import { getRoomTypeById, getSearchableRoomTypes, mockRoomTypes, mockServices } from './hotelMockData';

export const isMockDataEnabled = import.meta.env.VITE_USE_MOCK_DATA === 'true';

const clone = (value) => JSON.parse(JSON.stringify(value));

const buildResponse = (config, data, status = 200) => ({
  data: clone(data),
  status,
  statusText: status >= 400 ? 'Error' : 'OK',
  headers: {},
  config,
  request: {}
});

const getRequestPath = (config) => {
  const baseURL = config.baseURL || window.location.origin;
  return new URL(config.url, baseURL).pathname;
};

const handleMockRequest = (config) => {
  const path = getRequestPath(config);
  const method = (config.method || 'get').toLowerCase();

  if (method === 'get' && path === '/api/customer/rooms-by-types') {
    return buildResponse(config, mockRoomTypes);
  }

  if (method === 'get' && path === '/api/customer/search-rooms') {
    return buildResponse(config, {
      success: true,
      data: getSearchableRoomTypes(config.params?.guests)
    });
  }

  const availabilityMatch = path.match(/^\/api\/customer\/room-types\/(\d+)\/availability$/);
  if (method === 'get' && availabilityMatch) {
    const roomType = getRoomTypeById(availabilityMatch[1]);
    return buildResponse(config, {
      available: Boolean(roomType?.hasAvailableRooms),
      available_count: roomType?.availableRoomsCount || 0
    });
  }

  const roomTypeMatch = path.match(/^\/api\/customer\/room-types\/(\d+)$/);
  if (method === 'get' && roomTypeMatch) {
    const roomType = getRoomTypeById(roomTypeMatch[1]);

    if (!roomType) {
      return buildResponse(config, { message: 'Room type not found' }, 404);
    }

    return buildResponse(config, roomType);
  }

  if (method === 'get' && path === '/api/customer/services') {
    return buildResponse(config, mockServices);
  }

  if (method === 'get' && path === '/api/customer/services/allServices') {
    return buildResponse(config, {
      success: true,
      data: mockServices
    });
  }

  if (method === 'post' && path === '/api/customer/bookings') {
    return buildResponse(config, {
      booking_id: Date.now(),
      booking_status: 'Pending'
    }, 201);
  }

  return null;
};

export const createMockAdapter = (fallbackAdapter) => async (config) => {
  const mockResponse = handleMockRequest(config);

  if (mockResponse) {
    return mockResponse;
  }

  return fallbackAdapter(config);
};

export const setupMockApi = () => {
  if (!isMockDataEnabled) {
    return;
  }

  const fallbackAdapter = axios.getAdapter(axios.defaults.adapter);
  axios.defaults.baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
  axios.defaults.adapter = createMockAdapter(fallbackAdapter);
};
