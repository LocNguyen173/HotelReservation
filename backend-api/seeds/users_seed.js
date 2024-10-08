const { faker } = require('@faker-js/faker');
const bcrypt = require('bcrypt');

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Xóa tất cả dữ liệu hiện có trong bảng Users
  await knex('Users').del()

  const roles = await knex('Roles').select('role_id');
  const users = [];

  // Tạo 50 người dùng mẫu
  for (let i = 0; i < 50; i++) {
    const role = roles[Math.floor(Math.random() * roles.length)];
    const user = {
      username: faker.internet.userName(),
      password_hash: await bcrypt.hash(faker.internet.password(), 10),
      email: faker.internet.email(),
      role_id: role.role_id,
      created_at: faker.date.past(),
      last_login: faker.date.recent(),
      is_active: faker.datatype.boolean(),
      avatar: null // Để trống vì sẽ được lấy từ Firebase
    };

    // Thêm các trường đặc biệt cho customer (role_id = 3)
    if (role.role_id === 3) {
      user.two_factor_code = faker.number.int({ min: 100000, max: 999999 }).toString();
      user.two_factor_expires_at = faker.date.future();
      user.is_verified = faker.datatype.boolean(); // Thêm trường is_verified
    } else {
      user.is_verified = true; // Đặt is_verified = true cho admin và manager
    }

    users.push(user);
  }

  // Chèn dữ liệu vào bảng Users
  await knex('Users').insert(users);
};
