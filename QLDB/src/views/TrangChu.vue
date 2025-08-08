<template>
  <div class="trang-chu">
    <!-- Hero Section -->
    <div class="hero-section">
      <div class="container">
        <div class="row align-items-center min-vh-50">
          <div class="col-lg-6">
            <h1 class="hero-title">Chào mừng đến với QL Blog</h1>
            <p class="hero-subtitle mb-4">Khám phá những bài viết thú vị và chia sẻ kiến thức của bạn với cộng đồng</p>
              <div class="hero-buttons">
              
              <router-link to="/baiviet/tao" class="btn btn-primary btn-lg me-3">
                <i class="bi bi-plus-circle me-2"></i>Tạo bài viết
              </router-link>
              
              <router-link to="/dangky" class="btn btn-outline-light btn-lg">
                <i class="bi bi-person-plus me-2"></i>Tham gia ngay
              </router-link>
            </div>
          </div>
          <div class="col-lg-6 text-center">
            <div class="hero-image">
              <i class="bi bi-journal-text display-1 text-white"></i>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="container mt-5">
      <!-- Header Section -->
      <div class="row mb-4">
        <div class="col-lg-8">
          <h2 class="section-title">
            <i class="bi bi-newspaper me-2"></i>
            Bài viết mới nhất
          </h2>
          <p class="text-muted">Khám phá những bài viết hay nhất từ cộng đồng</p>
        </div>   
      </div>

      <!-- Empty State -->
      <div v-if="danhSach.length === 0" class="text-center py-5">
        <div class="empty-state">
          <i class="bi bi-journal-x display-1 text-muted mb-3"></i>
          <h3 class="text-muted">Chưa có bài viết nào</h3>
          <p class="text-muted mb-4">Hãy là người đầu tiên chia sẻ bài viết thú vị!</p>
          <router-link to="/baiviet/tao" class="btn btn-primary">
            <i class="bi bi-plus-circle me-2"></i>Tạo bài viết đầu tiên
          </router-link>
        </div>
      </div>

      <!-- Articles Grid -->
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4" v-else>
        <div class="col" v-for="(bv, index) in danhSach" :key="index">
          <div class="article-card">
            <div class="card-image">
              <img :src="bv.anh" class="card-img-top" alt="ảnh" v-if="bv.anh">
              <div class="card-overlay">
                <div class="overlay-buttons">
                  <router-link :to="'/baiviet/' + index" class="btn btn-light btn-sm">
                    <i class="bi bi-eye me-1"></i>Xem
                  </router-link>
                  <router-link :to="'/baiviet/sua/' + index" class="btn btn-outline-light btn-sm">
                    <i class="bi bi-pencil me-1"></i>Sửa
                  </router-link>
                </div>
              </div>
            </div>
            <div class="card-body">
              <div class="card-meta">
                <span class="badge bg-primary">{{ bv.tacGia || 'Ẩn danh' }}</span>
                <small class="text-muted">
                  <i class="bi bi-clock me-1"></i>{{ bv.thoiGian }}
                </small>
              </div>
              <h5 class="card-title">{{ bv.tieuDe }}</h5>
              <p class="card-text">{{ truncateText(bv.noiDung, 100) }}</p>
              <div class="card-actions">
                <router-link :to="'/baiviet/' + index" class="btn btn-primary btn-sm">
                  <i class="bi bi-arrow-right me-1"></i>Đọc thêm
                </router-link>
                <div class="card-stats">
                  <span class="text-muted">
                    <i class="bi bi-heart me-1"></i>0
                  </span>
                  <span class="text-muted">
                    <i class="bi bi-chat me-1"></i>0
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More Button -->
      <div class="text-center mt-5" v-if="danhSach.length > 6">
        <button class="btn btn-outline-primary">
          <i class="bi bi-arrow-down me-2"></i>Xem thêm bài viết
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      danhSach: []
    }
  },
  mounted() {
    this.danhSach = JSON.parse(localStorage.getItem('baiviet')) || []
  },
  methods: {
    truncateText(text, maxLength) {
      if (text.length <= maxLength) return text
      return text.substring(0, maxLength) + '...'
    },
    sortByDate() {
      this.danhSach.sort((a, b) => new Date(b.thoiGian) - new Date(a.thoiGian))
    },
    sortByTitle() {
      this.danhSach.sort((a, b) => a.tieuDe.localeCompare(b.tieuDe))
    }
  }
}
</script>

