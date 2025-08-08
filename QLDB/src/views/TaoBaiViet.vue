<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <div class="card shadow">
          <div class="card-body p-4">
            <h2 class="text-center mb-4 text-primary">
              <i class="bi bi-plus-circle me-2"></i>Đăng bài viết
            </h2>

            <form @submit.prevent="dangBai">
              <div class="mb-4">
                <label class="form-label fw-bold">Tiêu đề bài viết</label>
                <input 
                  type="text" 
                  class="form-control form-control-lg" 
                  v-model="tieuDe" 
                  placeholder="Nhập tiêu đề bài viết..."
                  required
                >
              </div>

              <div class="mb-4">
                <label class="form-label fw-bold">Nội dung</label>
                <textarea 
                  class="form-control" 
                  rows="8" 
                  v-model="noiDung" 
                  placeholder="Viết nội dung bài viết của bạn..."
                  required
                ></textarea>
              </div>

              <div class="mb-4">
                <label class="form-label fw-bold">Hình ảnh minh họa</label>
                <div class="input-group">
                  <input 
                    type="file" 
                    class="form-control" 
                    @change="chonAnh" 
                    accept="image/*"
                    id="imageInput"
                  >
                  <label class="input-group-text" for="imageInput">
                    <i class="bi bi-image"></i>
                  </label>
                </div>
                <small class="text-muted">Chọn ảnh JPG, PNG hoặc GIF (tối đa 5MB)</small>
              </div>

              <div v-if="anhXemTruoc" class="mb-4">
                <label class="form-label fw-bold">Ảnh xem trước:</label>
                <div class="image-preview">
                  <img :src="anhXemTruoc" alt="Xem trước" class="img-fluid rounded">
                  <button 
                    type="button" 
                    @click="xoaAnh" 
                    class="btn btn-sm btn-danger remove-image"
                  >
                    <i class="bi bi-x"></i>
                  </button>
                </div>
              </div>

              <div class="d-flex gap-3">
                <button 
                  type="submit" 
                  class="btn btn-primary btn-lg flex-grow-1"
                  :disabled="isLoading"
                >
                  <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                  <i v-else class="bi bi-send me-2"></i>
                  {{ isLoading ? 'Đang đăng bài...' : 'Đăng bài' }}
                </button>
                <router-link to="/" class="btn btn-outline-secondary btn-lg">
                  <i class="bi bi-arrow-left me-2"></i>Hủy
                </router-link>
              </div>
            </form>

            <!-- Success Message -->
            <div v-if="showSuccess" class="mt-4">
              <div class="alert alert-success d-flex align-items-center" role="alert">
                <i class="bi bi-check-circle-fill me-2"></i>
                <div>
                  <strong>Thành công!</strong> Bài viết đã được đăng thành công.
                </div>
              </div>
              <div class="d-flex gap-2">
                <button @click="taoBaiVietMoi" class="btn btn-success">
                  <i class="bi bi-plus-circle me-2"></i>Tạo bài viết mới
                </button>
                <router-link to="/" class="btn btn-outline-primary">
                  <i class="bi bi-house me-2"></i>Về trang chủ
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getCurrentUser } from '../utils/auth'

