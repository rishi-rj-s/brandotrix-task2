"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { ArrowLeft, Rocket, Info, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"

export default function SonnerTypes() {
  return (
    <div className="min-h-screen bg-[#272727] py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/demo" className="flex items-center gap-2 text-[#EFFFFB]/40 hover:text-[#50D890] transition-colors font-bold uppercase tracking-widest text-xs mb-10">
          <ArrowLeft className="size-4" />
          Back to Demos
        </Link>
        
        <div className="mb-12">
          <h1 className="text-4xl font-black text-[#EFFFFB] tracking-tighter mb-4">Notification System</h1>
          <p className="text-[#EFFFFB]/60 text-lg">Verification page for the polished Sonner toast implementation using the 4-color project palette.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-3xl border border-[#EFFFFB]/10 bg-[#EFFFFB]/5 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-[#EFFFFB] flex items-center gap-3">
              <Rocket className="text-[#50D890] size-5" />
              Standard Notifications
            </h2>
            <div className="flex flex-wrap gap-3">
              <Button 
                variant="outline" 
                className="rounded-xl border-[#EFFFFB]/10 hover:border-[#EFFFFB]/30"
                onClick={() => toast("System Update", {
                  description: "A new patch has been applied to the energy grid."
                })}
              >
                Default Notification
              </Button>
              <Button
                variant="outline"
                className="rounded-xl border-[#50D890]/20 text-[#50D890] hover:bg-[#50D890]/5"
                onClick={() => toast.success("Energy Synchronized", {
                  description: "Solar array is now pumping 400W to the storage hub.",
                  icon: <CheckCircle className="size-5 text-[#50D890]" />
                })}
              >
                Success Notification
              </Button>
            </div>
          </div>

          <div className="p-8 rounded-3xl border border-[#EFFFFB]/10 bg-[#EFFFFB]/5 flex flex-col gap-6">
            <h2 className="text-xl font-bold text-[#EFFFFB] flex items-center gap-3">
              <Info className="text-[#4F98CA] size-5" />
              Information & Feedback
            </h2>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                className="rounded-xl border-[#4F98CA]/20 text-[#4F98CA] hover:bg-[#4F98CA]/5"
                onClick={() =>
                  toast.info("Peak Hours Approaching", {
                    description: "Energy rates will increase in 10 minutes.",
                    icon: <Info className="size-5 text-[#4F98CA]" />
                  })
                }
              >
                Information
              </Button>
              <Button
                variant="outline"
                className="rounded-xl border-[#4F98CA]/20 text-[#4F98CA] hover:bg-[#4F98CA]/5"
                onClick={() =>
                  toast.warning("Low Storage Levels", {
                    description: "Battery backup is currently at 15%. Consider reducing load.",
                    icon: <AlertTriangle className="size-5 text-[#4F98CA]" />
                  })
                }
              >
                Warning notification
              </Button>
            </div>
          </div>

          <div className="p-8 rounded-3xl border border-[#EFFFFB]/10 bg-[#EFFFFB]/5 flex flex-col gap-6 md:col-span-2">
            <h2 className="text-xl font-bold text-[#EFFFFB] flex items-center gap-3">
              <XCircle className="text-[#4F98CA] size-5" />
              Advanced States
            </h2>
            <div className="flex flex-wrap gap-3">
              <Button
                variant="outline"
                className="rounded-xl border-[#4F98CA]/20 text-[#4F98CA] hover:bg-[#4F98CA]/5"
                onClick={() => toast.error("Connection Failed", {
                  description: "Unable to reach the remote inverter server.",
                  icon: <XCircle className="size-5 text-[#4F98CA]" />
                })}
              >
                Error Notification
              </Button>
              <Button
                variant="outline"
                className="rounded-xl border-[#EFFFFB]/10 hover:bg-[#EFFFFB]/10"
                onClick={() => {
                  toast.promise<{ name: string }>(
                    () =>
                      new Promise((resolve) =>
                        setTimeout(() => resolve({ name: "Deployment" }), 3000)
                      ),
                    {
                      loading: "Uploading telemetry data...",
                      success: (data) => `${data.name} completed successfully.`,
                      error: "Upload failed.",
                    }
                  )
                }}
              >
                Async Promise Toast
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
