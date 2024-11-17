const knex = require("../../db/knex");

// Get all active services
exports.getServices = async (req, res) => {
  try {
    console.log('Fetching services...');
    
    const services = await knex("Services")
      .select([
        "service_id",
        "service_name", 
        "description",
        "price"
      ]);
    
    console.log('Services fetched:', services);

    if (!services.length) {
      console.log('No services found');
      return res.status(404).json({
        message: "Không tìm thấy dịch vụ nào"
      });
    }

    res.status(200).json(services);

  } catch (error) {
    console.error("Error details:", error);
    res.status(500).json({
      message: "Lỗi khi lấy danh sách dịch vụ",
      error: error.message
    });
  }
};

// Get service by id
exports.getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await knex("Services")
      .select([
        "service_id",
        "service_name",
        "description", 
        "price"
      ])
      .where("service_id", id)
      .first();

    if (!service) {
      return res.status(404).json({
        message: "Không tìm thấy dịch vụ"
      });
    }

    res.status(200).json(service);

  } catch (error) {
    console.error("Error fetching service:", error);
    res.status(500).json({
      message: "Lỗi khi lấy thông tin dịch vụ",
      error: error.message 
    });
  }
};



// Get all services for display
exports.getAllServices = async (req, res) => {
  try {
    console.log('Fetching all services...');
    
    // Lấy dịch vụ không trùng lặp
    const services = await knex("Services")
      .select([
        "service_id",
        "service_name", 
        "description",
        "price"
      ])
      .groupBy("service_name") // Nhóm theo tên dịch vụ để loại bỏ trùng lặp
      .orderBy("service_name", "asc");

    if (!services || services.length === 0) {
      return res.status(200).json({
        success: false,
        message: "Không có dịch vụ nào",
        data: []
      });
    }

    // Format dữ liệu trước khi gửi về client
    const formattedServices = services.map(service => ({
      service_id: service.service_id,
      service_name: service.service_name,
      description: service.description,
      price: parseFloat(service.price),
      image_url: `/images/services/${service.service_name.toLowerCase().replace(/ /g, '-')}.jpg`
    }));

    console.log('Formatted services:', formattedServices);

    return res.status(200).json({
      success: true,
      data: formattedServices
    });

  } catch (error) {
    console.error("Error fetching services:", error);
    return res.status(500).json({
      success: false,
      message: "Lỗi khi tải danh sách dịch vụ",
      error: error.message
    });
  }
};