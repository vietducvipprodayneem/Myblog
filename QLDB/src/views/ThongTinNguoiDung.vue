<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <nav aria-label="breadcrumb" class="mb-4">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/" class="text-decoration-none">
                <i class="bi bi-house me-1"></i>Trang chủ
              </router-link>
            </li>
            <li class="breadcrumb-item active" aria-current="page">Thông tin cá nhân</li>
          </ol>
        </nav>

        <div class="card shadow">
          <div class="card-body p-4">
            <h2 class="text-center mb-4 text-info">
              <i class="bi bi-person-circle me-2"></i>Thông tin cá nhân
            </h2>

            <form @submit.prevent="capNhat">
              <div class="row">
                <div class="col-md-4 text-center mb-4">
                  <div class="avatar-section">
                    <div class="avatar-preview mb-3">
                      <img 
                        v-if="avatarPreview" 
                        :src="avatarPreview" 
                        class="avatar-image" 
                        alt="Ảnh đại diện"
                      >
                      <div v-else class="avatar-placeholder">
                        <i class="bi bi-person-circle display-1 text-muted"></i>
                      </div>
                    </div>
                    <div class="mb-3">
                      <input 
                        type="file" 
                        @change="chonAnh" 
                        class="form-control" 
                        accept="image/*"
                        id="avatarInput"  
                      >
                    </div>
                    <small class="text-muted">Chọn ảnh JPG, PNG (tối đa 2MB)</small>
                  </div>
                </div>

                <div class="col-md-8">
                  <div class="mb-4">
                    <label class="form-label fw-bold">Họ và tên</label>
                    <div class="input-group">
                      <span class="input-group-text">
                        <i class="bi bi-person"></i>
                      </span>
                      <input 
                        type="text" 
                        v-model="ten" 
                        class="form-control" 
                        placeholder="Nhập họ và tên..."
                        required
                        autocomplete="name"
                      />
                    </div>
                  </div>

                  <div class="mb-4">
                    <label class="form-label fw-bold">Email</label>
                    <div class="input-group">
                      <span class="input-group-text">
                        <i class="bi bi-envelope"></i>
                      </span>
                      <input
                        type="email" 
                        v-model="email" 
                        class="form-control" 
                        placeholder="Nhập email..."
                        required
                        autocomplete="email"
                      />
                    </div>
                  </div>

                  <div class="mb-4">
                    <label class="form-label fw-bold">Mật khẩu mới</label>
                    <div class="input-group">
                      <span class="input-group-text">
                        <i class="bi bi-lock"></i>
                      </span>
                      <input 
                        type="password" 
                        v-model="matKhau" 
                        class="form-control" 
                        placeholder="Nhập mật khẩu mới..."
                        minlength="6"
                        autocomplete="new-password"
                      />
                    </div>
                    <small class="text-muted">Để trống nếu không muốn thay đổi mật khẩu</small>
                  </div>

                  <div class="d-flex gap-3">
                    <button 
                      type="submit" 
                      class="btn btn-info btn-lg flex-grow-1"
                      :disabled="isLoading"
                    >
                      <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                      <i v-else class="bi bi-check-circle me-2"></i>
                      {{ isLoading ? 'Đang cập nhật...' : 'Cập nhật thông tin' }}
                    </button>
                    <button 
                      type="button" 
                      @click="dangXuat" 
                      class="btn btn-outline-danger btn-lg"
                    >
                      <i class="bi bi-box-arrow-right me-2"></i>Đăng xuất
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div class="card shadow mt-4">
          <div class="card-body p-4">
            <h5 class="card-title mb-3">
              <i class="bi bi-file-text me-2"></i>Bài viết của tôi ({{ baiViets.length }})
            </h5>
            
            <div v-if="baiViets.length === 0" class="text-center py-4">
              <i class="bi bi-file-text display-4 text-muted mb-3"></i>
              <p class="text-muted">Bạn chưa có bài viết nào. Hãy tạo bài viết đầu tiên!</p>
              <router-link to="/baiviet/tao" class="btn btn-primary">
                <i class="bi bi-plus-circle me-2"></i>Tạo bài viết
              </router-link>
            </div>

            <div v-else class="my-posts">
              <div
                v-for="(baiViet, index) in baiViets" 
                :key="index"
                class="post-item"
              >
                <div class="row align-items-center">
                  <div class="col-md-2">
                    <img 
                      v-if="baiViet.anh" 
                      :src="baiViet.anh" 
                      class="post-thumbnail" 
                      alt="Ảnh bài viết"
                    >
                    <div v-else class="post-thumbnail-placeholder">
                      <i class="bi bi-image text-muted"></i>
                    </div>
                  </div>
                  <div class="col-md-7">
                    <h6 class="post-title">{{ baiViet.tieuDe }}</h6>
                    <p class="post-excerpt">{{ truncateText(baiViet.noiDung, 100) }}</p>
                    <small class="text-muted">
                      <i class="bi bi-clock me-1"></i>{{ baiViet.thoiGian }}
                    </small>
                  </div>
                  <div class="col-md-3 text-end">
                    <div class="action-buttons">
                      <router-link 
                        :to="`/baiviet/sua/${index}`" 
                        class="btn btn-sm btn-warning"
                        title="Sửa bài viết"
                      >
                        <i class="bi bi-pencil me-1"></i>Sửa
                      </router-link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
      avatarFile: null,
      avatarPreview: null,
      baiViets: [],
      isLoading: false
    }
  },
  mounted() {
    this.loadUserInfo()
    this.loadMyPosts()
  },
  methods: {
    loadUserInfo() {
      let user = JSON.parse(localStorage.getItem('user')) || JSON.parse(sessionStorage.getItem('user'));
      if (user) {
        // Lấy thông tin đầy đủ từ danh sách người dùng
        const ds = JSON.parse(localStorage.getItem('nguoiDungs')) || [];
        const userFull = ds.find(u => u.email === user.email);
        if (userFull) {
          user = { ...user, ...userFull };
        }

        this.ten = user.ten;
        this.email = user.email;
        this.avatarPreview = user.avatar || null;
      }
    },
    loadMyPosts() {
      const danhSach = JSON.parse(localStorage.getItem('baiviet')) || [];
      const user = JSON.parse(localStorage.getItem('user')) || JSON.parse(sessionStorage.getItem('user'));
      if (user) {
        this.baiViets = danhSach.filter(bv => bv.tacGia === user.ten);
      }
    },
    chonAnh(e) {
      const file = e.target.files[0];
      if (file) {
        if (file.size > 2 * 1024 * 1024) {
          alert('File ảnh quá lớn! Vui lòng chọn ảnh nhỏ hơn 2MB.');
          return;
        }
        if (!file.type.startsWith('image/')) {
          alert('Vui lòng chọn file ảnh!');
          return;
        }
        this.avatarFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
          this.avatarPreview = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },
    async capNhat() {
      if (!this.ten.trim() || !this.email.trim()) {
        alert('Vui lòng nhập đầy đủ thông tin!');
        return;
      }
      this.isLoading = true;
      try {
        let user = JSON.parse(localStorage.getItem('user')) || JSON.parse(sessionStorage.getItem('user'));
        if (!user) {
          alert('Lỗi: Không tìm thấy thông tin người dùng.');
          this.isLoading = false;
          return;
        }
        user.ten = this.ten.trim();
        user.email = this.email.trim();
        if (this.matKhau.trim()) {
          user.matKhau = this.matKhau;
        }
        if (this.avatarFile) {
          const base64String = await this.fileToBase64(this.avatarFile);
          user.avatar = base64String;
        }

        // Cập nhật danh sách người dùng
        let ds = JSON.parse(localStorage.getItem('nguoiDungs')) || [];
        const userIndex = ds.findIndex(u => u.email === user.email);
        if (userIndex !== -1) {
          ds[userIndex] = { ...ds[userIndex], ...user };
          localStorage.setItem('nguoiDungs', JSON.stringify(ds));
        }

        // Cập nhật vào user hiện tại
        if (localStorage.getItem('user')) {
          localStorage.setItem('user', JSON.stringify(user));
        } else {
          sessionStorage.setItem('user', JSON.stringify(user));
        }

        await new Promise(resolve => setTimeout(resolve, 1000));
        alert('Cập nhật thông tin thành công!');
        this.matKhau = '';
      } catch (error) {
        alert('Có lỗi xảy ra, vui lòng thử lại!');
      } finally {
        this.isLoading = false;
      }
    },
    fileToBase64(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
      });
    },
    dangXuat() {
      if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
        localStorage.removeItem('user');
        sessionStorage.removeItem('user');
        alert('Đã đăng xuất thành công!');
        this.$router.push('/dangnhap');
      }
    },
    xoaBaiViet(index) {
      if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
        const danhSach = JSON.parse(localStorage.getItem('baiviet')) || [];
        danhSach.splice(index, 1);
        localStorage.setItem('baiviet', JSON.stringify(danhSach));
        this.loadMyPosts();
        alert('Đã xóa bài viết thành công!');
      }
    },
    truncateText(text, maxLength) {
      if (text.length <= maxLength) return text;
      return text.substring(0, maxLength) + '...';
    }
  }
}
</script>



