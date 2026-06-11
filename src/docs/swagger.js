const swaggerJsdoc = require('swagger-jsdoc');

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API P2',
      version: '1.0.0',
      description: 'API com Express, JWT, MongoDB para catalogos e PostgreSQL para usuarios.'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Ambiente local via Docker'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      },
      schemas: {
        Login: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'admin@email.com' },
            password: { type: 'string', example: 'Senha1234' }
          }
        },
        Register: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Admin' },
            email: { type: 'string', example: 'admin@email.com' },
            password: { type: 'string', example: 'Senha1234' }
          }
        },
        UserCreate: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string' },
            email: { type: 'string' },
            password: { type: 'string' },
            role: { type: 'string', enum: ['user', 'admin'] }
          }
        },
        Car: {
          type: 'object',
          required: ['brand', 'model', 'year', 'color', 'price'],
          properties: {
            brand: { type: 'string', example: 'Toyota' },
            model: { type: 'string', example: 'Corolla' },
            year: { type: 'integer', example: 2024 },
            color: { type: 'string', example: 'Prata' },
            price: { type: 'number', example: 145000 }
          }
        },
        Motorcycle: {
          type: 'object',
          required: ['brand', 'model', 'year', 'engineCapacity', 'price'],
          properties: {
            brand: { type: 'string', example: 'Honda' },
            model: { type: 'string', example: 'CB 500F' },
            year: { type: 'integer', example: 2024 },
            engineCapacity: { type: 'integer', example: 500 },
            price: { type: 'number', example: 42000 }
          }
        },
        ClothingBrand: {
          type: 'object',
          required: ['name', 'country', 'category', 'foundedYear'],
          properties: {
            name: { type: 'string', example: 'Reserva' },
            country: { type: 'string', example: 'Brasil' },
            category: { type: 'string', example: 'Casual' },
            foundedYear: { type: 'integer', example: 2004 }
          }
        }
      }
    }
  },
  apis: ['./src/docs/swagger.paths.js']
});

module.exports = swaggerSpec;
