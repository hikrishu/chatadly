import React from "react"

const AIGlassDashboard = () => {
  return (
    <div className="relative hidden lg:flex items-center justify-center w-1/2 h-150">
      
      {/* Glow Layer 1 */}
      <div className="absolute w-150 h-150 
        bg-[radial-gradient(circle_at_center,rgba(0,198,190,0.25),transparent_70%)] 
        blur-3xl opacity-60 pointer-events-none" 
      />

      {/* Glow Layer 2 */}
      <div className="absolute w-100 h-100 translate-x-16 -translate-y-12
        bg-[radial-gradient(circle_at_center,rgba(0,198,190,0.18),transparent_70%)] 
        blur-2xl opacity-70 pointer-events-none" 
      />

      {/* Floating Glass Card */}
      <div className="relative z-10 w-[420px] rounded-2xl 
        bg-white/10 dark:bg-white/5 
        backdrop-blur-xl 
        border border-white/20 dark:border-white/10 
        shadow-2xl p-6
        animate-float">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="h-4 w-28 bg-primary/70 rounded-md" />
          <div className="flex justify-center items-center gap-1">
            <span className="w-2 h-2 bg-green-700 rounded-full animate-pulse" />
            <span className="text-xs text-muted">Live</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-primary/20 rounded-lg h-20 flex items-end p-2">
            <div className="w-full bg-primary/60 rounded h-[60%] animate-barGrow" />
          </div>
          <div className="bg-primary/20 rounded-lg h-20 flex items-end p-2">
            <div className="w-full bg-primary/60 rounded h-[75%] animate-barGrow delay-200" />
          </div>
          <div className="bg-primary/20 rounded-lg h-20 flex items-end p-2">
            <div className="w-full bg-primary/60 rounded h-[50%] animate-barGrow delay-300" />
          </div>
        </div>

        {/* Text Lines */}
        <div className="space-y-3">
          <div className="h-2 w-full bg-muted rounded" />
          <div className="h-2 w-4/5 bg-muted rounded" />
          <div className="h-2 w-3/5 bg-muted rounded" />
        </div>
      </div>
    </div>
  )
}

export default AIGlassDashboard
