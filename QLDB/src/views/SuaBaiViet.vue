<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <!-- Breadcrumb -->
        <nav aria-label="breadcrumb" class="mb-4">
          <ol class="breadcrumb">
            <li class="breadcrumb-item">
              <router-link to="/" class="text-decoration-none">
                <i class="bi bi-house me-1"></i>Trang chủ
              </router-link>
            </li>
            <li class="breadcrumb-item">
              <router-link :to="'/baiviet/' + id" class="text-decoration-none">
                Chi tiết bài viết
              </router-link>
            </li>
            <li class="breadcrumb-item active" aria-current="page">Sửa bài viết</li>
          </ol>
        </nav>

        <div class="card shadow">
          <div class="card-body p-4">
            <h2 class="text-center mb-4 text-warning">
              <i class="bi bi-pencil-square me-2"></i>Sửa bài viết
            </h2>

            <form @submit.prevent="luu">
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
                <label class="form-label fw-bold">Thay ảnh (nếu muốn)</label>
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
                <label class="form-label fw-bold">Ảnh hiện tại / xem trước:</label>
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
                  class="btn btn-warning btn-lg flex-grow-1"
                  :disabled="isLoading"
                >
                  <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                  <i v-else class="bi bi-check-circle me-2"></i>
                  {{ isLoading ? 'Đang lưu...' : 'Lưu thay đổi' }}
                </button>
                <button 
                  type="button" 
                  @click="xoaBaiViet" 
                  class="btn btn-danger btn-lg"
                  :disabled="isLoading"
                >
                  <i class="bi bi-trash me-2"></i>Xóa bài
                </button>
                <router-link :to="'/baiviet/' + id" class="btn btn-outline-secondary btn-lg">
                  <i class="bi bi-arrow-left me-2"></i>Hủy
                </router-link>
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
  props: ['id'],
  data() {
    return {
      tieuDe: '',
      noiDung: '',
      anhXemTruoc: '',
      danhSach: [],
      isLoading: false
    }
  },
  mounted() {
    this.loadBaiViet()
  },
  methods: {
    loadBaiViet() {
      this.danhSach = JSON.parse(localStorage.getItem('baiviet')) || []
      const baiViet = this.danhSach[this.id]
      if (baiViet) {
        this.tieuDe = baiViet.tieuDe
        this.noiDung = baiViet.noiDung
        this.anhXemTruoc = baiViet.anh
      }
    },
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
        
        // Chuyển file thành base64
        const reader = new FileReader()
        reader.onload = (e) => {
          this.anhXemTruoc = e.target.result // base64 string
        }
        reader.readAsDataURL(file)
      }
    },
    xoaAnh() {
      this.anhXemTruoc = ''
      // Reset input file
      const input = document.getElementById('imageInput')
      if (input) input.value = ''
    },
    async luu() {
      if (!this.tieuDe.trim() || !this.noiDung.trim()) {
        alert('Vui lòng nhập đầy đủ tiêu đề và nội dung!')
        return
      }
      
      this.isLoading = true
      
      try {
        const capNhat = {
          ...this.danhSach[this.id],
          tieuDe: this.tieuDe.trim(),
          noiDung: this.noiDung.trim(),
          anh: this.anhXemTruoc,
          thoiGian: new Date().toLocaleString()
        }

        this.danhSach[this.id] = capNhat
        localStorage.setItem('baiviet', JSON.stringify(this.danhSach))

        // Giả lập delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        alert('Cập nhật bài viết thành công!')
        this.$router.push('/baiviet/' + this.id)
      } catch (error) {
        alert('Có lỗi xảy ra, vui lòng thử lại!')
      } finally {
        this.isLoading = false
      }
    },
    async xoaBaiViet() {
      if (confirm('Bạn có chắc chắn muốn xóa bài viết này?')) {
        this.isLoading = true
        
        try {
          this.danhSach.splice(this.id, 1)
          localStorage.setItem('baiviet', JSON.stringify(this.danhSach))
          
          // Giả lập delay
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          alert('Đã xóa bài viết thành công!')
          this.$router.push('/')
        } catch (error) {
          alert('Có lỗi xảy ra, vui lòng thử lại!')
        } finally {
          this.isLoading = false
        }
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
  border-color: #ffc107;
  box-shadow: 0 0 0 0.2rem rgba(255, 193, 7, 0.25);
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

.btn-warning {
  background: linear-gradient(45deg, #ffc107, #fd7e14);
  border: none;
  color: white;
  box-shadow: 0 4px 15px rgba(255, 193, 7, 0.3);
}

.btn-warning:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 193, 7, 0.4);
}

.btn-danger {
  background: linear-gradient(45deg, #dc3545, #c82333);
  border: none;
  box-shadow: 0 4px 15px rgba(220, 53, 69, 0.3);
}

.btn-danger:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(220, 53, 69, 0.4);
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

.form-label {
  color: #495057;
  margin-bottom: 0.5rem;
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