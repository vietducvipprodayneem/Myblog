export function isLoggedIn() {
  try {
    const userLocal = localStorage.getItem('user')
    const userSession = sessionStorage.getItem('user')
    
    if (userLocal) {
      const user = JSON.parse(userLocal)
      return user && user.ten && user.email
    }
    
    if (userSession) {
      const user = JSON.parse(userSession)
      return user && user.ten && user.email
    }
    
    return false
  } catch (error) {
    console.error('Error checking login status:', error)
    return false
  }
}

export function getCurrentUser() {
  try {
    const userLocal = localStorage.getItem('user')
    const userSession = sessionStorage.getItem('user')
    
    if (userLocal) {
      return JSON.parse(userLocal)
    }
    
    if (userSession) {
      return JSON.parse(userSession)
    }
    
    return null
  } catch (error) {
    console.error('Error getting current user:', error)
    return null
  }
}
