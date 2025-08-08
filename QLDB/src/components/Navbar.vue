<template>
  <nav class="navbar navbar-expand-lg bg-gradient-custom">
    <div class="container">
      <a class="navbar-brand" href="#">MyBlog</a>
      <div class="collapse navbar-collapse">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><router-link class="nav-link" to="/">Trang chủ</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/dangky">Đăng ký</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/dangnhap">Đăng nhập</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/nguoidung">Cá nhân</router-link></li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: 'Navbar'
}
</script>
<style scoped>
.bg-gradient-custom {
  background: linear-gradient(to right, #FFFFFF, #2575fc); /* tím → xanh */
  color: white;
}

.navbar-nav .nav-link {
  color: white !important;
  transition: color 0.3s ease;
}

.navbar-nav .nav-link:hover {
  color: #ffc107 !important;
}

.navbar-brand {
  color: #ffc107 !important;
  font-weight: bold;
  font-size: 1.5rem;
}
</style>