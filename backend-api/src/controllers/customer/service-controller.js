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