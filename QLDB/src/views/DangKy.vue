
<!-- tk:ducla@fpt.edu.vn
mk:duc123147 -->
<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6 col-lg-4">
        <div class="card shadow">
          <div class="card-body p-4">
            <h2 class="text-center mb-4 text-primary">Đăng ký</h2>
            
            <form @submit.prevent="dangKy">
              <div class="mb-3">
                <label class="form-label fw-bold">Tên người dùng</label>
                <div class="input-group">
                  <span class="input-group-text">
                    <i class="bi bi-person"></i>
                  </span>
                  <input 
                    v-model="ten" 
                    type="text" 
                    class="form-control" 
                    placeholder="Nhập tên người dùng"
                    required
                    autocomplete="name"
                    :class="{ 'is-invalid': errors.ten }"
                  >
                  <div class="invalid-feedback" v-if="errors.ten">
                    {{ errors.ten }}
                  </div>
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-bold">Email</label>
                <div class="input-group">
                  <span class="input-group-text">
                    <i class="bi bi-envelope"></i>
                  </span>
                  <input 
                    v-model="email" 
                    type="email" 
                    class="form-control" 
                    placeholder="example@email.com"
                    required
                    autocomplete="email"
                    :class="{ 'is-invalid': errors.email }"
                  >
                  <div class="invalid-feedback" v-if="errors.email">
                    {{ errors.email }}
                  </div>
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-bold">Mật khẩu</label>
                <div class="input-group">
                  <span class="input-group-text">
                    <i class="bi bi-lock"></i>
                  </span>
                  <input 
                    v-model="matKhau" 
                    type="password" 
                    class="form-control" 
                    placeholder="Nhập mật khẩu"
                    required
                    autocomplete="new-password"
                    :class="{ 'is-invalid': errors.matKhau }"
                  >
                  <div class="invalid-feedback" v-if="errors.matKhau">
                    {{ errors.matKhau }}
                  </div>
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label fw-bold">Xác nhận mật khẩu</label>
                <div class="input-group">
                  <span class="input-group-text">
                    <i class="bi bi-lock-fill"></i>
                  </span>
                  <input 
                    v-model="xacNhanMatKhau" 
                    type="password" 
                    class="form-control" 
                    placeholder="Nhập lại mật khẩu"
                    required
                    autocomplete="new-password"
                    :class="{ 'is-invalid': errors.xacNhanMatKhau }"
                  >
                  <div class="invalid-feedback" v-if="errors.xacNhanMatKhau">
                    {{ errors.xacNhanMatKhau }}
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                class="btn btn-primary w-100 mb-3"
                :disabled="isLoading"
              >
                <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                {{ isLoading ? 'Đang đăng ký...' : 'Đăng ký' }}
              </button>

              <div class="text-center">
                <small class="text-muted">
                  Đã có tài khoản? 
                  <router-link to="/dangnhap" class="text-decoration-none">Đăng nhập</router-link>
                </small>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      ten: '',
      email: '',
      matKhau: '',
      xacNhanMatKhau: '',
      isLoading: false,
      errors: {}
    }
  },
  methods: {
    validateForm() {
      this.errors = {}
      
      if (!this.ten.trim()) {
        this.errors.ten = 'Tên người dùng không được để trống'
      } else if (this.ten.length < 3) {
        this.errors.ten = 'Tên người dùng phải có ít nhất 3 ký tự'
      }
      
      if (!this.email.trim()) {
        this.errors.email = 'Email không được để trống'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
        this.errors.email = 'Email không hợp lệ'
      }
      
      if (!this.matKhau) {
        this.errors.matKhau = 'Mật khẩu không được để trống'
      } else if (this.matKhau.length < 6) {
        this.errors.matKhau = 'Mật khẩu phải có ít nhất 6 ký tự'
      }
      
      if (this.matKhau !== this.xacNhanMatKhau) {
        this.errors.xacNhanMatKhau = 'Mật khẩu xác nhận không khớp'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async dangKy() {
      if (!this.validateForm()) {
        return
      }
      
      this.isLoading = true
      
      try {
        // Kiểm tra email đã tồn tại chưa
        const ds = JSON.parse(localStorage.getItem('nguoiDungs') || '[]')
        const existingUser = ds.find(user => user.email === this.email)
        
        if (existingUser) {
          this.errors.email = 'Email này đã được đăng ký'
          return
        }
        
        // Thêm người dùng mới
        ds.push({
          id: Date.now(),
          ten: this.ten.trim(),
          email: this.email.trim(),
          matKhau: this.matKhau
        })
        localStorage.setItem('nguoiDungs', JSON.stringify(ds))
        
        // Giả lập delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        alert('Đăng ký thành công!')
        this.$router.push('/dangnhap')
      } catch (error) {
        alert('Có lỗi xảy ra, vui lòng thử lại!')
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>

<style scoped>
.card {
  border: none;
  border-radius: 15px;
}

.card-body {
  border-radius: 15px;
}

.input-group-text {
  background-color: #f8f9fa;
  border-right: none;
}

.form-control {
  border-left: none;
}

.form-control:focus {
  box-shadow: none;
  border-color: #ced4da;
}

.btn-primary {
  background: linear-gradient(45deg, #007bff, #0056b3);
  border: none;
  border-radius: 25px;
  padding: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0, 123, 255, 0.4);
}

.form-label {
  color: #495057;
  margin-bottom: 8px;
}
</style>