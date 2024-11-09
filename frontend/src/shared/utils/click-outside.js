export default {
  mounted(el, binding) {
    el._clickOutside = (event) => {
      // Kiểm tra xem click có phải ở ngoài element và không phải là modal-overlay
      const isClickOutside = !el.contains(event.target) && 
                           !event.target.classList.contains('modal-overlay');
      
      if (isClickOutside && binding.value) {
        binding.value();
      }
    };
    
    // Sử dụng setTimeout để tránh trigger ngay khi modal mở
    setTimeout(() => {
      document.addEventListener('click', el._clickOutside);
    }, 0);
  },
  
  unmounted(el) {
    // Cleanup
    if (el._clickOutside) {
      document.removeEventListener('click', el._clickOutside);
      delete el._clickOutside;
    }
  }
};