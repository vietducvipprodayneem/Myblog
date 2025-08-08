import { createRouter, createWebHistory } from 'vue-router'

import TrangChu from '../views/TrangChu.vue'
import DangKy from '../views/DangKy.vue'
import DangNhap from '../views/DangNhap.vue'
import TaoBaiViet from '../views/TaoBaiViet.vue'
import ChiTietBaiViet from '../views/ChiTietBaiViet.vue'
import SuaBaiViet from '../views/SuaBaiViet.vue'
import ThongTinNguoiDung from '../views/ThongTinNguoiDung.vue'

const routes = [
  { path: '/', component: TrangChu },
  { path: '/dangky', component: DangKy },
  { path: '/dangnhap', component: DangNhap },
  { path: '/baiviet/tao', component: TaoBaiViet },
  { path: '/baiviet/:id', component: ChiTietBaiViet, props: true },
  { path: '/baiviet/sua/:id', component: SuaBaiViet, props: true },
  { path: '/nguoidung', component: ThongTinNguoiDung }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

import { isLoggedIn } from '../utils/auth'

router.beforeEach((to, from, next) => {
  const authPaths = ['/baiviet/tao', '/baiviet/sua', '/nguoidung']
  const requiresAuth = authPaths.some(path => to.path.startsWith(path))
  if (requiresAuth && !isLoggedIn()) {
    alert('Bạn cần đăng nhập để truy cập!')
    return next('/dangnhap')
  }
  next()
})
