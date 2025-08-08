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
            <li class="breadcrumb-item active" aria-current="page">Chi tiết bài viết</li>
          </ol>
        </nav>

        <!-- Article Content -->
        <div class="card shadow">
          <div class="card-body p-4">
            <!-- Article Header -->
            <div class="article-header mb-4">
              <h1 class="article-title">{{ baiViet.tieuDe }}</h1>
              <div class="article-meta">
                <span class="badge bg-primary me-2">{{ baiViet.tacGia || 'Ẩn danh' }}</span>
                <small class="text-muted">
                  <i class="bi bi-clock me-1"></i>{{ baiViet.thoiGian }}
                </small>
              </div>
            </div>

            <!-- Article Image -->
            <div v-if="baiViet.anh" class="article-image mb-4">
              <img :src="baiViet.anh" class="img-fluid rounded" alt="Ảnh bài viết">
            </div>

            <!-- Article Content -->
            <div class="article-content mb-4">
              <p class="article-text">{{ baiViet.noiDung }}</p>
            </div>

            <!-- Article Actions -->
            <div class="article-actions mb-4">
              <router-link :to="'/baiviet/sua/' + id" class="btn btn-warning me-2">
                <i class="bi bi-pencil me-1"></i>Sửa bài
              </router-link>
              <button class="btn btn-outline-primary me-2">
                <i class="bi bi-heart me-1"></i>Thích
              </button>
              <button class="btn btn-outline-secondary">
                <i class="bi bi-share me-1"></i>Chia sẻ
              </button>
            </div>
          </div>
        </div>

        <!-- Comments Section -->
        <div class="card shadow mt-4">
          <div class="card-body p-4">
            <h5 class="card-title mb-3">
              <i class="bi bi-chat-dots me-2"></i>Bình luận ({{ binhLuans.length }})
            </h5>
            
            <!-- Comment Form -->
            <div class="comment-form mb-4">
              <div class="mb-3">
                <textarea 
                  v-model="binhLuanMoi" 
                  class="form-control" 
                  rows="3"
                  placeholder="Viết bình luận của bạn..."
                ></textarea>
              </div>
              <button 
                class="btn btn-primary" 
                @click="guiBinhLuan"
                :disabled="!binhLuanMoi.trim()"
              >
                <i class="bi bi-send me-1"></i>Gửi bình luận
              </button>
            </div>

            <!-- Comments List -->
            <div v-if="binhLuans.length === 0" class="text-center py-4">
              <i class="bi bi-chat display-4 text-muted mb-3"></i>
              <p class="text-muted">Chưa có bình luận nào. Hãy là người đầu tiên bình luận!</p>
            </div>

            <div v-else class="comments-list">
              <div 
                v-for="(bl, index) in binhLuans" 
                :key="index"
                class="comment-item"
              >
                <div class="d-flex">
                  <div class="comment-avatar me-3">
                    <i class="bi bi-person-circle display-6 text-primary"></i>
                  </div>
                  <div class="comment-content flex-grow-1">
                    <div class="comment-header">
                      <strong class="comment-author">{{ bl.ten }}</strong>
                      <small class="text-muted ms-2">
                        <i class="bi bi-clock me-1"></i>{{ bl.thoiGian }}
                      </small>
                    </div>
                    <p class="comment-text mb-2">{{ bl.noiDung }}</p>
                    <div class="comment-actions">
                      <button class="btn btn-sm btn-outline-secondary me-2">
                        <i class="bi bi-heart me-1"></i>Thích
                      </button>
                      <button class="btn btn-sm btn-outline-secondary">
                        <i class="bi bi-reply me-1"></i>Trả lời
                      </button>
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
  props: ['id'],
  data() {
    return {
      baiViet: {
        tieuDe: 'Tiêu đề mẫu',
        noiDung: 'Nội dung chi tiết của bài viết',
        tacGia: 'Ẩn danh',
        thoiGian: new Date().toLocaleString(),
        anh: ''
      },
      binhLuanMoi: '',
      binhLuans: []
    }
  },
  mounted() {
    this.loadBaiViet()
  },
  methods: {
    loadBaiViet() {
      const danhSach = JSON.parse(localStorage.getItem('baiviet')) || []
      const baiViet = danhSach[this.id]
      if (baiViet) {
        this.baiViet = baiViet
      }
    },
    guiBinhLuan() {
      if (this.binhLuanMoi.trim()) {
        this.binhLuans.push({
          ten: 'Người dùng ẩn danh',
          noiDung: this.binhLuanMoi,
          thoiGian: new Date().toLocaleString()
        })
        this.binhLuanMoi = ''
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

.article-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #2c3e50;
  line-height: 1.2;
  margin-bottom: 1rem;
}

.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.article-image img {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
  border-radius: 15px;
}

.article-text {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #495057;
}

.article-actions {
  border-top: 1px solid #e9ecef;
  padding-top: 1.5rem;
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

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.btn-warning {
  background: linear-gradient(45deg, #ffc107, #fd7e14);
  border: none;
  color: white;
}

.btn-warning:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 193, 7, 0.4);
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

.btn-outline-secondary {
  border: 2px solid #6c757d;
  color: #6c757d;
}

.btn-outline-secondary:hover {
  background: #6c757d;
  border-color: #6c757d;
  transform: translateY(-2px);
}

.badge {
  border-radius: 25px;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  font-size: 0.8rem;
  background: linear-gradient(45deg, #667eea, #764ba2) !important;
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

.comment-item {
  padding: 1.5rem 0;
  border-bottom: 1px solid #e9ecef;
}

.comment-item:last-child {
  border-bottom: none;
}

.comment-author {
  color: #2c3e50;
  font-weight: 600;
}

.comment-text {
  color: #495057;
  line-height: 1.6;
  margin: 0.5rem 0;
}

.comment-actions .btn {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
}

.form-control {
  border-radius: 15px;
  border: 2px solid #e9ecef;
  transition: all 0.3s ease;
}

.form-control:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}

/* Responsive */
@media (max-width: 768px) {
  .article-title {
    font-size: 2rem;
  }
  
  .card-body {
    padding: 1.5rem;
  }
  
  .article-actions {
    flex-direction: column;
    gap: 10px;
  }
  
  .article-actions .btn {
    width: 100%;
  }
}
</style>