<style scoped>
/* Root container */
.trang-chu {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

/* Hero Section */
.hero-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 0;
  margin-bottom: 40px;
  position: relative;
  overflow: hidden;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  line-height: 1.2;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.hero-subtitle {
  font-size: 1.3rem;
  margin-bottom: 2.5rem;
  opacity: 0.95;
  line-height: 1.6;
}

.hero-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.hero-image {
  animation: float 6s ease-in-out infinite;
  position: relative;
  z-index: 1;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

/* Section Title */
.section-title {
  font-weight: 800;
  color: #2c3e50;
  margin-bottom: 0.5rem;
  font-size: 2.2rem;
}

/* Empty State */
.empty-state {
  padding: 80px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 20px;
  margin: 20px 0;
}

/* Article Cards */
.article-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  overflow: hidden;
  height: 100%;
  border: none;
  position: relative;
}

.article-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 20px 50px rgba(0,0,0,0.2);
}

.card-image {
  position: relative;
  overflow: hidden;
  height: 220px;
}

.card-image img {
  height: 100%;
  object-fit: cover;
  width: 100%;
  transition: transform 0.4s ease;
}

.article-card:hover .card-image img {
  transform: scale(1.1);
}

.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9));
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.3s ease;
}

.article-card:hover .card-overlay {
  opacity: 1;
}

.overlay-buttons {
  display: flex;
  gap: 15px;
  transform: translateY(20px);
  transition: transform 0.3s ease;
}

.article-card:hover .overlay-buttons {
  transform: translateY(0);
}

.card-body {
  padding: 2rem;
}

.card-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.2rem;
}

.card-title {
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 1rem;
  line-height: 1.4;
  font-size: 1.3rem;
}

.card-text {
  color: #6c757d;
  line-height: 1.7;
  margin-bottom: 1.8rem;
  font-size: 0.95rem;
}

.card-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-stats {
  display: flex;
  gap: 20px;
}

/* Buttons */
.btn {
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s ease;
  padding: 0.75rem 1.5rem;
  font-size: 0.9rem;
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

.btn-outline-light {
  border: 2px solid white;
  color: white;
  background: transparent;
}

.btn-outline-light:hover {
  background: white;
  color: #667eea;
  transform: translateY(-2px);
}

.btn-outline-primary {
  border: 2px solid #667eea;
  color: #667eea;
  background: transparent;
}

.btn-outline-primary:hover {
  background: linear-gradient(45deg, #667eea, #764ba2);
  border-color: transparent;
  color: white;
  transform: translateY(-2px);
}

.btn-outline-secondary {
  border-radius: 25px;
  font-weight: 500;
}

/* Badge */
.badge {
  border-radius: 25px;
  padding: 0.6rem 1.2rem;
  font-weight: 600;
  font-size: 0.8rem;
  background: linear-gradient(45deg, #667eea, #764ba2) !important;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .hero-section {
    padding: 60px 0;
  }
  
  .hero-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
  margin-top: 15px;
}

@media (max-width: 768px) {
  .hero-buttons {
    flex-direction: column;
    align-items: stretch;
  }
}
  
  .section-title {
    font-size: 1.8rem;
  }
  
  .card-body {
    padding: 1.5rem;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
  }
  
  .hero-section {
    padding: 40px 0;
  }
}

/* Loading animation */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.article-card {
  animation: fadeInUp 0.6s ease forwards;
}

.article-card:nth-child(1) { animation-delay: 0.1s; }
.article-card:nth-child(2) { animation-delay: 0.2s; }
.article-card:nth-child(3) { animation-delay: 0.3s; }
.article-card:nth-child(4) { animation-delay: 0.4s; }
.article-card:nth-child(5) { animation-delay: 0.5s; }
.article-card:nth-child(6) { animation-delay: 0.6s; }
</style>
