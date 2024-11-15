<template>
  <!-- Empty State -->
  <div class="empty-state" v-if="true">
    <div class="empty-illustration">
      <div class="icon-container">
        <div class="icon-circle"></div>
        <i class="fas fa-calendar-times main-icon"></i>
        <div class="floating-elements">
          <i class="fas fa-star star-1"></i>
          <i class="fas fa-star star-2"></i>
          <i class="fas fa-star star-3"></i>
          <i class="fas fa-circle circle-1"></i>
          <i class="fas fa-circle circle-2"></i>
        </div>
      </div>
    </div>
    <h3>Chưa có đơn đặt phòng nào</h3>
    <p>Hãy đặt phòng ngay để trải nghiệm dịch vụ đẳng cấp của chúng tôi!</p>
    <router-link to="/rooms" class="browse-button">
      <span>Xem phòng ngay</span>
      <i class="fas fa-arrow-right"></i>
    </router-link>
  </div>
</template>

<style scoped>
.empty-state {
  text-align: center;
  padding: 60px 20px;
  max-width: 500px;
  margin: 40px auto;
}

.icon-container {
  position: relative;
  width: 160px;
  height: 160px;
  margin: 0 auto 40px;
}

.icon-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: linear-gradient(145deg, #1e3c7220, #2a529820);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.main-icon {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 48px;
  color: #1e3c72;
  animation: float 3s infinite ease-in-out;
}

.floating-elements i {
  position: absolute;
}

.star-1, .star-2, .star-3 {
  color: #ffd700;
  animation: twinkle 2s infinite;
}

.star-1 {
  top: 20%;
  left: 20%;
  font-size: 16px;
}

.star-2 {
  top: 30%;
  right: 20%;
  font-size: 14px;
  animation-delay: 0.3s;
}

.star-3 {
  bottom: 25%;
  left: 30%;
  font-size: 12px;
  animation-delay: 0.6s;
}

.circle-1, .circle-2 {
  color: #2a5298;
  opacity: 0.3;
}

.circle-1 {
  top: 15%;
  right: 25%;
  font-size: 8px;
  animation: twinkle 2s infinite 1s;
}

.circle-2 {
  bottom: 20%;
  right: 30%;
  font-size: 10px;
  animation: twinkle 2s infinite 1.5s;
}

h3 {
  font-size: 1.8rem;
  color: #1e3c72;
  margin-bottom: 16px;
  font-weight: 600;
}

p {
  color: #666;
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 30px;
  max-width: 400px;
  margin-left: auto;
  margin-right: auto;
}

.browse-button {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 14px 32px;
  background: linear-gradient(145deg, #1e3c72, #2a5298);
  color: white;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.browse-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 60, 114, 0.2);
}

.browse-button i {
  transition: transform 0.3s ease;
}

.browse-button:hover i {
  transform: translateX(5px);
}

@keyframes pulse {
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.3; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0.2; }
}

@keyframes float {
  0%, 100% { transform: translate(-50%, -50%); }
  50% { transform: translate(-50%, -60%); }
}

@keyframes twinkle {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.3); }
}

@media (max-width: 768px) {
  .icon-container {
    width: 120px;
    height: 120px;
  }

  .icon-circle {
    width: 90px;
    height: 90px;
  }

  .main-icon {
    font-size: 36px;
  }

  h3 {
    font-size: 1.5rem;
  }

  p {
    font-size: 1rem;
  }

  .browse-button {
    padding: 12px 24px;
  }
}
</style>