export default {
  data() {
    return {
      tieuDe: '',
      noiDung: '',
      anh: null,
      anhXemTruoc: null,
      isLoading: false,
      showSuccess: false
    }
  },
  mounted() {
    // Kiểm tra xem user đã đăng nhập chưa
    const user = getCurrentUser()
    if (!user) {
      alert('Bạn cần đăng nhập để tạo bài viết!')
      this.$router.push('/dangnhap')
    }
  },
  methods: {
    chonAnh(event) {
      const file = event.target.files[0]
      if (file) {
        // Kiểm tra kích thước file (5MB)
        if (file.size > 5 * 1024 * 1024) {
          alert('File ảnh quá lớn! Vui lòng chọn ảnh nhỏ hơn 5MB.')
          return
        }
        
        // Kiểm tra loại file
        if (!file.type.startsWith('image/')) {
          alert('Vui lòng chọn file ảnh!')
          return
        }
        
        this.anh = file
        
        // Chuyển file thành base64
        const reader = new FileReader()
        reader.onload = (e) => {
          this.anhXemTruoc = e.target.result // base64 string
        }
        reader.readAsDataURL(file)
      }
    },
    xoaAnh() {
      this.anh = null
      this.anhXemTruoc = null
      // Reset input file
      const input = document.getElementById('imageInput')
      if (input) input.value = ''
    },
    resetForm() {
      this.tieuDe = ''
      this.noiDung = ''
      this.anh = null
      this.anhXemTruoc = null
      this.showSuccess = false
      // Reset input file
      const input = document.getElementById('imageInput')
      if (input) input.value = ''
    },
    taoBaiVietMoi() {
      this.resetForm()
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    async dangBai() {
      // Kiểm tra user đăng nhập
      const user = getCurrentUser()
      if (!user) {
        alert('Bạn cần đăng nhập để tạo bài viết!')
        this.$router.push('/dangnhap')
        return
      }

      if (!this.tieuDe.trim() || !this.noiDung.trim()) {
        alert('Vui lòng nhập đầy đủ tiêu đề và nội dung!')
        return
      }
      
      this.isLoading = true
      
      try {
        const baiViet = {
          tieuDe: this.tieuDe.trim(),
          noiDung: this.noiDung.trim(),
          anh: this.anhXemTruoc, // lưu base64 string
          thoiGian: new Date().toLocaleString(),
          tacGia: user.ten || 'Ẩn danh'
        }

        const danhSach = JSON.parse(localStorage.getItem('baiviet')) || []
        danhSach.push(baiViet)
        localStorage.setItem('baiviet', JSON.stringify(danhSach))

        // Giả lập delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Hiển thị thông báo thành công
        this.showSuccess = true
        
        // Reset form data nhưng giữ lại form để tạo bài viết mới
        this.tieuDe = ''
        this.noiDung = ''
        this.anh = null
        this.anhXemTruoc = null
        
        // Reset input file
        const input = document.getElementById('imageInput')
        if (input) input.value = ''
        
        // Scroll to success message
        this.$nextTick(() => {
          window.scrollTo({ top: 0, behavior: 'smooth' })
        })
        
      } catch (error) {
        console.error('Error creating post:', error)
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
  border-radius: 20px;
}

.card-body {
  border-radius: 20px;
}

.form-control {
  border-radius: 10px;
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

.form-control-lg {
  font-size: 1.1rem;
  padding: 1rem 1.2rem;
}

.input-group-text {
  background-color: #f8f9fa;
  border: 2px solid #e9ecef;
  border-left: none;
  border-radius: 0 10px 10px 0;
}

.input-group .form-control {
  border-right: none;
  border-radius: 10px 0 0 10px;
}

.image-preview {
  position: relative;
  display: inline-block;
  max-width: 100%;
}

.image-preview img {
  max-height: 300px;
  border: 2px solid #e9ecef;
  border-radius: 10px;
}

.remove-image {
  position: absolute;
  top: 10px;
  right: 10px;
  border-radius: 50%;
  width: 35px;
  height: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.remove-image:hover {
  opacity: 1;
}

.btn {
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 0.75rem 1.5rem;
}

.btn-primary {
  background: linear-gradient(45deg, #667eea, #764ba2);
  border: none;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-success {
  background: linear-gradient(45deg, #28a745, #20c997);
  border: none;
  box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
}

.btn-success:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(40, 167, 69, 0.4);
}

.btn-outline-secondary {
  border: 2px solid #6c757d;
  color: #6c757d;
}

.btn-outline-secondary:hover {
  background: #6c757d;
  border-color: #6c757d;
  transform: translateY(-2px);
}

.btn-outline-primary {
  border: 2px solid #667eea;
  color: #667eea;
}

.btn-outline-primary:hover {
  background: linear-gradient(45deg, #667eea, #764ba2);
  border-color: transparent;
  color: white;
  transform: translateY(-2px);
}

.form-label {
  color: #495057;
  margin-bottom: 0.5rem;
}

.alert {
  border-radius: 15px;
  border: none;
}

.alert-success {
  background: linear-gradient(45deg, #d4edda, #c3e6cb);
  color: #155724;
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
}
</style>


