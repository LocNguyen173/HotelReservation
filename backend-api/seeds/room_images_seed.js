const {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} = require("firebase/storage");
const { app } = require("../src/config/firebaseConfig");
const fs = require("fs");
const path = require("path");

// Khởi tạo Firebase Storage
const storage = getStorage(app);

// Hàm upload ảnh lên Firebase
async function uploadImageToFirebase(localImagePath, filename) {
  try {
    // Đọc file ảnh
    const imageBuffer = fs.readFileSync(localImagePath);

    // Tạo reference đến storage
    const storageRef = ref(storage, `room_images/${filename}`);

    // Upload file
    await uploadBytes(storageRef, imageBuffer);

    // Lấy URL download
    return getDownloadURL(storageRef);
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
}

exports.seed = async function (knex) {
  try {
    console.log("Starting to seed room images...");

    // Lấy thông tin các phòng và loại phòng hiện có
    const roomsWithTypes = await knex("Rooms")
      .join("RoomTypes", "Rooms.room_type_id", "RoomTypes.room_type_id")
      .select("Rooms.room_id", "Rooms.room_type_id", "Rooms.room_number");

    console.log(`Found ${roomsWithTypes.length} rooms`);

    // Sửa lại cấu hình đường dẫn ảnh - bỏ "rooms/" ở đầu
    const roomTypeImages = {
      1: [
        // Tiêu chuẩn
        "standard/1.webp",
        "standard/2.webp",
      ],
      2: [
        // Cao cấp
        "deluxe/1.webp",
        "deluxe/2.jpg",
        "deluxe/3.jpg",
        "deluxe/4.webp",
      ],
      3: [
        // Gia đình
        "family/1.jpg",
        "family/2.webp",
        "family/3.webp",
      ],
      4: [
        // Penthouse
        "penthouse/1.jpg",
        "penthouse/2.jpg",
      ],
      5: [
        // VIP
        "vip/1.jpg",
        "vip/2.jpg",
      ],
      7: [
        // Bình dân
        "basic/1.jpg",
        "basic/2.webp",
      ],
    };

    // Upload ảnh và lưu vào database
    for (const room of roomsWithTypes) {
      const imageFiles = roomTypeImages[room.room_type_id];
      if (imageFiles) {
        for (const imageFile of imageFiles) {
          try {
            // Sửa lại đường dẫn để khớp với cấu trúc thư mục
            const localImagePath = path.join(
              __dirname,
              "../public/images/rooms",
              imageFile
            );

            // Log đường dẫn để debug
            console.log("Trying to read file:", localImagePath);

            // Upload lên Firebase và lấy URL
            const imageUrl = await uploadImageToFirebase(
              localImagePath,
              `${room.room_id}_${path.basename(imageFile)}`
            );

            // Lưu vào database
            await knex("RoomImages").insert({
              room_id: room.room_id,
              image_url: imageUrl,
            });

            console.log(
              `Added image for room ${room.room_number}: ${imageUrl}`
            );
          } catch (error) {
            console.error(
              `Error processing image for room ${room.room_number}:`,
              error
            );
          }
        }
      }
    }

    console.log("Seeding completed successfully!");
  } catch (error) {
    console.error("Error during seeding:", error);
    throw error;
  }
};
