module.exports = {
    development: {
      client: 'mysql2',
      connection: {
        host: 'database-2.cv20qo0q8bre.ap-southeast-2.rds.amazonaws.com',
        user: 'root', // thay bằng username của bạn
        password: '9W8RQuAdnZylXZAmb68P', // thay bằng password của bạn
        database: 'hotel_booking', // thay bằng tên database của bạn
        port: 3000
      },
      migrations: {
        directory: './migrations'
      },
      seeds: {
        directory: './seeds'
      }
    }
  };