<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6 col-lg-4">
        <div class="card shadow">
          <div class="card-body p-4">
            <h2 class="text-center mb-4 text-primary">Đăng nhập</h2>
            
            <form @submit.prevent="dangNhap">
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
                    autocomplete="current-password"
                    :class="{ 'is-invalid': errors.matKhau }"
                  >
                  <div class="invalid-feedback" v-if="errors.matKhau">
                    {{ errors.matKhau }}
                  </div>
                </div>
              </div>

              <div class="mb-3 form-check">
                <input type="checkbox" class="form-check-input" id="rememberMe" v-model="rememberMe">
                <label class="form-check-label" for="rememberMe">
                  Ghi nhớ đăng nhập
                </label>
              </div>

              <button 
                type="submit" 
                class="btn btn-primary w-100 mb-3"
                :disabled="isLoading"
              >
                <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                {{ isLoading ? 'Đang đăng nhập...' : 'Đăng nhập' }}
              </button>

              <div class="text-center">
                <small class="text-muted">
                  Chưa có tài khoản? 
                  <router-link to="/dangky" class="text-decoration-none">Đăng ký</router-link>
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
      email: '',
      matKhau: '',
      rememberMe: false,
      isLoading: false,
      errors: {}
    }
  },
  methods: {
    validateForm() {
      this.errors = {}
      
      if (!this.email.trim()) {
        this.errors.email = 'Email không được để trống'
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
        this.errors.email = 'Email không hợp lệ'
      }
      
      if (!this.matKhau) {
        this.errors.matKhau = 'Mật khẩu không được để trống'
      }
      
      return Object.keys(this.errors).length === 0
    },
    
    async dangNhap() {
      if (!this.validateForm()) {
        return
      }
      
      this.isLoading = true
      
      try {
        // Lấy danh sách người dùng từ localStorage
        const ds = JSON.parse(localStorage.getItem('nguoiDungs') || '[]')
        const user = ds.find(u => u.email === this.email && u.matKhau === this.matKhau)
        
        if (!user) {
          this.errors.email = 'Email hoặc mật khẩu không đúng'
          this.errors.matKhau = 'Email hoặc mật khẩu không đúng'
          return
        }
        
        // Lưu thông tin đăng nhập
        const userInfo = {
          id: user.id,
          ten: user.ten,
          email: user.email
        }
        
        if (this.rememberMe) {
          localStorage.setItem('user', JSON.stringify(userInfo))
        } else {
          sessionStorage.setItem('user', JSON.stringify(userInfo))
        }
        
        // Giả lập delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        alert(`Chào mừng ${user.ten}!`)
        this.$router.push('/')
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

.form-check-input:checked {
  background-color: #007bff;
  border-color: #007bff;
}
</style>