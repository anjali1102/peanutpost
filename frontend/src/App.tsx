import { TopNavBar } from '@/components/layout/TopNavBar'
import { AddMissionStudio } from '@/components/screens/AddMissionStudio'
import { AllMissionsBinder } from '@/components/screens/AllMissionsBinder'
import { EdenVaultDrawer } from '@/components/screens/EdenVaultDrawer'
import { HomeBoard } from '@/components/screens/HomeBoard'
import { OperativeGate } from '@/components/screens/OperativeGate'
import { useEdenBoard } from '@/hooks/useEdenBoard'

export function App() {
  const {
    currentOperative,
    isAuthLoading,
    activeTab,
    isVaultOpen,
    searchQuery,
    missions,
    quotes,
    stats,
    setSearchQuery,
    setIsVaultOpen,
    signIn,
    signOut,
    selectTab,
    addMission,
    toggleMissionLike,
    cycleMissionStatus,
    toggleQuoteLike,
    exportStats,
  } = useEdenBoard()

  if (isAuthLoading) {
    return (
      <div className="eden-grid-bg flex min-h-screen items-center justify-center text-sm font-bold text-[#7a635e]">
        Verifying Eden session...
      </div>
    )
  }

  if (!currentOperative) {
    return <OperativeGate onAuthenticated={signIn} />
  }

  return (
    <div className="eden-grid-bg min-h-screen text-[#4b3633]">
      <TopNavBar
        activeTab={activeTab}
        isVaultOpen={isVaultOpen}
        searchQuery={searchQuery}
        currentOperative={currentOperative}
        pendingCount={stats.wakuWaku + stats.classified}
        onSelectTab={selectTab}
        onSearchChange={setSearchQuery}
        onSignOut={signOut}
      />

      <main className="pb-12">
        {activeTab === 'home' ? (
          <HomeBoard
            missions={missions}
            quotes={quotes}
            securedCount={stats.secured}
            totalCount={stats.total}
            securedPercentage={stats.percentage}
            searchQuery={searchQuery}
            onToggleMissionLike={toggleMissionLike}
            onCycleMissionStatus={cycleMissionStatus}
            onToggleQuoteLike={toggleQuoteLike}
          />
        ) : null}

        {activeTab === 'missions' ? (
          <AllMissionsBinder
            missions={missions}
            onCycleStatus={cycleMissionStatus}
          />
        ) : null}

        {activeTab === 'add' ? (
          <AddMissionStudio
            onCreateMission={addMission}
            onSavedNavigate={() => selectTab('home')}
          />
        ) : null}
      </main>

      <EdenVaultDrawer
        isOpen={isVaultOpen}
        operativeProgress={stats.operativeProgress}
        quotes={quotes}
        wakuWakuCount={stats.wakuWaku}
        peanutsSecuredCount={stats.secured}
        onClose={() => setIsVaultOpen(false)}
        onExportStats={exportStats}
      />
    </div>
  )
}

export default App