<style scoped>
.card {
  border: none;
  border-radius: 20px;
}

.card-body {
  border-radius: 20px;
}

.avatar-section {
  padding: 1rem;
}

.avatar-preview {
  width: 150px;
  height: 150px;
  margin: 0 auto;
  border-radius: 50%;
  overflow: hidden;
  border: 3px solid #e9ecef;
}

.avatar-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
}

.form-control {
  border-radius: 10px;
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #17a2b8;
  box-shadow: 0 0 0 0.2rem rgba(23, 162, 184, 0.25);
}

.input-group-text {
  background-color: #f8f9fa;
  border: 2px solid #e9ecef;
  border-radius: 10px 0 0 10px;
}

.input-group .form-control {
  border-left: none;
  border-radius: 0 10px 10px 0;
}

.btn {
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 0.75rem 1.5rem;
}

.btn-info {
  background: linear-gradient(45deg, #17a2b8, #138496);
  border: none;
  color: white;
  box-shadow: 0 4px 15px rgba(23, 162, 184, 0.3);
}

.btn-info:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(23, 162, 184, 0.4);
}

.btn-outline-danger {
  border: 2px solid #dc3545;
  color: #dc3545;
}

.btn-outline-danger:hover {
  background: #dc3545;
  border-color: #dc3545;
  transform: translateY(-2px);
}

.breadcrumb {
  background: transparent;
  padding: 0;
}

.breadcrumb-item a {
  color: #667eea;
}

.breadcrumb-item.active {
  color: #6c757d;
}

.post-item {
  padding: 1.5rem 0;
  border-bottom: 1px solid #e9ecef;
}

.post-item:last-child {
  border-bottom: none;
}

.post-thumbnail {
  width: 80px;
  height: 60px;
  object-fit: cover;
  border-radius: 8px;
}

.post-thumbnail-placeholder {
  width: 80px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.post-title {
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 0.5rem;
}

.post-excerpt {
  color: #6c757d;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.action-buttons .btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  border-radius: 20px;
  font-weight: 600;
  transition: all 0.3s ease;
}

.action-buttons .btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

/* Responsive */
@media (max-width: 768px) {
  .card-body {
    padding: 1.5rem;
  }
  
  .d-flex.gap-3 {
    flex-direction: column;
  }
  
  .btn {
    width: 100%;
  }
  
  .post-item .row {
    text-align: center;
  }
  
  .post-item .col-md-3 {
    margin-top: 1rem;
  }
}
</style>