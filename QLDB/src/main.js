import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap'

createApp(App).use(router).mount('#app')

// Xóa dữ liệu cũ có blob URL và tạo dữ liệu mẫu mới
if (!localStorage.getItem('baiviet') || localStorage.getItem('baiviet').includes('blob:')) {
  localStorage.removeItem('baiviet') // Xóa dữ liệu cũ
  
  const demoPosts = [
    {
      tieuDe: 'Cách Hà Nội khoảng 160 km, TP Hạ Long thuộc tỉnh Quảng Ninh là một điểm du lịch nổi tiếng không chỉ của miền Bắc, toàn quốc mà trên khắp thế giới. Hạ Long có vịnh biển, có các di sản thế giới, các hoạt động du lịch phong phú, đồ ăn ngon...',
      noiDung: 'TP Hạ Long nằm ở miền Bắc nên khí hậu đủ 4 mùa. Các tháng 4-6 trời ấm không mưa, tháng 6-8 nắng nóng có thể có mưa bão, tháng 9-12 tiết trời mát dần và trở lạnh. Mỗi mùa ở đây lại có một vẻ đẹp riêng, mùa hè bạn tới Hạ Long bơi lội, tắm nắng thì mùa xuân, thu mát mẻ thích hợp để ngắm một Hạ Long bớt ồn ào hơn và tham gia các hoạt động ngoài trời cũng như khám phá các khu vui chơi giải trí. Mùa cao điểm là từ tháng 6 đến tháng 8, thành phố đông đúc, đặc biệt vào dịp cuối tuần.',
      anh: '/img/halong.jpg', // Để trống hoặc dùng URL ảnh thật
      thoiGian: new Date().toLocaleString(),
      tacGia: 'Admin'
    },
    {
      tieuDe: 'Thành phố Đà Nẵng nằm ở miền Trung, chia đều khoảng cách giữa thủ đô Hà Nội và TP HCM. Đà Nẵng còn là trung tâm của 3 di sản văn hóa thế giới là Cố đô Huế, phố cổ Hội An và thánh địa Mỹ Sơn. Phía bắc Đà Nẵng giáp tỉnh Thừa Thiên - Huế, phía tây và nam giáp tỉnh Quảng Nam, phía đông giáp biển Đông.',
      noiDung: 'Đà Nẵng là nơi chuyển tiếp đan xen giữa khí hậu miền Bắc và miền Nam, với tính trội là khí hậu nhiệt đới ở phía Nam. Mỗi năm có hai mùa rõ rệt: mùa khô từ tháng 1 đến tháng 7 và mùa mưa từ tháng 8 đến tháng 12, đôi khi có những đợt rét mùa đông nhưng không kéo dài và trời không rét đậm.',
      anh: '/img/danang.jpg',
      thoiGian: new Date().toLocaleString(),
      tacGia: 'Admin'
    },
    {
      tieuDe: 'Trọn bộ kinh nghiệm du lịch Hà Nội: Khám phá nét đặc sắc của Thủ đô',
      noiDung: 'Hà Nội có lịch sử lâu đời cùng văn hóa truyền thống đậm đà bản sắc của dân tộc Việt Nam, là địa điểm du lịch vô cùng quyến rũ. Mảnh đất Thủ đô là nơi có nhiều di tích nhất tại Việt Nam, với 3840 di tích và 1164 di tích cấp quốc gia.Hà Nội còn sở hữu rất nhiều “danh hiệu UNESCO” như: ca trù, tín ngưỡng thờ Mẫu, bia tiến sĩ Văn Miếu Thăng Long, kéo co… Đặc biệt, thành phố Hà Nội nằm trong trọng tâm của tam giác du lịch nổi tiếng Ninh Bình - Quảng Ninh - Lào Cai. Tại Hà Nội, bạn có thể dễ dàng di chuyển đến rất nhiều địa phương khác.',
      anh: '/img/hanoi.jpg',
      thoiGian: new Date().toLocaleString(),
      tacGia: 'Admin'
    }
  ];
  localStorage.setItem('baiviet', JSON.stringify(demoPosts));
}
  
