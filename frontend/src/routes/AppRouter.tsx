import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { MainLayout } from '../layouts/MainLayout'
import { AdminDashboardPage } from '../pages/admin/AdminDashboardPage'
import { AdminLoginPage } from '../pages/admin/AdminLoginPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { ContactPage } from '../pages/ContactPage'
import { GiftCardsPage } from '../pages/GiftCardsPage'
import { HomePage } from '../pages/HomePage'
import { ServicesPage } from '../pages/ServicesPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined

export function AppRouter() {
  return (
    <BrowserRouter basename={basename}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="gift-cards" element={<GiftCardsPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="checkout/:slug" element={<CheckoutPage />} />
          <Route path="admin/login" element={<AdminLoginPage />} />
          <Route path="admin" element={<AdminDashboardPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}