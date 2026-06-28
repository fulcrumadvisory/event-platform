import type { ReactNode } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { EventProvider } from './EventContext'
import { Layout } from './components/Layout'
import { Landing } from './pages/Landing'
import { Wizard } from './pages/Wizard'
import { Dashboard } from './pages/Dashboard'
import { Budget } from './pages/Budget'
import { Guests } from './pages/Guests'
import { Vendors } from './pages/Vendors'
import { Timeline } from './pages/Timeline'
import { Contracts } from './pages/Contracts'
import { Insurance } from './pages/Insurance'
import { Payments } from './pages/Payments'
import { Marketplace } from './pages/Marketplace'
import { ShotList } from './pages/ShotList'
import { Inventory } from './pages/Inventory'
import { Responsibility } from './pages/Responsibility'

function AppShell({ children }: { children: ReactNode }) {
  return <Layout>{children}</Layout>
}

function App() {
  return (
    <EventProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/wizard" element={<Wizard />} />

        <Route
          path="/dashboard"
          element={
            <AppShell>
              <Dashboard />
            </AppShell>
          }
        />
        <Route
          path="/budget"
          element={
            <AppShell>
              <Budget />
            </AppShell>
          }
        />
        <Route
          path="/guests"
          element={
            <AppShell>
              <Guests />
            </AppShell>
          }
        />
        <Route
          path="/vendors"
          element={
            <AppShell>
              <Vendors />
            </AppShell>
          }
        />
        <Route
          path="/timeline"
          element={
            <AppShell>
              <Timeline />
            </AppShell>
          }
        />
        <Route
          path="/inventory"
          element={
            <AppShell>
              <Inventory />
            </AppShell>
          }
        />
        <Route
          path="/responsibility"
          element={
            <AppShell>
              <Responsibility />
            </AppShell>
          }
        />
        <Route
          path="/contracts"
          element={
            <AppShell>
              <Contracts />
            </AppShell>
          }
        />
        <Route
          path="/insurance"
          element={
            <AppShell>
              <Insurance />
            </AppShell>
          }
        />
        <Route
          path="/payments"
          element={
            <AppShell>
              <Payments />
            </AppShell>
          }
        />
        <Route
          path="/marketplace"
          element={
            <AppShell>
              <Marketplace />
            </AppShell>
          }
        />
        <Route
          path="/shot-list"
          element={
            <AppShell>
              <ShotList />
            </AppShell>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </EventProvider>
  )
}

export default App
