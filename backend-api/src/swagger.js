const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Hotel Booking API',
      version: '1.0.0',
      description: 'API cho hệ thống đặt phòng khách sạn',
      contact: {
        name: 'Hotel Booking Support',
        email: 'support@example.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
      {
        url: 'https://api.yourdomain.com',
        description: 'Production server',
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      parameters: {
        PageParam: {
          name: 'page',
          in: 'query',
          description: 'Số trang',
          schema: {
            type: 'integer',
            default: 1
          }
        },
        PerPageParam: {
          name: 'per_page',
          in: 'query', 
          description: 'Số lượng item trên mỗi trang',
          schema: {
            type: 'integer',
            default: 10
          }
        }
      },
      schemas: {
        Booking: {
          type: 'object',
          properties: {
            id: {
              type: 'integer'
            },
            user_id: {
              type: 'integer'
            },
            room_id: {
              type: 'integer'  
            },
            check_in_date: {
              type: 'string',
              format: 'date'
            },
            check_out_date: {
              type: 'string',
              format: 'date'
            },
            status: {
              type: 'string',
              enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed']
            },
            created_at: {
              type: 'string',
              format: 'date-time'
            },
            updated_at: {
              type: 'string', 
              format: 'date-time'
            }
          }
        },
        Pagination: {
          type: 'object',
          properties: {
            total: {
              type: 'integer'
            },
            per_page: {
              type: 'integer'
            },
            current_page: {
              type: 'integer'
            },
            total_pages: {
              type: 'integer'
            }
          }
        }
      },
      responses: {
        Error500: {
          description: 'Lỗi server',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: false
                  },
                  message: {
                    type: 'string',
                    example: 'Internal server error'
                  }
                }
              }
            }
          }
        },
        Error404: {
          description: 'Không tìm thấy',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: false
                  },
                  message: {
                    type: 'string',
                    example: 'Resource not found'
                  }
                }
              }
            }
          }
        }
      }
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    tags: [
      {
        name: 'User/Auth',
        description: 'Các endpoints liên quan đến xác thực người dùng',
      },
      {
        name: 'Admin/Rooms',
        description: 'Quản lý phòng dành cho admin',
      },
      {
        name: 'Admin/Bookings',
        description: 'Quản lý đặt phòng dành cho admin',
      },
      {
        name: 'Customer/Bookings',
        description: 'Đặt phòng cho khách hàng',
      },
      {
        name: 'Services',
        description: 'Các dịch vụ cho khách hàng',
      },
    ],
  },
  apis: ['./src/**/*.js'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;